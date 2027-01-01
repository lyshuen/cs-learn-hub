import frame from './frame.js?raw'
import worker from './lua.js?raw'

const cdn = 'https://cdn.jsdelivr.net/'
const lua = cdn + 'npm/wasmoon@1.16.0/dist/'
const love = cdn + 'gh/Davidobot/love.js@c4f04e185033a7c9fbefa9be3bec88c41a90421b/src/compat/'
async function bytes(url: string, hash: string, signal: AbortSignal) {
  const r = await fetch(url, {
    signal,
    integrity: 'sha384-' + hash,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
  if (!r.ok) throw Error('Download unavailable')
  return r.arrayBuffer()
}
export function run(
  input: string | Uint8Array,
  host: HTMLElement,
  report: (s: string) => void,
  finish: () => void,
) {
  const ctrl = new AbortController()
  let clean = () => {}
  function stop() {
    clearTimeout(timer)
    ctrl.abort()
    clean()
    host.replaceChildren()
  }
  function done(s: string) {
    if (ctrl.signal.aborted) return
    stop()
    report(s)
    finish()
  }
  const fail = () => done('Runtime unavailable. Check network or WebGL and retry. Your draft is safe.')
  let timer = setTimeout(fail, 35000)
  let send = (_key: number, _down: boolean) => {}
  async function start() {
    const signal = ctrl.signal
    if (typeof input === 'string') {
      const [lib, wasm] = await Promise.all([
        bytes(
          lua + 'index.js',
          '5L/cu3YcvA5cVntTMFaEw24CrZg2ka3UYPm+hXLjp3jKXUSROddLvOhoBky9PtwG',
          signal,
        ),
        bytes(
          lua + 'glue.wasm',
          'txHgNrBRsW+tcBOWQ42NC3sHL0NyMefsw2VSSB2jZUnQ02jMHmPAxS0cPzDbEjQ/',
          signal,
        ),
      ])
      if (signal.aborted) return
      const url = URL.createObjectURL(new Blob([worker], { type: 'text/javascript' }))
      const w = new Worker(url)
      clean = () => {
        w.terminate()
        URL.revokeObjectURL(url)
      }
      w.onerror = fail
      w.onmessage = ({ data }) => {
        if (data.ready) {
          clearTimeout(timer)
          timer = setTimeout(() => done('Stopped after two seconds. Check loop bounds.'), 2000)
        } else done(data.error ? 'Lua error · ' + data.error : 'Lua 5.4 → ' + data.value)
      }
      w.postMessage({ lib, wasm, source: input }, [lib, wasm])
      return
    }
    const [lib, wasm] = await Promise.all([
      bytes(
        love + 'love.js',
        'gSZGIuiqhFdLGw9SUOpyZ3q3xqwVN8BWXxJ+hjHnfbtVBHGrxN3cOHLBSNMnl8Es',
        signal,
      ),
      bytes(
        love + 'love.wasm',
        'NNFyqaAP2RLft0wCXrRfHpXL1pqQa5FrOljHF/ZzgTnG9t9ZxqY7ECBZQrcHhfbd',
        signal,
      ),
    ])
    if (signal.aborted) return
    const f = document.createElement('iframe')
    const { port1, port2 } = new MessageChannel()
    clean = () => {
      port1.close()
      port2.close()
    }
    send = (key, down) => port1.postMessage({ key, down })
    f.sandbox.add('allow-scripts')
    f.title = 'LÖVE game preview'
    f.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src blob: 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src blob: data:; connect-src blob:"><style>body{margin:0;background:#14213e}canvas{display:block;width:100%!important;height:auto!important}</style><canvas id="canvas" width="400" height="240" tabindex="0"></canvas><script>${frame}</script>`
    port1.onmessage = ({ data }) => {
      if (data.error) return fail()
      if (data.line === 'ENGINE 11.5.0') {
        clearTimeout(timer)
        timer = setTimeout(() => done('Preview ended after five minutes.'), 300000)
        report('LÖVE 11.5.0 · Ready')
      }
      if (data.line?.startsWith('FRAME ')) report('LÖVE 11.5.0 · ' + data.line.slice(6))
      if (data.line?.startsWith('ENGINE ') && data.line !== 'ENGINE 11.5.0')
        done('Unexpected engine version.')
    }
    f.onload = () => f.contentWindow?.postMessage({ lib, wasm, game: input }, '*', [port2, lib, wasm])
    host.replaceChildren(f)
  }
  start().catch(fail)
  return { stop, send: (key: number, down: boolean) => send(key, down) }
}
