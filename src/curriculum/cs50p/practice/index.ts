import type { CourseUnit } from '../../courseTypes'
import { extendPath } from '../../expand'
import { labIndex, labUnit } from '../../lab'
import { coaching } from '../coaching'
import { capstone } from './capstone'
import { conditions } from './conditions'
import { exceptions } from './exceptions'
import { files } from './files'
import { functions } from './functions'
import { libraries } from './libraries'
import { loops } from './loops'
import type { Coding, Practice } from './model'
import { objects } from './objects'
import { patterns } from './patterns'
import { testing } from './testing'
import { tools } from './tools'

const modules = {
  functions,
  conditions,
  loops,
  exceptions,
  libraries,
  testing,
  files,
  patterns,
  objects,
  tools,
  capstone,
}
export const sources = new Map(
  Object.entries(modules).flatMap(([file, labs]) =>
    labs.map((l) => [l.id, `cs50p/practice/${file}`] as const),
  ),
)
export const codingTasks = labIndex<Coding>(Object.values(modules).flat())
export function codingTask(id: string) {
  const trial = codingTasks.get(id)
  if (!trial) throw Error(`Missing Python exercise ${id}`)
  return trial
}

export function expandPython(base: CourseUnit[]) {
  function group(anchor: string, labs: Practice[], before = false) {
    const i = base.findIndex((u) => u.lesson.id === `p-${anchor}`)
    const { concept } = base[i]
    const units = labs.map((lab, j) =>
      labUnit('cs50p', 'practice', {
        ...lab,
        area: concept.area,
        requires: [j ? labs[j - 1].id : base[before ? i - 1 : i].lesson.id],
      }),
    )
    return before ? { before: concept.id, units } : { after: concept.id, units }
  }
  const path = extendPath(base, [
    group('variables', functions.slice(0, 4)),
    group('functions', functions.slice(4)),
    group('conditions', conditions.slice(0, 2)),
    group('logic', conditions.slice(2)),
    group('loops', loops.slice(0, 3), true),
    group('loops', loops.slice(3, 6)),
    group('collections', loops.slice(6)),
    group('exceptions', exceptions.slice(0, 1), true),
    group('exceptions', exceptions.slice(1, 2)),
    group('retry', exceptions.slice(2)),
    group('modules', libraries.slice(0, 4)),
    group('libraries', libraries.slice(4)),
    group('assertions', testing.slice(0, 1), true),
    group('assertions', testing.slice(1, 2)),
    group('tests', testing.slice(2)),
    group('files', files.slice(0, 2)),
    group('csv', files.slice(2)),
    group('regex', patterns.slice(0, 1)),
    group('groups', patterns.slice(1)),
    group('objects', objects.slice(0, 1), true),
    group('objects', objects.slice(1, 2)),
    group('properties', objects.slice(2)),
    group('comprehensions', tools.slice(0, 4), true),
    group('generators', tools.slice(4)),
    group('project', capstone),
  ])
  if (path.length !== base.length + sources.size) throw Error('Check inserted Python lessons')
  return path.map((unit) => {
    const lesson = unit.lesson
    const c = coaching[lesson.id]
    if (!c) throw Error(`Missing Python coaching for ${lesson.id}`)
    const steps = lesson.steps.map((t) =>
      !c.variation && t.role === 'challenge'
        ? { ...t, hints: [c.hint, c.guide, t.hints[2]] as typeof t.hints }
        : t,
    )
    return {
      ...unit,
      lesson: {
        ...lesson,
        steps,
        practice: c.practice,
        independent: { title: unit.concept.title, prompt: c.project },
      },
    }
  })
}
