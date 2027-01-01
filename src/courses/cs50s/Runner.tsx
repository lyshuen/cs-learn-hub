import { useEffect, useRef, useState } from 'react'
import { compile, type Project } from './blocks'
import runner from './sandbox.js?raw'

const scripts = [
  ['storage', 'vGVbg99FCFv/r3J+uIk8py+zmyVMB5R9cZqipKtq+Pd2ThrRRgerobwnulI+TwUW'],
  ['render', 'P8geQIQEgb9L6xvERmnUkAWa8SeR9HZZce+VOHPUCHLDqYFi5LWsXJSnzuTpMsao'],
  ['vm', 'qGpOEI+Wqh3VxcH+wADHYzMkaz0hqqAbLswD9DZJ1kOGvjfrERTKWvkbClmzv7EH'],
]
  .map(
    ([name, digest]) =>
      `<script crossorigin="anonymous" integrity="sha384-${digest}" src="https://cdn.jsdelivr.net/npm/@scratch/scratch-${name}@16.1.0/dist/web/scratch-${name}.js"></script>`,
  )
  .join('')
const html = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net; connect-src https://esm.sh blob: data:; font-src data:; img-src data: blob:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><style>body{margin:0}canvas{width:100%;display:block;touch-action:none}canvas:focus-visible{outline:3px solid blue;outline-offset:-3px}</style><canvas tabindex="0" aria-label="Scratch stage" width="480" height="360"></canvas>${scripts}<script>${runner}</script>`

export default function Runner({ project }: { project: Project }) {
  return <Session key={JSON.stringify(project)} project={project} />
}
function Session({ project }: { project: Project }) {
  const host = useRef<HTMLDivElement>(null)
  const channel = useRef<MessagePort | null>(null)
  const cleanup = useRef(() => {})
  const [status, setStatus] = useState('')
  const [active, setActive] = useState(false)
  const [download, setDownload] = useState('')
  const [question, ask] = useState<string | null>(null)
  const [trace, record] = useState<string[]>([])
  const [state, setState] = useState('')
  const response = useRef<HTMLInputElement>(null)
  function answer() {
    if (response.current) {
      channel.current?.postMessage({ answer: response.current.value })
      response.current.value = ''
      ask(null)
    }
  }
  useEffect(() => () => cleanup.current(), [])
  function stop(message: string) {
    cleanup.current()
    setStatus(message)
    setActive(false)
    setDownload('')
    ask(null)
    record([])
    setState('')
  }
  function start() {
    stop('Loading Scratch…')
    let payload: ReturnType<typeof compile>
    try {
      payload = compile(project)
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Check your block connections.')
      return
    }
    const frame = document.createElement('iframe')
    frame.sandbox.add('allow-scripts')
    frame.title = 'Live Scratch stage'
    frame.style.cssText = 'display:block;width:100%;aspect-ratio:4/3;height:auto;border:0'
    frame.referrerPolicy = 'no-referrer'
    const { port1, port2 } = new MessageChannel()
    channel.current = port1
    let url = ''
    const fail = () =>
      stop(
        'Scratch could not start. Check your network, WebGL and blocks, then retry. You can still edit offline.',
      )
    let timer = window.setTimeout(fail, 60000)
    cleanup.current = () => {
      window.clearTimeout(timer)
      port1.onmessage = null
      frame.onload = null
      frame.remove()
      channel.current = null
      port1.close()
      port2.close()
      if (url) URL.revokeObjectURL(url)
    }
    port1.onmessage = ({ data }) => {
      if (data?.failed) return fail()
      if (data.bytes instanceof ArrayBuffer && !url) {
        window.clearTimeout(timer)
        timer = window.setTimeout(
          () => stop('Session ended after five minutes. Run again to restart.'),
          300000,
        )
        url = URL.createObjectURL(new Blob([data.bytes], { type: 'application/x.scratch.sb3' }))
        setDownload(url)
        setStatus(
          'Green flag started. Select the stage for keyboard input.' +
            (data.hasSound ? ' Tap the stage to enable sound, then restart.' : ''),
        )
      }
      if (typeof data.state === 'string') {
        setState(data.state)
        record((log) => [...log.slice(-11), data.state])
      }
      if (data.question === null || typeof data.question === 'string') ask(data.question)
    }
    frame.onload = () => frame.contentWindow?.postMessage(payload, '*', [port2])
    frame.srcdoc = html
    host.current?.append(frame)
    setActive(true)
  }
  return (
    <section aria-label="Scratch player">
      <p>
        Run loads Scratch from jsDelivr and, for sound, esm.sh. The project runs in your browser. Editing
        ends the session.
      </p>
      <details>
        <summary>Scratch runtime sources</summary>
        <p>
          Scratch Foundation ·{' '}
          <a
            href="https://github.com/scratchfoundation/scratch-editor/tree/b890fcf9e54d03b0daad503556d04ac0ebf2b20a"
            target="_blank"
            rel="noreferrer"
          >
            VM, Render and Storage 16.1.0
          </a>{' '}
          ·{' '}
          <a
            href="https://github.com/scratchfoundation/scratch-audio/tree/55b1d7fd44d1e9d9a4a763b74b06d1e0af673fdb"
            target="_blank"
            rel="noreferrer"
          >
            Audio 2.0.277
          </a>{' '}
          ·{' '}
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noreferrer">
            AGPL v3
          </a>
        </p>
      </details>
      <button type="button" onClick={start}>
        Run Scratch
      </button>
      {active && (
        <button type="button" onClick={() => stop('Stopped.')}>
          Stop Scratch
        </button>
      )}
      {download && (
        <>
          {' '}
          <button type="button" onClick={() => channel.current?.postMessage({ flag: true })}>
            Green flag
          </button>{' '}
          <a
            download={`${
              project.title
                .trim()
                .replace(/[^a-zA-Z0-9_-]+/g, '-')
                .slice(0, 64) || 'studio'
            }.sb3`}
            href={download}
          >
            Download .sb3
          </a>
        </>
      )}
      <div role="status">{status}</div>
      <div ref={host} style={{ maxWidth: 480 }} />
      {question !== null && (
        <div>
          <label>
            {question || 'Your answer'}{' '}
            <input
              ref={response}
              maxLength={120}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  answer()
                }
              }}
            />
          </label>
          <button type="button" onClick={answer}>
            Answer
          </button>
        </div>
      )}
      {download && (
        <>
          {['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight', ' '].map((k, i) => (
            <button
              type="button"
              key={k}
              aria-label={k === ' ' ? 'Space' : k}
              onClick={() => {
                const p = channel.current
                p?.postMessage({ key: k, down: true })
                setTimeout(() => p?.postMessage({ key: k, down: false }), 125)
              }}
            >
              {['←', '↑', '↓', '→', 'Space'][i]}
            </button>
          ))}
          <div
            style={{
              whiteSpace: 'pre-line',
              overflowWrap: 'anywhere',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {state}
          </div>
          <details>
            <summary>Recent changes · sampled every 140 ms</summary>
            <ol>
              {trace.map((line, i) => (
                <li key={String(i) + line}>{line}</li>
              ))}
            </ol>
          </details>
        </>
      )}
    </section>
  )
}
