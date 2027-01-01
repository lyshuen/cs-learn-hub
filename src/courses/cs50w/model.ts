import type { FileData, Rules } from '../../engine/sql/model'

import type { PageLab, ScriptLab, ButtonLab } from '../../engine/web/model'
export type { PageCode, PageLab, Call, Value, ScriptLab, ButtonLab } from '../../engine/web/model'
export interface PythonLab {
  kind: 'python'
  fn: string
  cases: [args: string, expected: string][]
  preserveList?: boolean
}
export interface TestLab {
  kind: 'test'
  good: string
  bad: string[]
}
export interface SqlLab {
  kind: 'sql'
  file: FileData
  rules: Rules
}
export type ModelLab =
  | { kind: 'git'; branch: boolean }
  | { kind: 'route'; paths: string[] }
  | { kind: 'template'; contexts: Context[] }
  | { kind: 'pipeline'; jobs: string[] }
  | {
      kind: 'scale'
      demand: number
      capacity: number
      hits: number
      target: number
      cost: number
      fresh: boolean
    }
export interface Context {
  [key: string]: string | boolean | string[]
}
export type Lab = PageLab | ScriptLab | ButtonLab | PythonLab | TestLab | SqlLab | ModelLab

export function ticket(
  id: string,
  title: string,
  prompt: string,
  starter: string,
  answer: string,
  hint: string,
  guide: string,
  why: string,
  lab: Lab,
) {
  return { id, title, prompt, starter, answer, hint, guide, why, lab }
}
export type Ticket = ReturnType<typeof ticket>

export interface Mission {
  requires?: string[]
  id: string
  title: string
  question: string
  keywords: string
  outcome: string
  misconception: string
  note: string
  takeaway: string
  deeper: string
  bridge: string
  follow: string
  // An experiment and a guided change lead to a new challenge and four independent reviews.
  work: [Ticket, Ticket, Ticket, Ticket, Ticket, Ticket, Ticket]
}
export interface Brief {
  topic: string
  name: string
  client: string
  reply: string
  request: string
  lessons: Mission[]
}

export const language: Record<Lab['kind'], string> = {
  html: 'HTML',
  css: 'CSS',
  js: 'JavaScript',
  dom: 'JavaScript',
  git: 'Git commands',
  route: 'URL patterns',
  template: 'Django template',
  sql: 'SQL',
  python: 'Python',
  test: 'Python test',
  pipeline: 'Release plan',
  scale: 'Server settings',
}
export const codeLimit = 4000
