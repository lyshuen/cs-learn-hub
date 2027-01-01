import type { CourseContent } from '../../curriculum/courseTypes'
import { labUnit } from '../../curriculum/lab'
import { labs, weeks } from './model'

const official = [
  'Sprites',
  'Functions',
  'Events',
  'Values',
  'Conditions',
  'Loops',
  'Variables',
  'Abstraction',
  'Building from Scratch',
  'Final Project',
]
export default {
  areas: weeks.map((s, i) => ({
    id: s.area,
    title: s.lab,
    official: official[i],
    label: i === 9 ? 'Final project' : 'Week ' + s.week,
    url: s.week_url,
  })),
  units: labs.map((l) => {
    const u = labUnit('cs50s', 'studio', l)
    u.lesson.deeper = l.guide + ' · ' + l.check
    u.lesson.minutes = l.stage === 'Workshop' ? 25 : l.stage === 'Concept' ? 9 : 18
    u.lesson.independent = {
      title: l.stage === 'Workshop' ? l.stage + ' · ' + l.practice : 'Creative Coding Studio',
      prompt: l.apply + ' · ' + l.check,
    }
    u.keywords += ' ' + [l.concepts, l.source_items, l.instrument, l.practice, l.principle].join(' ')
    return u
  }),
} satisfies CourseContent
