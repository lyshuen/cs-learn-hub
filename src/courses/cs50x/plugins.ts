import type { CoursePlugin } from '../../engine/plugin'
import { stations } from '../../curriculum/field'
import { projectFormat } from './field/project'

export default [
  {
    id: 'field',
    version: 1,
    editor: () => import('./field/Editor'),
    scene: () => import('./field/Scene'),
    workshop: projectFormat,
    exercises: Object.fromEntries([...stations].map(([id, t]) => [id, t.exercise])),
  },
] satisfies CoursePlugin[]
