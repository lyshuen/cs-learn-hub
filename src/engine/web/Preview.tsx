import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { PageCode } from './model'
import { parsePage, type Surface } from './preview/parse'
import { desktop, paint, phone } from './preview/frame'
import type { Point, Action, JSOutput } from './preview/js'
import { runJS } from './preview/client'
import { useJob } from '../useJob'

interface Controls {
  points?: Point[]
  onPress?: (action: Action) => void
}
function display(doc: Document, points?: Point[]) {
  for (const p of points ?? []) {
    const el = doc.getElementById(p.id)
    if (!el) continue
    if (!el.childElementCount && el.textContent !== p.text) el.textContent = p.text
    el.hidden = p.hidden
    el.toggleAttribute('disabled', p.disabled)
    if (el.tagName === 'INPUT' && (el as HTMLInputElement).value !== p.value)
      (el as HTMLInputElement).value = p.value
  }
}

function Device({ view, width, points, onPress }: { view: Surface; width: number } & Controls) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState(254)
  useLayoutEffect(() => {
    const parent = box.current
    if (!parent) return
    const resize = () => setScale(Math.min(1, parent.clientWidth / width))
    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    resize()
    return () => observer.disconnect()
  }, [width])
  useLayoutEffect(() => {
    const doc = frame.current?.contentDocument
    if (!doc) return
    paint(doc, view)
    const measure = () => setHeight(Math.min(380, Math.max(160, doc.body.offsetHeight + 2)))
    const observer = new ResizeObserver(measure)
    observer.observe(doc.body)
    measure()
    return () => observer.disconnect()
  }, [view])
  useLayoutEffect(() => {
    const doc = frame.current?.contentDocument
    if (!doc || view.problem) return
    display(doc, points)
    if (!onPress) return
    const click = (e: MouseEvent) => {
      const button = (e.target as Element)?.closest?.('button')
      if (!button) return
      const inputs = Object.fromEntries(
        Array.from(doc.querySelectorAll('input[id]'), (input) => [
          input.id,
          (input as HTMLInputElement).value.slice(0, 200),
        ]),
      )
      onPress({ id: button.id, inputs })
    }
    doc.addEventListener('click', click)
    return () => doc.removeEventListener('click', click)
  }, [onPress, view, points])
  const label = width === phone ? 'Phone' : 'Desktop'
  return (
    <div className="ws-device" ref={box}>
      <div className="ws-chrome">
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {label} · {width}px
      </div>
      <div style={{ height: Math.ceil(height * scale) }} className="ws-glass">
        <iframe
          sandbox="allow-same-origin"
          title={`${label} preview`}
          ref={frame}
          width={width}
          height={height}
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  )
}
export function Preview({ html, css, points, onPress }: PageCode & Controls) {
  const view = useMemo(() => parsePage({ html, css }), [html, css])
  const [mode, setMode] = useState('Phone')
  const modal = useRef<HTMLDialogElement>(null)
  const [expanded, expand] = useState(false)
  const screens = (
    <div className={`ws-devices${mode === 'Compare' ? ' ws-pair' : ''}`}>
      {mode !== 'Desktop' && <Device view={view} width={phone} points={points} onPress={onPress} />}
      {mode !== 'Phone' && <Device view={view} width={desktop} points={points} onPress={onPress} />}
    </div>
  )
  return (
    <div className="ws-preview">
      <fieldset aria-label="Preview size" className="ws-row ws-modes">
        {['Phone', 'Desktop', 'Compare'].map((m) => (
          <button type="button" key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>
            {m}
          </button>
        ))}
        {!view.problem && (
          <button
            type="button"
            className="ws-expand"
            aria-label="Enlarge preview"
            title="Enlarge preview"
            onClick={() => {
              expand(true)
              modal.current?.showModal()
            }}
          >
            <Maximize2 size={16} aria-hidden="true" />
          </button>
        )}
      </fieldset>
      {view.problem ? (
        <p className="ws-error" role="status">
          {view.problem}
        </p>
      ) : (
        screens
      )}
      <dialog
        ref={modal}
        className="ws-dialog"
        aria-label="Full-size preview"
        onClose={() => expand(false)}
      >
        <div className="ws-row ws-between">
          <strong>{mode} · Full size</strong>
          <button type="button" onClick={() => modal.current?.close()}>
            Close preview
          </button>
        </div>
        {expanded && screens}
      </dialog>
    </div>
  )
}

export function ScriptPreview({ page, code }: { page: PageCode; code: string }) {
  const key = JSON.stringify([page.html, page.css, code])
  const { start, stop, busy, result, problem } = useJob<JSOutput>(key)
  const log = useRef<Action[]>([])
  const [note, setNote] = useState('')
  const [run, setRun] = useState(0)
  function execute(actions: Action[]) {
    setNote('')
    log.current = actions
    void start((signal) =>
      runJS({ code, page: { html: page.html, css: page.css }, sequences: [actions] }, signal),
    )
  }
  function reset() {
    stop()
    log.current = []
    setNote('')
    setRun((n) => n + 1)
  }
  function press(action: Action) {
    if (!result?.screens) {
      setNote('Press Run script first to connect these buttons.')
      return
    }
    if (!action.id) {
      setNote('Give the button an id to handle its click.')
      return
    }
    execute([...log.current, action])
  }
  const fault = problem || result?.problem
  return (
    <div className="ws-stack">
      <div className="ws-row">
        <button
          className="ws-go"
          type="button"
          onClick={() => {
            reset()
            execute([])
          }}
        >
          Run script
        </button>
        {(result || busy || problem) && (
          <button type="button" onClick={reset}>
            {busy ? 'Stop' : 'Restart preview'}
          </button>
        )}
        {result?.screens && (
          <button
            type="button"
            onClick={() => execute(log.current.slice(0, -1))}
            disabled={!log.current.length || busy}
          >
            Undo click
          </button>
        )}
      </div>
      <Preview
        key={key + run}
        html={page.html}
        css={page.css}
        points={result?.screens?.[0]}
        onPress={press}
      />
      <p className={fault ? 'ws-error' : 'ws-caption'} role="status">
        {fault ||
          note ||
          (busy
            ? 'Running…'
            : result?.screens
              ? log.current.length
                ? `Clicks · ${log.current.map((a) => a.id).join(' → ')}`
                : 'Connected. Try the buttons.'
              : 'Run the script to connect the buttons.')}
      </p>
      <details>
        <summary>Page elements</summary>
        <pre>{page.html}</pre>
      </details>
    </div>
  )
}
