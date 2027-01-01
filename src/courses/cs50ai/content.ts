import { labUnit } from '../../curriculum/lab'
import { labs, studies, weeks } from './catalog'
import type { CourseContent } from '../../curriculum/courseTypes'
const official = [
  'Search',
  'Knowledge',
  'Uncertainty',
  'Optimization',
  'Learning',
  'Neural Networks',
  'Language',
]
export default {
  areas: weeks.map(([s], i) => ({
    id: s.area,
    title: s.lab,
    official: official[i],
    label: `Week ${i}`,
    url: `https://cs50.harvard.edu/ai/notes/${i}/`,
  })),
  units: labs.map((l, i) => {
    const u = labUnit('cs50ai', 'sandbox', l)
    const s = studies[i]
    u.lesson.independent = {
      title: s.project
        ? `${s.stage} · ${s.project}`
        : s.assessment === 'Local'
          ? 'Local Python lab'
          : 'Independent experiment',
      prompt: `${s.apply}.`,
    }
    u.keywords += ` ${s.project} ${s.official_project} ${s.principle}`
    return u
  }),
} satisfies CourseContent
