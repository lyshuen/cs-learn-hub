import * as base from '../engine/base'
import type { Checks, Lesson } from '../engine/types'
import { actionsFor } from '../progress/book'
import { storageFor } from '../progress/storage'
import { events, loops } from './blocks'
import { codes } from './codes'
import { conditions } from './conditions'
import { lessonCourse } from './courses'
import type { Area } from './courseTypes'
import { foundationSource } from './generated/registry'
import { openingCases, openingProjects } from './introPractice'
import { type Concept, foundationArea, opening } from './opening'
import { pixels } from './pixels'
import { binary } from './signals'

function practicePrompt(course: string, outcome: string) {
  const experiment =
    course === 'cs50p'
      ? 'Write a short Python example from scratch. Predict what happens for two different inputs, then run both.'
      : course === 'cs50sql'
        ? 'Make a tiny database example. Predict the result, change one record and check which part of your prediction changes.'
        : course === 'cs50w'
          ? 'Sketch a second user journey. Change one input or action and describe how the app should respond.'
          : 'Create a new example. Change one condition, predict the result and test your reasoning step by step.'
  return outcome.replace(/[.!?]?$/, '.') + ' ' + experiment
}

export function catalogue(
  checks: Checks,
  sourceLessons: Lesson[],
  concepts: Concept[],
  areas: Area[],
  continuesAt?: string,
) {
  // Older units already describe transfer tasks. Use them for the same optional
  // practice panel in both downloads, preserving custom builds and saved task IDs.
  const topics = new Map(concepts.map((c) => [c.id, c]))
  const lessons = sourceLessons.map((lesson) => {
    const topic = topics.get(lesson.id)
    if (lesson.independent || !topic) return lesson
    return {
      ...lesson,
      independent: {
        title: topic.transfer,
        prompt: practicePrompt(lessonCourse(lesson.id), topic.outcome),
      },
    }
  })
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]))
  const knownConcepts = concepts.filter((c) => byId.has(c.id))
  // The last foundation summary and its onward link also work before a second download.
  function after(id: string) {
    const index = knownConcepts.findIndex((c) => c.id === id)
    if (index < 0) return
    const next = knownConcepts[index + 1] ?? concepts.find((c) => c.id === continuesAt)
    if (next && lessonCourse(next.id) === lessonCourse(id)) return next
  }
  const state = actionsFor(checks)
  const actions = { ...state, ...storageFor(checks, state) }
  return { lessons, byId, knownConcepts, after, actions, areas }
}
export const foundations = catalogue(
  base,
  [binary, codes, pixels, events, loops, conditions].map((l) => ({
    ...l,
    practice: openingCases[l.id],
    independent: openingProjects[l.id],
  })),
  opening,
  [foundationArea(foundationSource)],
  opening.at(-1)?.id,
)
export type Catalogue = typeof foundations
