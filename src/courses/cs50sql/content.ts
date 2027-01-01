import { expand } from './practice'
import type { CourseContent } from '../../curriculum/courseTypes'
import { follows } from './catalog'
import { topic } from '../../curriculum/opening'
import { task } from '../../curriculum/task'
import type { Task } from '../../engine/types'
import { findingFor } from './findings'
import { stamps } from './icons'
import { chapters, files } from './catalog'
import type { Lead } from './model'

const areas = chapters.map(({ topic, title }, week) => ({
  id: `sql-${topic.toLowerCase()}`,
  title: title,
  label: topic === 'Project' ? 'Final project' : `Week ${week} · ${topic}`,
  official: topic,
  url: `https://cs50.harvard.edu/sql/${topic === 'Project' ? 'project/' : `weeks/${week}/`}`,
}))

export const originalCases = files.map(({ chapter, lesson, id }, index) => {
  const make = (lead: Lead, role: Task['role']) => {
    const exercise = `${lesson.id}-${lead.id}`
    const finding = findingFor(exercise)
    return task({
      id: lead.id,
      title: lead.title,
      prompt: lead.prompt,
      role,
      activity: { kind: 'plugin', course: 'cs50sql', tool: 'desk', exercise },
      action: 'Check evidence',
      hint: lead.hint,
      guide: lead.guide,
      worked: finding
        ? `${lead.answer} Choose “${finding.choices[finding.answer][0]}” ${finding.choices[finding.answer][1]}`
        : lead.answer,
      explain: lead.why,
      insight:
        role === 'challenge'
          ? lesson.clue
            ? 'Clue recorded'
            : 'Practice complete'
          : role === 'review'
            ? 'Evidence confirmed'
            : 'Lead confirmed',
    })
  }
  const { steps, reviews, takeaway, bridge, deeper, question, keywords } = lesson
  return {
    icon: stamps[lesson.id],
    concept: topic(
      areas[chapters.indexOf(chapter)].id,
      id,
      lesson.title,
      lesson.requires ?? follows[lesson.id] ?? [],
      lesson.outcome,
      lesson.misconception,
      steps[0].title,
      steps[2].title,
      reviews.map((r) => r.title).join(', '),
    ),
    question,
    keywords: `${chapter.topic} ${keywords} SQLite detective`,
    lesson: {
      id,
      version: 1,
      minutes: index === 0 ? 5 : 9,
      steps: [make(steps[0], 'explore'), make(steps[1], 'guide'), make(steps[2], 'challenge')],
      reviews: reviews.map((r) => make(r, 'review')),
      afterFeedback: { id: reviews[0].id, reason: lesson.follow },
      takeaway,
      bridge,
      deeper,
    },
  }
})
export default { areas, units: expand(originalCases) } satisfies CourseContent
