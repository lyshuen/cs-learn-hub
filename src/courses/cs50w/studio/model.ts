import type { Trial } from '../../../curriculum/lab'
import { exercise } from '../grade'
import type { Ticket } from '../model'
import { programs } from './programs'
type Issue = [prompt: string, solution: string, alternative?: string]
export type Drill = Trial & { options?: string[]; ticket?: Ticket; note: string; slug: string }
function optionsHint(prompt: string, note: string) {
  return `Look for the constraint in “${prompt}” ${note.split('. ')[0]}`
}
const labels = [
  'Predict',
  'Repair',
  'Independent task',
  'Boundary',
  'Read the evidence',
  'Debug',
  'Transfer',
]
export function lesson(slug: string, title: string, principle: string, items: Issue[]) {
  if (items.length !== 7) throw Error(slug)
  const trials = items.map(([prompt, answer, wrong], i): Drill => {
    const ticket = i === 2 ? programs[slug] : undefined
    const base = {
      title: `${labels[i]} · ${title}`,
      slug,
      note: principle,
      hint: optionsHint(prompt, principle),
    }
    if (ticket)
      return {
        ...base,
        ticket,
        prompt: ticket.prompt,
        why: ticket.why,
        guide: ticket.guide,
        exercise: exercise(ticket, principle),
      }
    const options = wrong ? [answer, wrong] : undefined
    if (options && [...(slug + prompt)].reduce((n, c) => n + c.charCodeAt(0), 0) % 2) options.reverse()
    const why = `${answer} — ${principle}`
    const normalize = (s: string) => s.trim().replace(/\s+/g, ' ')
    return {
      ...base,
      prompt,
      options,
      why,
      guide: `Check your answer against this rule. ${principle}`,
      exercise: {
        starter: '',
        example: answer,
        valid: (s) => s.length <= 400 && !s.includes('\0') && (!options || !s || options.includes(s)),
        check: (s) => ({
          ok: normalize(s) === normalize(answer),
          message:
            normalize(s) === normalize(answer)
              ? why
              : s
                ? `Try again. ${principle}`
                : 'Enter your decision first.',
        }),
      },
    }
  })
  return {
    id: `cs50w-${slug}`,
    title,
    principle,
    question: items[0][0],
    pitfall: items[0][2] ?? principle,
    trials,
  }
}
