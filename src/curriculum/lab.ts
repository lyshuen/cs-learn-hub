import type { PluginExercise } from '../engine/plugin'
import type { Task } from '../engine/types'
import type { CourseUnit } from './courseTypes'
import { topic } from './opening'
import { task } from './task'

export type Trial = {
  title: string
  prompt: string
  why: string
  hint?: string
  guide?: string
  exercise: PluginExercise
}
export interface Lab {
  id: string
  title: string
  area: string
  question: string
  deeper?: string
  principle: string
  pitfall: string
  requires: string[]
  trials: (Trial | Task)[]
}
export function labUnit(course: string, tool: string, lab: Lab): CourseUnit {
  const { id, trials, principle, question, pitfall, area, requires, title } = lab
  if (trials.length < 7) throw Error(`Incomplete lab ${id}`)
  const all = trials.map((t, i) => {
    const key = trialKey(i)
    if ('activity' in t) {
      if (t.id !== key) throw Error(`Expected ${id}/${key}`)
      return t
    }
    const answer = t.exercise.describe?.(t.exercise.example) ?? t.exercise.example
    return task({
      id: key,
      role: i === 0 ? 'explore' : i === 1 ? 'guide' : i === 2 ? 'challenge' : 'review',
      title: t.title,
      prompt: t.prompt,
      action: 'Check work',
      activity: { kind: 'plugin', course, tool, exercise: `${id}-${key}` },
      hint: t.hint ?? `Find the flaw in this claim. “${pitfall}”`,
      guide: t.guide ?? t.why,
      worked: answer,
      explain: t.why,
      insight: i === 2 ? 'Challenge complete' : i > 2 ? 'Review complete' : 'Check passed',
    })
  })
  const reviews = all.slice(3)
  // This panel is available before any reviews. Only draw on completed steps.
  const challenge = all[2]
  const deeper =
    lab.deeper ??
    (challenge.explanation === principle
      ? `Look back at “${challenge.title}”. Change one input. Which part of your result should change, and which part must still follow the same rule? Try to find a case that would break your approach.`
      : `In “${challenge.title}” you saw why this works. ${challenge.explanation} What could you change in the example to make the outcome different?`)

  return {
    concept: topic(
      area,
      id,
      title,
      requires,
      principle,
      pitfall,
      all[0].title,
      all[2].title,
      reviews.map((t) => t.title).join(', '),
    ),
    question,
    keywords: `${title} ${trials.map((t) => t.title).join(' ')}`,
    lesson: {
      id,
      version: 1,
      minutes: 8,
      steps: all.slice(0, 3),
      reviews,
      takeaway: principle,
      deeper,
      bridge: question,
      afterFeedback: { id: reviews[0].id, reason: reviews[0].prompt },
    },
  }
}
const trialKey = (i: number) => ['try', 'guide', 'apply'][i] ?? `review-${i - 2}`
export function labIndex<T extends Trial>(labs: { id: string; trials: (T | Task)[] }[]) {
  const index = new Map<string, T>()
  for (const lab of labs)
    for (const [i, t] of lab.trials.entries()) {
      if ('activity' in t) continue
      const key = `${lab.id}-${trialKey(i)}`
      if (index.has(key)) throw Error(`Duplicate trial ${key}`)
      index.set(key, t)
    }
  return index
}
