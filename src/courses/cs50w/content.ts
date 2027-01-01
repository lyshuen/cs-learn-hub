import type { CourseContent } from '../../curriculum/courseTypes'
import { follows } from './catalog'
import { topic } from '../../curriculum/opening'
import { task } from '../../curriculum/task'
import { commissions, desks, reference } from './catalog'
import { stamps } from './icons'

const areas = commissions.map(({ week, slug, brief }) => ({
  id: `web-${slug}`,
  title: brief.name,
  official: brief.topic,
  label: week === 9 ? 'Final project' : `Week ${week} · ${brief.topic}`,
  url: `https://cs50.harvard.edu/web/${week === 9 ? 'project/' : `weeks/${week}/`}`,
}))
import { expand } from './studio'
export const originalWeb = desks.map(({ id, week, lesson: l, brief }, index) => {
  const [explore, guide, challenge, ...reviews] = l.work.map((t, i) =>
    task({
      id: t.id,
      title: t.title,
      prompt: t.prompt,
      role: i === 0 ? 'explore' : i === 1 ? 'guide' : i === 2 ? 'challenge' : 'review',
      activity: { kind: 'plugin', course: 'cs50w', tool: 'portfolio', exercise: reference(l.id, t) },
      action: 'Check work',
      hint: t.hint,
      guide: t.guide,
      worked: t.answer,
      explain: t.why,
      insight:
        i === 2 ? `${brief.client} approved this change` : i < 2 ? 'Change verified' : 'Review complete',
    }),
  )
  return {
    icon: stamps[l.id],
    concept: topic(
      areas[week].id,
      id,
      l.title,
      l.requires ?? follows[l.id] ?? [],
      l.outcome,
      l.misconception,
      explore.title,
      challenge.title,
      reviews.map((r) => r.title).join(', '),
    ),
    question: l.question,
    keywords: [brief.topic, brief.client, l.keywords, 'website web studio'].join(' '),
    lesson: {
      id,
      version: 1,
      minutes: index ? 9 : 5,
      steps: [explore, guide, challenge],
      reviews,
      afterFeedback: { id: reviews[0].id, reason: l.follow },
      takeaway: l.takeaway,
      deeper: l.deeper,
      bridge: l.bridge,
    },
  }
})
export default { areas, units: expand(originalWeb) } satisfies CourseContent
