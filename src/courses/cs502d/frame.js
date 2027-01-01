// Only the host-generated, bounded .love archive enters this frame.
window.addEventListener('message', function start(event) {
  if (event.source !== parent || !event.ports[0]) return
  window.removeEventListener('message', start)
  const port = event.ports[0],
    canvas = document.querySelector('canvas')
  function fail() {
    port.postMessage({ error: true })
  }
  window.addEventListener('error', fail)
  window.addEventListener('unhandledrejection', fail)
  canvas.addEventListener('webglcontextlost', fail)
  const script = document.createElement('script')
  script.src = URL.createObjectURL(new Blob([event.data.lib], { type: 'text/javascript' }))
  script.onerror = fail
  script.onload = () => {
    let released = false
    const config = {
      canvas,
      arguments: ['./game.love'],
      wasmBinary: event.data.wasm,
      INITIAL_MEMORY: 16777216,
      preRun: [
        () =>
          config.FS_createDataFile(
            '/game.love',
            null,
            new Uint8Array(event.data.game),
            true,
            false,
            true,
          ),
      ],
      print: (line) => port.postMessage({ line: String(line).slice(0, 200) }),
      // In an opaque origin the port keeps its startup dependency on a failed
      // IndexedDB sync. Continue with the empty in-memory FS. Never request storage access.
      printErr: (err) => {
        if (
          !released &&
          (err?.name === 'SecurityError' || String(err).includes('Indexed') || err?.target?.error)
        ) {
          released = true
          queueMicrotask(() => config.removeRunDependency('IDBFS_sync'))
        } else console.warn(err)
      },
      onAbort: fail,
    }
    window.Love(config).catch(fail)
  }
  document.head.append(script)
  port.onmessage = ({ data }) => {
    const keys = {
      37: 'ArrowLeft',
      38: 'ArrowUp',
      39: 'ArrowRight',
      40: 'ArrowDown',
      32: 'Space',
      80: 'KeyP',
      78: 'KeyN',
      82: 'KeyR',
      72: 'KeyH',
    }
    const code = keys[data.key]
    if (!code) return
    canvas.focus()
    canvas.dispatchEvent(
      new KeyboardEvent(data.down ? 'keydown' : 'keyup', {
        bubbles: true,
        cancelable: true,
        code,
        keyCode: data.key,
        which: data.key,
        key: data.key === 32 ? ' ' : data.key > 40 ? code.slice(-1).toLowerCase() : code,
      }),
    )
  }
})
