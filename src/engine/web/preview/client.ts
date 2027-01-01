import { runPluginJob } from '../../../engine/runPlugin'
import type { JSOutput, JSRequest } from './js'

export function scriptWorker() {
  return new Worker(new URL('./jsWorker.ts', import.meta.url), { type: 'module' })
}
export function runJS(request: JSRequest, signal: AbortSignal) {
  return runPluginJob(
    scriptWorker,
    () => request,
    signal,
    (value) => value as JSOutput,
  )
}
export function pageWorker() {
  return new Worker(new URL('./pageWorker.ts', import.meta.url), { type: 'module' })
}
