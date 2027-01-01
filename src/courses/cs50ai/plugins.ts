import type { CoursePlugin } from '../../engine/plugin'
import { drills } from './catalog'
import { sandbox } from './draft'
export default [
  {
    id: 'sandbox',
    version: 1,
    workshop: sandbox,
    editor: () => import('./Panel'),
    scene: () => import('./Scene'),
    exercises: Object.fromEntries([...drills].map(([k, t]) => [k, t.exercise])),
  },
] satisfies CoursePlugin[]
