import { loadJS, executeJS, type JSRequest } from './js'
self.onmessage = async ({ data }: MessageEvent<JSRequest>) => {
  try {
    const vm = await loadJS()
    self.postMessage({ state: 'running' })
    self.postMessage({ state: 'done', result: executeJS(vm, data) })
  } catch {
    self.postMessage({ state: 'failed' })
  }
}
