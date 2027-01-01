import init from 'sql.js'
import binary from 'sql.js/dist/sql-wasm-browser.wasm?url'
import { submit, preview, type Request } from './runtime'

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const SQL = await init({ locateFile: () => binary, useOldExtensionFunctions: false })
    self.postMessage({ state: 'running' })
    const result = data.check ? submit(SQL, data) : preview(SQL, data)
    self.postMessage({ state: 'done', result })
  } catch {
    self.postMessage({ state: 'failed' })
  }
}
