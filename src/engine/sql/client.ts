import { runPluginJob } from '../runPlugin'
import type { Preview, Request } from './runtime'

export function worker() {
  return new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
}

export const run = (request: Request, signal: AbortSignal) =>
  runPluginJob(
    worker,
    () => request,
    signal,
    (output) => output as Preview,
  )
