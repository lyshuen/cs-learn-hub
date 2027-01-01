import type { PluginExercise } from '../../engine/plugin'
import type { FileData } from '../../engine/sql/model'
import type { ButtonLab, PageLab } from '../../engine/web/model'
import type { Lab, Trial } from '../lab'
import { challengeGuides, clues } from './clues'

export type Work =
  | { kind: 'panel'; fields: { name: string; options: string[] }[] }
  | { kind: 'steps'; pieces: string[] }
  | { kind: 'python'; tests: string }
  | { kind: 'sql'; file: FileData }
  | { kind: 'web'; lab: PageLab | ButtonLab }
  | { kind: 'buffer'; word: string; index: number; letter: string }
export type Station = Trial & { work: Work }
export type Field = Omit<Lab, 'trials'> & { trials: Station[]; after: string }
export type Brief = [string, string, string, string, string, string, string, string?]
export function field(
  [area, after, name, title, question, principle, pitfall, deeper]: Brief,
  trials: Station[],
): Field {
  return {
    id: `cs50x-${name}`,
    area,
    after,
    title,
    question,
    principle,
    pitfall,
    deeper,
    requires: [after],
    trials: trials.map((t) => {
      if (t.hint) return t
      const hint = clues[`cs50x-${name}`]?.[t.title]
      if (!hint) throw Error(`Missing field clue for ${name}: ${t.title}`)
      return { ...t, hint }
    }),
  }
}
export function readable(value: string) {
  return value
    .split('\n')
    .map((s) => s || '…')
    .join(' → ')
}
export function editable(value: string) {
  return value.length <= 4000 && !value.includes('\0')
}

export function local(
  example: string,
  valid: PluginExercise['valid'],
  reason: string,
  issue: (value: string) => string,
): PluginExercise {
  return {
    starter: '',
    example,
    valid,
    describe: readable,
    check(value) {
      const error = issue(value)
      return error ? { ok: false, message: error } : { ok: true, message: reason }
    },
  }
}

type Coaching = { hint: string; guide: string }
export type Pair = [
  title: string,
  situation: string,
  first: string,
  second: string,
  why: string,
  coaching?: Coaching,
]
export function panel(brief: Brief, labels: [string, string], rows: (Pair | Station)[]): Field {
  // Typed fields use #. Other controls draw contrasts from the authored cases.
  const fields = labels.map((label, i) => ({
    name: label.replace(/^#/, ''),
    options: label.startsWith('#')
      ? []
      : [
          ...new Set(rows.filter((r): r is Pair => Array.isArray(r)).map((r) => r[i === 0 ? 2 : 3])),
        ].sort(),
  }))
  return field(
    brief,
    rows.map((row, index) => {
      if (!Array.isArray(row)) return row
      const [title, prompt, a, b, why, coaching] = row
      const target = [a, b]
      const valid = (answer: string) => {
        if (!answer) return true
        const pair = answer.split('\n')
        return (
          pair.length === 2 &&
          pair.every(
            (v, i) =>
              v.length <= 180 && (!v || !fields[i].options.length || fields[i].options.includes(v)),
          )
        )
      }
      return {
        title,
        prompt,
        why,
        work: { kind: 'panel', fields },
        hint: coaching?.hint,
        // Model one field during guided practice. Leave both decisions to the learner at transfer.
        guide:
          coaching?.guide ??
          (index === 1
            ? `For “${fields[0].name}”, start with ${a}. Now use this rule to check the second field. ${brief[5]}`
            : index === 2
              ? (challengeGuides[brief[2]] ?? brief[5])
              : brief[5]),
        exercise: local(target.join('\n'), valid, why, (value) => {
          const response = value.split('\n')
          for (const [i, v] of target.entries()) {
            if (!response[i]?.trim()) return `Complete the field “${fields[i].name}”.`
            const value = response[i].trim().replace(/^−/, '-')
            const number = /^-?\d+(\.\d+)?$/
            if (
              value !== v &&
              !(number.test(v) && number.test(value) && Number(value) === Number(v) && !/^0\d/.test(v))
            )
              return i === 0
                ? `Recheck “${fields[0].name}”. ${coaching?.hint ?? clues[`cs50x-${brief[2]}`][title]}`
                : `Keep “${fields[0].name}”. Recheck “${fields[1].name}”. ${brief[5]}`
          }
          return ''
        }),
      }
    }),
  )
}
export type Chain = [
  title: string,
  prompt: string,
  steps: string[],
  decoy: string,
  why: string,
  coaching?: Coaching,
]
export function arrange(brief: Brief, rows: (Chain | Station)[]): Field {
  return field(
    brief,
    rows.map((row) => {
      if (!Array.isArray(row)) return row
      const [title, prompt, steps, decoy, why, coaching] = row
      const pieces = [...steps, decoy].sort()
      if (new Set(pieces).size !== pieces.length) throw Error(`Repeated piece in ${title}`)
      return {
        title,
        prompt,
        why,
        hint: coaching?.hint,
        guide: coaching?.guide ?? `Start with “${steps[0]}”. ${brief[5]}`,
        work: { kind: 'steps', pieces },
        exercise: local(
          steps.join('\n'),
          (value) => {
            const picked = value ? value.split('\n') : []
            return new Set(picked).size === picked.length && picked.every((x) => pieces.includes(x))
          },
          why,
          (value) => {
            const picked = value ? value.split('\n') : []
            for (const [i, s] of steps.entries()) {
              if (!picked[i]) return `Build the sequence through step ${i + 1}.`
              if (picked[i] !== s)
                return i === 0
                  ? `Reconsider the starting action. ${brief[5]}`
                  : `Keep the sequence through “${steps[i - 1]}”. Check step ${i + 1}. ${brief[5]}`
            }
            return picked.length > steps.length ? 'One action remains after the result. Remove it.' : ''
          },
        ),
      }
    }),
  )
}
