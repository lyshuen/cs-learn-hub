import { labIndex, type Trial } from '../../curriculum/lab'
import studies from './studies'

export { studies }
export type Study = (typeof studies)[number]
export const weeks = studies.filter((s, i) => s.area !== studies[i - 1]?.area)
type Card = Trial & { s: Study; code: string; groups: string[][]; labels: string[]; i: number }
function cards(s: Study) {
  const output = [s.wrong, s.result],
    fill = [s.key, s.bad],
    rules = [s.principle, s.myth]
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
      hint: s.question + ' Trace the input and the last assignment before return.',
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
  const broken = snippet(s, s.bad)
  const alt = snippet(s, s.key, s.alt)
  const different = s.altResult === s.wrong ? s.result : s.wrong
  const decisions = [
    s.pred,
    [s.check, s.reviews[2].replace('Diagnose and repair this failure. ', '')],
    rules,
    s.transfer,
  ]
  return [
    make(
      0,
      'Predict · ' + s.title,
      'What does the Lua model return before the repair?',
      broken,
      ['Result'],
      [output],
      'The original returns ' + s.wrong + '.',
    ),
    make(
      1,
      'Repair · ' + s.instrument,
      'Fill ___ so this model returns ' + s.result + '.',
      snippet(s, '___'),
      ['Replacement'],
      [fill],
      'Use ' + s.key + '.',
    ),
    make(
      2,
      'Challenge · ' + s.title,
      'Trace the repaired code at a different input. Choose its result and the rule that explains the repair.',
      alt,
      ['New result', 'Design rule'],
      [[s.altResult, different], rules],
      'At x = ' + s.alt + ' the result is ' + s.altResult + '.',
    ),
    ...s.reviews.map((q, i) =>
      make(
        3 + i,
        ['Predict', 'Trace', 'Debug', 'Remix'][i] + ' · ' + s.title,
        i === 1 ? 'Which observation supports the design goal?' : q,
        i === 1 ? s.apply : i === 2 ? broken : s.guide,
        ['Your decision'],
        [decisions[i].map((v) => ['Prediction', 'Evidence', 'Diagnosis', 'Remix'][i] + ' · ' + v)],
        decisions[i][0],
      ),
    ),
  ]
}
export function snippet(s: Study, key = s.key, x = s.x) {
  return 'local x = ' + x + '\n' + s.expr.replace('___', key)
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
