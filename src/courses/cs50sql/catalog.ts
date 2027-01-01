import { designing } from './cases/designing'
import { optimizing } from './cases/optimizing'
import { project } from './cases/project'
import { querying } from './cases/querying'
import { relating } from './cases/relating'
import { scaling } from './cases/scaling'
import { viewing } from './cases/viewing'
import { writing } from './cases/writing'
import { coaching } from './coaching'
import type { Chapter, Lead } from './model'

export const chapters: Chapter[] = [
  querying,
  relating,
  designing,
  writing,
  viewing,
  optimizing,
  scaling,
  project,
]
function withChallengeHelp(lesson: Chapter['lessons'][number]): Chapter['lessons'][number] {
  const { hint, guide } = coaching[`cs50sql-${lesson.id}`]
  const [opening, guided, challenge] = lesson.steps
  return { ...lesson, steps: [opening, guided, { ...challenge, hint, guide }] }
}
export const files = chapters.flatMap((chapter, index) =>
  chapter.lessons.map((lesson) => ({
    chapter,
    label: chapter === project ? 'Final case' : `Case ${index + 1}`,
    lesson: withChallengeHelp(lesson),
    id: `cs50sql-${lesson.id}`,
  })),
)
export const story = files.filter((file) => !!file.lesson.clue)
export const assignments = new Map<string, (typeof files)[number] & { lead: Lead }>(
  files.flatMap((file) =>
    [...file.lesson.steps, ...file.lesson.reviews].map(
      (lead) => [`${file.lesson.id}-${lead.id}`, { ...file, lead }] as const,
    ),
  ),
)

// Historical prerequisites are unchanged when authors insert another lesson.
export const follows: Record<string, string[]> = {
  library: [],
  courier: ['cs50sql-library'],
  passes: ['cs50sql-courier'],
  parcels: ['cs50sql-passes'],
  seals: ['cs50sql-parcels'],
  custody: ['cs50sql-seals'],
  repair: ['cs50sql-custody'],
  audit: ['cs50sql-repair'],
  views: ['cs50sql-audit'],
  brief: ['cs50sql-views'],
  scans: ['cs50sql-brief'],
  handoff: ['cs50sql-scans'],
  replicas: ['cs50sql-handoff'],
  bindings: ['cs50sql-replicas'],
  trail: ['cs50sql-bindings'],
  verdict: ['cs50sql-trail'],
}
