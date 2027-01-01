import type { Lesson } from '../engine/types'
import type { Concept, Status } from './opening'

export type CourseId = string
export interface CourseManifest {
  id: CourseId
  name: string
  edition: string
  source: string
  first: string
  status: 'draft' | 'unlisted' | 'published'
  intro?: string
  title?: string
  theme?: string
  scene?: 'harbour' | 'ferry'
  artwork?: string
  layout?: 'compact' | 'outline'
  tools?: Array<{ id: string; label: string; href?: string }>
  lessonTools?: Record<string, string>
  completion?: { label: string; href: string }
  labels?: {
    duration?: string
    explore?: string
    reviewTitle?: string
    reviewAction?: string
    completionTitle?: string
    completionPrompt?: string
  }
  credits?: string
}
export type CourseLink = Pick<
  Course,
  'id' | 'name' | 'home' | 'prefix' | 'first' | 'status' | 'theme' | 'layout'
>
export interface CourseDirectory {
  links: Record<CourseId, CourseLink>
  lessonGroups: Record<CourseId, string>
}
export interface Course extends CourseManifest {
  home: string
  prefix: string
}

export interface CourseUnit {
  icon?: string[]
  concept: Concept
  lesson: Lesson
  question: string
  keywords: string
}
export interface CourseContent {
  areas: Array<{ id: string; title: string; label?: string; official?: string; url?: string }>
  units: CourseUnit[]
}

export interface Area {
  course: CourseId
  id: string
  title: string
  label: string
  official: string
  url: string
}

export interface Evidence {
  source: string
  status: Exclude<Status, 'planned'>
  unit: string[]
  browser: string[]
  observations?: string
}
