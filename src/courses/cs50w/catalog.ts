import { cafe } from './missions/cafe'
import { git } from './missions/git'
import { python } from './missions/python'
import { django } from './missions/django'
import { database } from './missions/database'
import { basket } from './missions/basket'
import { dashboard } from './missions/dashboard'
import { testing } from './missions/testing'
import { festival } from './missions/festival'
import { launch } from './missions/launch'
import type { Brief, Ticket } from './model'

export const briefs: Record<string, Brief> = {
  cafe,
  git,
  python,
  django,
  database,
  basket,
  dashboard,
  testing,
  festival,
  launch,
}
const destinations: Record<string, { file: string; activity: string; handoff: boolean }> = {
  menu: { file: 'index.html', activity: 'order', handoff: false },
  mobile: { file: 'style.css', activity: 'cap', handoff: true },
  stage: { file: 'stage.txt', activity: 'repair', handoff: false },
  branches: { file: 'branches.txt', activity: 'combine', handoff: true },
  fare: { file: 'fare.py', activity: 'age', handoff: false },
  sailings: { file: 'sailings.py', activity: 'next', handoff: true },
  routes: { file: 'routes.txt', activity: 'compose', handoff: false },
  templates: { file: 'template.txt', activity: 'board', handoff: true },
  models: { file: 'models.sql', activity: 'directory', handoff: false },
  migrate: { file: 'migrate.sql', activity: 'place', handoff: true },
  prices: { file: 'prices.js', activity: 'total', handoff: false },
  clicks: { file: 'main.js', activity: 'both', handoff: true },
  layout: { file: 'style.css', activity: 'switch', handoff: false },
  state: { file: 'main.js', activity: 'restore', handoff: true },
  tests: { file: 'tests.py', activity: 'fee', handoff: false },
  pipeline: { file: 'pipeline.txt', activity: 'ship', handoff: true },
  scale: { file: 'scale.txt', activity: 'reserve', handoff: false },
  access: { file: 'access.py', activity: 'staff', handoff: true },
  request: { file: 'view.py', activity: 'party', handoff: false },
  launch: { file: 'query.sql', activity: 'ship', handoff: true },
}
export function deliverables(brief: Brief) {
  const output = brief.lessons.flatMap((lesson) => {
    const destination = destinations[lesson.id]
    if (!destination) return []
    const ticket = lesson.work.find((t) => t.id === destination.activity)
    if (!ticket || ticket !== lesson.work[2]) throw Error(`Missing portfolio challenge for ${lesson.id}`)
    return [{ lesson, ticket, ...destination }]
  })
  if (new Set(output.map((o) => o.file)).size !== output.length)
    throw Error('Duplicate portfolio filename')
  return output
}
export const commissions = Object.entries(briefs).map(([slug, brief], week) => ({
  slug,
  brief,
  week,
  deliveries: deliverables(brief),
}))
export const desks = commissions.flatMap((entry) =>
  entry.brief.lessons.map((lesson) => ({
    ...entry,
    lesson,
    id: `cs50w-${lesson.id}`,
  })),
)
export function reference(id: string, t: Ticket) {
  return `${id}-${t.id}`
}
export const assignments = new Map(
  desks.flatMap((d) => d.lesson.work.map((t) => [reference(d.lesson.id, t), { ...d, t }] as const)),
)
export type Assignment = NonNullable<ReturnType<typeof assignments.get>>

export function assignmentFor(id: string) {
  const value = assignments.get(id)
  if (!value) throw Error('Unknown studio exercise')
  return value
}
export function commissionFor(slug: string) {
  const value = commissions.find((c) => c.slug === slug)
  if (!value) throw Error('Unknown studio project')
  return value
}

// Historical prerequisites are unchanged when authors insert another lesson.
export const follows: Record<string, string[]> = {
  menu: [],
  mobile: ['cs50w-menu'],
  stage: ['cs50w-mobile'],
  branches: ['cs50w-stage'],
  fare: ['cs50w-branches'],
  sailings: ['cs50w-fare'],
  routes: ['cs50w-sailings'],
  templates: ['cs50w-routes'],
  models: ['cs50w-templates'],
  migrate: ['cs50w-models'],
  prices: ['cs50w-migrate'],
  clicks: ['cs50w-prices'],
  layout: ['cs50w-clicks'],
  state: ['cs50w-layout'],
  tests: ['cs50w-state'],
  pipeline: ['cs50w-tests'],
  scale: ['cs50w-pipeline'],
  access: ['cs50w-scale'],
  request: ['cs50w-access'],
  launch: ['cs50w-request'],
}
