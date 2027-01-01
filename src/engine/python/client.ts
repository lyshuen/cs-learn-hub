import { runPluginJob } from '../runPlugin'
import type { PythonRequest, PythonResult } from './runtime'
export const runPython = (code: string, signal: AbortSignal, tests = '', input = '') => {
  const request: PythonRequest = {
    mode: tests ? 'tests' : 'program',
    draft: { code, input, notes: '', tests },
  }
  return runPluginJob(
    () => new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' }),
    () => request,
    signal,
    (o) => o as PythonResult,
  )
}
