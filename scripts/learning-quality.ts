import { drills as ai } from '../src/courses/cs50ai/catalog'
import { drills as cyber } from '../src/courses/cs50cyber/model'
import { drills as r } from '../src/courses/cs50r/model'
import { drills as scratch } from '../src/courses/cs50s/model'
import { drills as web } from '../src/courses/cs50w/studio'
import { drills as games } from '../src/courses/cs502d/model'
import { paths } from '../src/curriculum'
import { example } from '../src/engine/author'

function row(...values: (string | number)[]) {
  console.log(values.map((v) => (typeof v === 'number' ? v : `"${v.replaceAll('"', '""')}"`)).join(','))
}
row(
  'course',
  'position',
  'lesson',
  'title',
  'requires',
  'minutes',
  'steps',
  'reviews',
  'challenge_tool',
  'choice_tasks',
  'choice_challenge',
  'prompt_reuses',
  'challenge_prompt_frequency',
  'challenge_hint_frequency',
  'reviews_with_opening_hint',
  'distinct_hints',
  'distinct_guides',
  'guide_equals_explanation',
  'worked_repeats_answer',
  'recap_from_feedback',
  'final_review_answer_in_recap',
  'lesson_url',
)
for (const [course, p] of Object.entries(paths)) {
  const all = p.lessons.flatMap((l) => [...l.steps, ...l.reviews])
  const challenges = all.filter((t) => t.role === 'challenge')
  function choices(t: (typeof all)[number]) {
    const a = t.activity
    if (a.kind !== 'plugin' || !a.exercise) return false
    const id = a.exercise
    return !!(
      web.get(id)?.options ||
      ai.get(id)?.options ||
      cyber.has(id) ||
      r.has(id) ||
      scratch.has(id) ||
      games.has(id)
    )
  }
  for (const [i, l] of p.lessons.entries()) {
    const tasks = [...l.steps, ...l.reviews]
    const challenge = l.steps.find((t) => t.role === 'challenge')
    const last = l.reviews.at(-1)
    if (!challenge || !last) throw Error(l.id)
    const a = challenge.activity
    const answer = example(last).trim()
    row(
      course,
      i + 1,
      l.id,
      p.knownConcepts[i].title,
      p.knownConcepts[i].requires.join(' '),
      l.minutes,
      l.steps.length,
      l.reviews.length,
      a.kind === 'plugin' ? a.tool : a.kind,
      tasks.filter(choices).length,
      Number(choices(challenge)),
      tasks.filter((t) => all.some((u) => u !== t && u.prompt === t.prompt)).length,
      challenges.filter((t) => t.prompt === challenge.prompt).length,
      challenges.filter((t) => t.hints[0] === challenge.hints[0]).length,
      l.reviews.filter((t) => t.hints[0] === l.steps[0].hints[0]).length,
      ...[0, 1].map((j) => new Set(tasks.map((t) => t.hints[j])).size),
      tasks.filter((t) => t.hints[1] === t.explanation).length,
      tasks.filter((t) => {
        const s = example(t)
        return s.length > 0 && t.hints[2].startsWith(`${s} ${s}`)
      }).length,
      Number(l.deeper === `${challenge.explanation} ${last.explanation}`),
      Number(
        answer.length >= 4 && last.explanation.startsWith(answer) && l.deeper.includes(last.explanation),
      ),
      `https://cslearnhub.vercel.app/#/learn/${l.id}`,
    )
  }
}
