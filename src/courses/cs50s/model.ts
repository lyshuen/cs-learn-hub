import { labIndex, type Trial } from '../../curriculum/lab'
import studies from './studies'

export { studies }
export type Study = (typeof studies)[number]
export const weeks = studies.filter((s, i) => s.area !== studies[i - 1]?.area)
type Card = Trial & { s: Study; code: string; groups: string[][]; labels: string[]; i: number }
function cards(s: Study) {
  const output = [s.result, s.wrong],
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
      hint: s.question + ' Trace the selected actor, starting event and changes in order.',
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
      'What happens in this scene?',
      s.scenario,
      ['Stage result'],
      [output],
      'Expect ' + s.result + '.',
    ),
    make(
      1,
      'Direct · ' + s.instrument,
      s.goal + '.',
      s.scenario,
      ['Choose an edit'],
      [fill],
      s.key + '.',
    ),
    make(
      2,
      'Check · ' + s.practice,
      s.goal + '. Which change works and why?',
      s.scenario,
      ['Edit', 'Reason'],
      [fill, rules],
      s.key + '.',
    ),
    ...s.reviews.map((q, i) =>
      make(
        3 + i,
        ['Predict', 'Trace', 'Debug', 'Remix'][i] + ' · ' + s.title,
        q,
        s.scenario,
        ['Your decision'],
        [s.answers[i].map((v) => ['Prediction', 'Trace', 'Diagnosis', 'Remix'][i] + ' · ' + v)],
        s.answers[i][0] + '.',
      ),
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
