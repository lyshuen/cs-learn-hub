import { labUnit } from '../../curriculum/lab'
import { labs, studies, weeks } from './model'
import type { CourseContent } from '../../curriculum/courseTypes'
const official = [
  'Securing Accounts',
  'Securing Data',
  'Securing Systems',
  'Securing Software',
  'Preserving Privacy',
  'Final Project',
]
export default {
  areas: weeks.map(([s], i) => ({
    id: s.area,
    title: s.lab,
    official: official[i],
    label: i === 5 ? 'Final project' : `Week ${i}`,
    url: s.notes_url,
  })),
  units: labs.map((l, i) => {
    const u = labUnit('cs50cyber', 'sandbox', l)
    const s = studies[i]
    u.lesson.minutes = s.project ? 15 : 8
    u.lesson.independent = {
      title: s.project ? `${s.stage} · ${s.project}` : 'Independent experiment',
      prompt: `${s.apply}.`,
    }
    u.keywords += ` ${s.project} ${s.official_topics} ${s.principle}`
    return u
  }),
} satisfies CourseContent
