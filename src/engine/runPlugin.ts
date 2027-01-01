import { validFeedback, type LiveCheck } from './plugin'

/** One worker per submission. Failures are distinct from a completed, incorrect answer. */
export function runPlugin(check: LiveCheck, answer: string, signal: AbortSignal) {
  return runPluginJob(
    check.worker,
    () => check.request(answer),
    signal,
    (value) => {
      const result = check.feedback(value, answer)
      if (!validFeedback(result)) throw new Error('Invalid feedback')
      return result
    },
  )
}

// Previews share the same cancellation, startup and execution limits as grades.
export function runPluginJob<T>(
  create: () => Worker,
  request: () => unknown,
  signal: AbortSignal,
  decode: (result: unknown) => T,
) {
  return new Promise<T>((resolve, reject) => {
    signal.throwIfAborted()
    const worker = create()
    let started = false
    let settled = false
    const finish = (result?: T) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal.removeEventListener('abort', cancel)
      worker.terminate()
      if (result !== undefined) resolve(result)
      else reject(new Error('Check unavailable'))
    }
    const cancel = () => finish()
    signal.addEventListener('abort', cancel, { once: true })
    let timer = setTimeout(cancel, 60_000)
    worker.onerror = cancel
    worker.onmessageerror = cancel
    worker.onmessage = ({ data }) => {
      if (settled) return
      if (data?.state === 'running' && !started) {
        started = true
        clearTimeout(timer)
        timer = setTimeout(cancel, 4000)
      } else if (started && data?.state === 'done' && data.result !== undefined) {
        try {
          finish(decode(data.result))
        } catch {
          cancel()
        }
      } else if (data?.state !== 'preview') cancel()
    }
    try {
      worker.postMessage(request())
    } catch {
      cancel()
    }
  })
}
