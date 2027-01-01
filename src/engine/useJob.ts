import { useLayoutEffect, useRef, useState } from 'react'

// Editing or leaving a lab cancels the old job. A late worker can never
// replace the result of a newer run.
export function useJob<T>(key: string) {
  const pending = useRef<AbortController | null>(null)
  const [job, setJob] = useState<{ key: string; result?: T; problem?: string; busy?: boolean }>()
  useLayoutEffect(() => {
    setJob((previous) => (previous?.key === key ? previous : undefined))
    return () => {
      pending.current?.abort()
      pending.current = null
    }
  }, [key])
  function stop() {
    pending.current?.abort()
    pending.current = null
    setJob(undefined)
  }
  async function start(work: (signal: AbortSignal) => Promise<T>) {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setJob((prev) => ({ key, busy: true, result: prev?.key === key ? prev.result : undefined }))
    const { signal } = controller
    try {
      const result = await work(signal)
      if (!signal.aborted) setJob({ key, result })
    } catch {
      if (!signal.aborted)
        setJob({
          key,
          problem: 'The run stopped or the engine could not load. Check for long loops, then try again.',
        })
    } finally {
      if (pending.current === controller) pending.current = null
    }
  }
  const current = job?.key === key ? job : undefined
  return { start, stop, busy: !!current?.busy, result: current?.result, problem: current?.problem }
}
