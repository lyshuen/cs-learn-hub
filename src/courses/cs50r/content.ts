import { labUnit } from '../../curriculum/lab'
import type { CourseContent } from '../../curriculum/courseTypes'
import { labs, weeks } from './model'
const official = [
  'Representing Data',
  'Transforming Data',
  'Applying Functions',
  'Tidying Data',
  'Visualizing Data',
  'Testing Programs',
  'Packaging Programs',
  'Final Project',
]
export default {
  areas: weeks.map((s, i) => ({
    id: s.area,
    title: s.lab,
    official: official[i],
    label: i === 7 ? 'Final project' : 'Week ' + s.week,
    url: s.weekly_url,
  })),
  units: labs.map((l) => {
    const u = labUnit('cs50r', 'studio', l)
    u.lesson.deeper =
      l.guide +
      '. Compare the two runs. The first gives “' +
      l.result +
      '” and the alternate gives “' +
      l.wrong +
      '”.'
    u.lesson.minutes = l.project ? 20 : 9
    u.lesson.independent = {
      title: l.project ? l.stage + ' · ' + l.project : 'Data Science Studio',
      prompt: l.apply + '.',
    }
    u.keywords +=
      ' ' + [l.official_topics, l.problem_names, l.instrument, l.project, l.principle].join(' ')
    return u
  }),
} satisfies CourseContent
