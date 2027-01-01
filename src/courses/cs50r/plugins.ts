import type { CoursePlugin } from '../../engine/plugin'
import { drills } from './model'
import { workshop } from './draft'
export default [
  {
    id: 'studio',
    version: 1,
    editor: () => import('./Editor'),
    workshop,
    exercises: Object.fromEntries([...drills].map(([id, t]) => [id, t.exercise])),
  },
] satisfies CoursePlugin[]
