import runner from './runner.js?raw'
const base = 'https://cdn.jsdelivr.net/npm/webr@0.6.1/dist/'
const policy = `default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: ${base}; worker-src blob:; connect-src blob: ${base} https://repo.r-wasm.org/bin/emscripten/contrib/4.6/; base-uri 'none'; form-action 'none'`
export type Output = { pending?: boolean; message: string; rows?: string[][]; image?: Blob }
export function run(code: string, pkg: string, update: (value: Output) => void) {
  const frame = document.createElement('iframe')
  frame.hidden = true
  frame.sandbox.add('allow-scripts')
  frame.referrerPolicy = 'no-referrer'
  frame.title = 'Isolated R session'
  const { port1, port2 } = new MessageChannel()
  let active = true
  let timer = window.setTimeout(
    () => finish({ message: 'Download timed out. Retry or download your script for RStudio.' }),
    120000,
  )
  function stop() {
    active = false
    clearTimeout(timer)
    frame.remove()
    port1.close()
    port2.close()
  }
  function finish(value: Output) {
    if (active) {
      stop()
      update(value)
    }
  }
  port1.onmessage = ({ data }) => {
    if (!active || !data) return
    if (data.stage === 'packages')
      update({ pending: true, message: 'Loading ' + pkg + ' and dependencies…' })
    if (data.stage === 'running') {
      clearTimeout(timer)
      timer = window.setTimeout(
        () => finish({ message: 'Time limit reached. The session was cleared. Check loops and retry.' }),
        15000,
      )
      update({ pending: true, message: 'Running in a fresh R session…' })
    }
    if (data.stage === 'failed' && typeof data.output === 'string')
      finish({ message: data.output.slice(0, 2000) + '\nEdit and retry or download for RStudio.' })
    if (data.stage !== 'done' || typeof data.output !== 'string') return
    const { rows, plot } = data
    if (
      !Array.isArray(rows) ||
      rows.length > 26 ||
      !rows.every(
        (r) =>
          Array.isArray(r) && r.length <= 10 && r.every((c) => typeof c === 'string' && c.length <= 320),
      )
    )
      return
    const message = data.output.slice(0, 12000) || 'Finished with no console output.'
    if (!plot) {
      finish({ message, rows })
      return
    }
    if (!(plot instanceof ImageBitmap) || plot.width > 4096 || plot.height > 4096) return
    const canvas = document.createElement('canvas')
    canvas.width = plot.width
    canvas.height = plot.height
    canvas.getContext('2d')?.drawImage(plot, 0, 0)
    plot.close()
    canvas.toBlob((image) => finish({ message, rows, image: image ?? undefined }))
  }
  // A one-use MessagePort binds replies to this frame. Opaque recipients require "*".
  frame.onload = () => {
    if (active) frame.contentWindow?.postMessage({ code, pkg }, '*', [port2])
  }
  frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${policy}"><script type="module">${runner}</script>`
  document.body.append(frame)
  return stop
}
