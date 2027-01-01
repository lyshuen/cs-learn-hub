import python from '@antonz/python-wasi/dist/python.wasm?url'
import { executePython, limitMemory, type PythonRequest } from './runtime'

// Only the interpreter is reused. Neither source nor input is part of a request URL.
async function load() {
  const response = await fetch(python, { credentials: 'omit' })
  if (!response.ok) throw new Error('Python is unavailable')
  return WebAssembly.compile(limitMemory(new Uint8Array(await response.arrayBuffer())))
}

let ready: Promise<WebAssembly.Module> | undefined
self.onmessage = async ({ data }: MessageEvent<PythonRequest | PythonRequest[]>) => {
  try {
    ready ??= load()
    const module = await ready
    self.postMessage({ state: 'running' })
    if (Array.isArray(data)) {
      if (!data.length || data.length > 8) throw Error('Check suite size')
      const result = []
      for (const request of data) result.push(await executePython(module, request))
      self.postMessage({ state: 'done', result })
      return
    }
    const result = await executePython(module, data, (output) => {
      self.postMessage({ state: 'preview', output })
    })
    self.postMessage({ state: 'done', result })
  } catch {
    self.postMessage({ state: 'failed' })
  }
}
