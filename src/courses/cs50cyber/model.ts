import { labIndex, type Trial } from '../../curriculum/lab'
import { studies, type Study } from './catalog'
export { studies, weeks } from './catalog'
type Card = Trial & { study: Study; groups: string[][] }
const roles = [
  'Predict',
  'Trace',
  'Decide',
  'Boundary',
  'Read the record',
  'Check the claim',
  'Transfer',
]
function card(study: Study, line: string, i: number): Card {
  const [query, choices] = line.split('?')
  const groups = choices.split('~').map((pair, j) => {
    const options = pair.split('/')
    const seed = Array.from(query + study.id).reduce(
      (a, c) => a + c.charCodeAt(0),
      i + j * (1 + (query.length % 2)),
    )
    return seed % 2 ? options.reverse() : options
  })
  const fallback =
    study.id === 'cs50cyber-reopen' && i === 2
      ? ['Wait for full service', 'No accessible refund alternative for this shift']
      : null
  if (fallback) {
    groups[0].splice(1, 0, fallback[0])
    groups[1].unshift(fallback[1])
  }
  const answers = choices.split('~').map((pair) => pair.split('/')[0])
  const example = answers.join('|')
  function valid(s: string) {
    if (!s) return true
    const list = s.split('|')
    return list.length === groups.length && list.every((v, k) => !v || groups[k].includes(v))
  }
  const why = answers.join(' — ') + '. ' + study.principle
  return {
    study,
    groups,
    title: roles[i] + ' · ' + study.title,
    prompt:
      query +
      '?' +
      (fallback
        ? ' Choose a limited launch or explain which additional constraint would require a delay.'
        : ''),
    why,
    hint: 'Consider the bigger question. ' + study.question,
    guide: 'Use this principle. ' + study.principle,
    exercise: {
      starter: '',
      valid,
      example,
      describe: (s) =>
        s
          ? s
              .split('|')
              .map((x) => x || 'No selection')
              .join(' — ')
          : 'No decision yet',
      check(s) {
        if (fallback && s === fallback.join('|'))
          return {
            ok: true,
            message:
              'A delay is justified when required access cannot be preserved. Recheck the refund path before resuming.',
          }
        if (s === example) return { ok: true, message: why }
        const [choice, reason] = s.split('|')
        const message = !choice
          ? 'Choose a response first.'
          : groups.length === 2 && !reason
            ? 'Choose the evidence behind your decision.'
            : choice !== answers[0] && choice !== fallback?.[0]
              ? 'Reconsider the response. ' + study.principle
              : 'The response fits. Recheck the evidence. ' + study.principle
        return { ok: false, message }
      },
    },
  }
}
export const labs = studies.map((s) => {
  const trials = s.tasks.map((line, i) => card(s, line, i))
  return {
    ...s,
    requires: s.requires.split(' ').filter(Boolean),
    trials,
    pitfall: s.tasks[0].split('/')[1],
  }
})
export const drills = labIndex<Card>(labs)
