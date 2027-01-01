import type { CoursePlugin } from '../../engine/plugin'
import { codingTasks } from '../../curriculum/cs50p/practice'
export default [
  {
    id: 'practice',
    version: 1,
    editor: () => import('./Editor'),
    scene: () => import('./Scene'),
    exercises: Object.fromEntries([...codingTasks].map(([id, t]) => [id, t.exercise])),
  },
] satisfies CoursePlugin[]
