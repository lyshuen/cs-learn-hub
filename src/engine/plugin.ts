import type { ComponentType } from 'react'
import type { Feedback } from './types'

/** Only the reference is serialised in a lesson. Code comes from the local course folder. */
export interface PluginActivity {
  kind: 'plugin'
  course: string
  tool: string
  exercise: string
}

export interface EditorProps {
  answer: string
  change: (value: string) => void
  locked: boolean
  exercise?: string
  /** Independent workshops can show a record of completed lessons in their course. */
  completed?: string[]
  /** Latest successful answers from this tool's current lesson challenges, by exercise. */
  solutions?: ReadonlyMap<string, string>
}

export interface SceneProps {
  exercise: string
  answer: string
}

export interface DraftFormat {
  starter: string
  valid: (answer: string) => boolean
}

export interface LiveCheck {
  worker: () => Worker
  request: (answer: string) => unknown
  feedback: (result: unknown, answer?: string) => Feedback
}

export type PluginExercise = DraftFormat & {
  example: string
  describe?: (answer: string) => string
  instructions?: string
} & ({ check: (answer: string) => Feedback; live?: never } | { live: LiveCheck; check?: never })

export interface CoursePlugin {
  id: string
  version: number
  editor?: () => Promise<{ default: ComponentType<EditorProps> }>
  scene?: () => Promise<{ default: ComponentType<SceneProps> }>
  workshop?: DraftFormat
  exercises?: Record<string, PluginExercise>
}

export const draftLimit = 20_000
export function accepts(format: DraftFormat | undefined, answer: string) {
  if (!format || typeof answer !== 'string' || answer.length > draftLimit) return false
  try {
    return format.valid(answer) === true
  } catch {
    return false
  }
}

export function validFeedback(result: Feedback) {
  return (
    result &&
    typeof result.ok === 'boolean' &&
    typeof result.message === 'string' &&
    result.message.trim().length > 0 &&
    result.message.length <= draftLimit
  )
}
