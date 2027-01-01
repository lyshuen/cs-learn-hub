import type { CourseUnit } from '../../../curriculum/courseTypes'
import { extendPath } from '../../../curriculum/expand'
import { labIndex, labUnit } from '../../../curriculum/lab'
import { coaching } from '../coaching'
import { stamps } from '../icons'
import { designing } from './designing'
import type { Drill, Study } from './model'
import { optimizing } from './optimizing'
import { project } from './project'
import { querying } from './querying'
import { relating } from './relating'
import { scaling } from './scaling'
import { viewing } from './viewing'
import { writing } from './writing'

const sets = { querying, relating, designing, writing, viewing, optimizing, scaling, project }
export const studies = Object.values(sets).flat()
export const sources = new Map(
  Object.entries(sets).flatMap(([name, items]) => items.map((l) => [l.id, `practice/${name}`] as const)),
)
export const drills = labIndex<Drill>(studies)
export function expand(base: CourseUnit[]) {
  const group = (anchor: string, items: Study[], before = false) => {
    const id = `cs50sql-${anchor}`
    const area = base.find((u) => u.lesson.id === id)?.concept.area
    if (!area) throw Error(`Missing anchor ${id}`)
    return {
      ...(before ? { before: id } : { after: id }),
      units: items.map((l) => {
        const unit = labUnit('cs50sql', 'inquiry', { ...l, area })
        return {
          ...unit,
          icon: stamps[anchor],
          keywords: `${unit.keywords} SQL ${l.trials[0].sheet.note} ${l.trials[2].prompt}`,
        }
      }),
    }
  }
  const units = extendPath(base, [
    group('library', querying.slice(0, 4)),
    group('courier', querying.slice(4)),
    group('passes', relating.slice(0, 2), true),
    group('passes', relating.slice(2, 5)),
    group('parcels', relating.slice(5)),
    group('seals', designing.slice(0, 3), true),
    group('seals', designing.slice(3, 4)),
    group('custody', designing.slice(4)),
    group('repair', writing.slice(0, 3)),
    group('audit', writing.slice(3)),
    group('views', viewing.slice(0, 2)),
    group('brief', viewing.slice(2)),
    group('scans', optimizing.slice(0, 3)),
    group('handoff', optimizing.slice(3)),
    group('replicas', scaling.slice(0, 3), true),
    group('replicas', scaling.slice(3, 5)),
    group('bindings', scaling.slice(5)),
    group('verdict', project),
  ])
  if (units.length !== base.length + studies.length) throw Error('Check SQL lesson placement')
  return units.map((unit) => {
    const { lesson } = unit
    const c = coaching[lesson.id]
    if (!c) throw Error(`Missing SQL coaching for ${lesson.id}`)
    return {
      ...unit,
      lesson: {
        ...lesson,
        practice: c.practice,
        independent: {
          title: project.some((l) => l.id === lesson.id) ? 'Your case database' : unit.concept.title,
          prompt: c.project,
        },
      },
    }
  })
}
