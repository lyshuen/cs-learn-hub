import { milestones } from './plan'
import { markup } from './markup'
import { requests } from './requests'
import type { CourseUnit } from '../../../curriculum/courseTypes'
import { labIndex, labUnit } from '../../../curriculum/lab'
import { extendPath } from '../../../curriculum/expand'
import type { Drill } from './model'
import { history } from './history'
import { python } from './python'
import { database } from './database'
import { script } from './script'
import { interfaceLab } from './interfaceLab'
import { quality } from './quality'
import { operations } from './operations'
import { capstone } from './capstone'
const sets = {
  markup,
  history,
  python,
  requests,
  database,
  script,
  interfaceLab,
  quality,
  operations,
  capstone,
}
export const labs = Object.values(sets).flat()
export const sources = new Map(
  Object.entries(sets).flatMap(([k, a]) => a.map((t) => [t.id, `studio/${k}`] as const)),
)
export const drills = labIndex<Drill>(labs)
export function expand(base: CourseUnit[]) {
  function group(key: string, items: typeof labs, before = false) {
    const id = `cs50w-${key}`
    const u = base.find((t) => t.lesson.id === id)
    if (!u) throw Error(id)
    return {
      ...(before ? { before: id } : { after: id }),
      units: items.map((l, i) => {
        const unit = labUnit('cs50w', 'practice', {
          ...l,
          area: u.concept.area,
          requires: i ? [items[i - 1].id] : before ? u.concept.requires : [id],
        })
        const builds: Record<string, string> = {
          tokens:
            'Build a timetable finder with three views, named filters, an alternative submit button and a return path. Test Enter and West Bay at 320 and 1440 pixels.',
          review:
            'In two disposable working copies, integrate a time change and an access label, omit a private note and revert only the time.',
          wrapper:
            'Move parsing into a module. Decorate a dispatch function without losing its return value and verify the input list is unchanged.',
          replay:
            'Create a two-visitor shortlist. Preserve invalid input, redirect after success and test duplicate submissions and refresh.',
          owner:
            'Migrate a tool register without losing rows. Compare a new database, an upgraded one and requests from two roles.',
          latest:
            'Build a stock correction panel. Reverse the order of two replies, retry a failed save and prove a double click cannot record two edits.',
          derive:
            'Build a delay board. Restore a filter with Back, deduplicate two pages and reach the final row by keyboard.',
          container:
            'Make a cancellation disappear after reload. Separate server and display checks, then demonstrate both fail and pass on the appropriate versions.',
          defence:
            'Defend a festival design under worker loss and lag. Test a private request and explain what requires live measurements.',
        }
        const prompt = builds[l.id.slice(6)] ?? milestones[capstone.indexOf(l)]
        if (prompt)
          unit.lesson.independent = {
            title: capstone.includes(l) ? 'Your application' : 'Weekly build',
            prompt,
          }
        return {
          ...unit,
          icon: u.icon,
          keywords: [l.title, l.principle, ...l.trials.map((t) => t.prompt)].join(' '),
        }
      }),
    }
  }
  return extendPath(base, [
    group('menu', markup.slice(0, 5)),
    group('mobile', markup.slice(5)),
    group('stage', history.slice(0, 1)),
    group('branches', history.slice(1)),
    group('fare', python.slice(0, 3)),
    group('sailings', python.slice(3)),
    group('routes', requests.slice(0, 2), true),
    group('routes', requests.slice(2, 3)),
    group('templates', requests.slice(3)),
    group('models', database.slice(0, 5)),
    group('migrate', database.slice(5)),
    group('prices', script.slice(0, 3)),
    group('clicks', script.slice(3)),
    group('layout', interfaceLab.slice(0, 5)),
    group('state', interfaceLab.slice(5)),
    group('tests', quality.slice(0, 4)),
    group('pipeline', quality.slice(4)),
    group('scale', operations.slice(0, 5)),
    group('access', operations.slice(5)),
    group('launch', capstone),
  ])
}
