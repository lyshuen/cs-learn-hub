import { basics } from './basics'
import { advanced } from './advanced'
import { project } from './project'

import { expandPython } from './practice'

export const originalPython = [...basics, ...advanced, project]
export const pythonUnits = expandPython(originalPython)
export const pythonLessons = pythonUnits.map(({ lesson }) => lesson)
