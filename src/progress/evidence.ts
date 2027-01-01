import type { Lesson } from '../engine/types'
import type { Book } from './book'
import { afterFeedback } from './feedback'
import { lessonState, reviewState } from './navigation'

const day = 86_400_000
const windows = [
  { target: 1, from: 1, until: 4 },
  { target: 7, from: 5, until: 11 },
  { target: 30, from: 25, until: 41 },
]
type WindowState = 'later' | 'due' | 'missed' | 'unavailable' | 'independent' | 'supported'

export function evidence(book: Book, lesson: Lesson, now: number) {
  const { run, complete, restartLesson } = lessonState(book, lesson.id)
  const { attempts, priorUse, activeReview, firstStarts, versions, freshAvailable, reviewInProgress } =
    reviewState(book, lesson)
  const last = lesson.steps.at(-1)
  const first = attempts.find((a) => a.role === 'challenge')
  // An older backup may omit both flags. An explicit replay or correction
  // cannot tell us the outcome of a missing first submission.
  const missing = first
    ? first.first === false || first.fresh === false
    : priorUse.some((a) => a.taskId === last?.id && a.version === last.version)
  const challenge = missing ? undefined : first
  const reached = !!challenge || missing || run?.taskId === last?.id
  const firstIndependent = attempts.find((a) => a.independent)
  const { first: firstIssue, trial, recovery, unresolved } = afterFeedback(book, lesson, attempts)
  const transfer = challenge
    ? challenge.independent
      ? 'independent'
      : 'supported'
    : missing
      ? 'unknown'
      : reached
        ? 'reached'
        : 'later'
  const finish =
    book.stops?.find((s) => s.conceptId === lesson.id && s.mode === 'learn')?.at ?? run?.updated ?? now
  const recall = windows.map(({ target, from, until }) => {
    const open = finish + from * day,
      close = finish + until * day
    const attempt = attempts.find(
      (a) => a.role === 'review' && a.first && a.fresh && (a.started ?? a.at) >= open && a.at < close,
    )
    const state: WindowState =
      !complete || now < open
        ? 'later'
        : attempt
          ? attempt.independent
            ? 'independent'
            : 'supported'
          : versions.every((key) => (firstStarts.get(key) ?? Infinity) < open)
            ? 'unavailable'
            : now >= close
              ? 'missed'
              : 'due'
    return { target, state, attempt, open, days: Math.round(((attempt?.at ?? now) - finish) / day) }
  })
  const due = recall.find((w) => w.state === 'due')?.target
  return {
    run,
    complete,
    restartLesson,
    attempts,
    priorUse,
    challenge,
    reached,
    transfer,
    firstIndependent,
    firstIssue,
    trial,
    recovery,
    recovered: !!recovery,
    needsPractice: !!unresolved,
    windows: recall,
    due,
    daysSinceFinish: Math.round((now - finish) / day),
    reviewInProgress,
    freshAvailable,
    activeReview,
  }
}

export function summary(book: Book, lessons: Lesson[], now: number) {
  const items = lessons.map((l) => evidence(book, l, now))
  const stops = book.stops ?? []
  return {
    stops: stops.length,
    continued: stops.filter((s) => s.choice && s.choice !== 'stop').length,
    reached: items.filter((i) => i.reached).length,
    attempted: items.filter((i) => i.challenge).length,
    missing: items.filter((i) => i.transfer === 'unknown').length,
    transferSuccess: items.filter((i) => i.transfer === 'independent').length,
    hadIssue: items.filter((i) => i.firstIssue).length,
    followedUp: items.filter((i) => i.trial).length,
    recovered: items.filter((i) => i.recovered).length,
    recall: windows.map(({ target }, k) => {
      const entries = items.map((i) => i.windows[k].state)
      return {
        target,
        returned: entries.filter((s) => s === 'supported' || s === 'independent').length,
        independent: entries.filter((s) => s === 'independent').length,
        missed: entries.filter((s) => s === 'missed').length,
        unavailable: entries.filter((s) => s === 'unavailable').length,
      }
    }),
  }
}
