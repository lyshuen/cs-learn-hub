import { labIndex, type Trial } from '../../curriculum/lab'
import studies from './studies'
export { studies }
export type Study = (typeof studies)[number]
export const weeks = studies.filter((s, i) => s.area !== studies[i - 1]?.area)
export function script(s: Study, key = s.key) {
  return s.setup + '\n' + s.expr.replace('___', () => key)
}
type Card = Trial & { s: Study; code: string; groups: string[][]; labels: string[]; i: number }
function cards(s: Study) {
  const normal = script(s),
    changed = script(s, s.bad),
    gap = script(s, '___')
  const output = [s.result, s.wrong],
    fill = [s.key, s.bad],
    rules = [s.principle, s.myth]
  const [transfer, yes, no] = s.transfer
  function make(
    i: number,
    title: string,
    prompt: string,
    code: string,
    labels: string[],
    pairs: string[][],
    detail: string,
  ): Card {
    const groups = pairs.map((p, j) =>
      [...p].sort((a, b) => hash(a + i + j + s.id) - hash(b + i + j + s.id)),
    )
    const example = JSON.stringify(pairs.map((p) => p[0]))
    function read(v: string): string[] {
      try {
        const a = JSON.parse(v)
        if (
          Array.isArray(a) &&
          a.length === groups.length &&
          a.every((x, k) => x === '' || groups[k].includes(x))
        )
          return a
      } catch {}
      return []
    }
    const why = detail + ' ' + s.principle
    return {
      s,
      code,
      groups,
      labels,
      i,
      title,
      prompt,
      why,
      hint: s.question + ' Inspect the inputs and trace the final expression.',
      guide: s.guide + '. ' + s.principle,
      exercise: {
        starter: '',
        valid: (v) => v === '' || read(v).length > 0,
        example,
        describe: (v) => read(v).filter(Boolean).join(' · ') || 'No selection',
        check(v) {
          const a = read(v)
          for (const [j, p] of pairs.entries()) {
            if (!a[j]) return { ok: false, message: 'Choose an answer for “' + labels[j] + '”.' }
            if (a[j] !== p[0])
              return { ok: false, message: 'Revisit “' + labels[j] + '”. ' + s.principle }
          }
          return { ok: true, message: why }
        },
      },
    }
  }
  return [
    make(
      0,
      'Predict · ' + s.title,
      'Read the studio example. What does it produce?',
      normal,
      ['Predicted result'],
      [output],
      'The example produces “' + s.result + '”.',
    ),
    make(
      1,
      'Complete · ' + s.instrument,
      'Fill ___ to produce “' + s.result + '”.',
      gap,
      ['Missing R code'],
      [fill],
      'Insert ' + s.key + ' in the marked position.',
    ),
    make(
      2,
      'Investigate · ' + (s.project || s.title),
      'This version gives “' +
        s.wrong +
        '”. Which code belongs in place of ' +
        s.bad +
        ' to get “' +
        s.result +
        '”, and why?',
      changed,
      ['Replacement', 'Evidence'],
      [fill, rules],
      'The repair uses ' + s.key + '.',
    ),
    make(
      3,
      'Boundary · ' + s.reviews[0],
      s.boundary,
      normal,
      ['Boundary result'],
      [s.options.map((v) => s.reviews[0] + ' → ' + v)],
      s.boundary + ' ' + s.options[0] + '.',
    ),
    make(
      4,
      'Trace · ' + s.reviews[1],
      'Trace the alternate run. Which observation belongs in the log?',
      changed,
      ['Observed result'],
      [[s.wrong, s.result]],
      'With ' + s.bad + ' the observation is “' + s.wrong + '”.',
    ),
    make(
      5,
      'Repair · ' + s.reviews[2],
      'Which advice would make this analysis unreliable?',
      normal,
      ['Advice to reject'],
      [[s.myth, s.principle]],
      'Reject this claim — ' + s.myth,
    ),
    make(
      6,
      'Transfer · ' + s.reviews[3],
      transfer,
      '',
      ['Next decision'],
      [[yes, no].map((v) => s.reviews[3] + ' → ' + v)],
      'Use this choice — ' + yes + '.',
    ),
  ]
}
function hash(str: string) {
  return Array.from(str).reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261)
}
export const labs = studies.map((s) => ({
  ...s,
  requires: s.requires.split(' ').filter(Boolean),
  pitfall: s.myth,
  trials: cards(s),
}))
export const drills = labIndex<Card>(labs)
