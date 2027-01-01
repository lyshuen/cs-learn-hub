import type { CoursePlugin } from '../../engine/plugin'
import { assignments } from './catalog'
import { exercise } from './grade'
import { blank, unpack } from './projects'

import { drills } from './studio'
import { workshop } from './studio/plan'
export default [
  { id: 'workshop', version: 1, editor: () => import('./studio/Workshop'), workshop },
  {
    id: 'practice',
    version: 1,
    editor: () => import('./studio/Panel'),
    scene: async () => ({ default: (await import('./studio/Panel')).Scene }),
    exercises: Object.fromEntries([...drills].map(([k, t]) => [k, t.exercise])),
  },
  {
    id: 'portfolio',
    version: 1,
    editor: () => import('./Editor'),
    scene: () => import('./Scene'),
    workshop: { starter: JSON.stringify(blank), valid: (answer) => !!unpack(answer) },
    exercises: Object.fromEntries(
      [...assignments].map(([key, { brief, lesson, deliveries, t }]) => {
        const handoff = deliveries.some((d) => d.handoff && d.ticket === t)
        const job = handoff ? { ...t, why: `${t.why} ${brief.client} · “${brief.reply}”` } : t
        return [key, exercise(job, lesson.note)]
      }),
    ),
  },
] satisfies CoursePlugin[]
