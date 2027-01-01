import type { Lab, Trial } from '../../../curriculum/lab'
import { worker } from '../../../engine/sql/client'
import type { Feedback } from '../../../engine/types'
import { coaching } from '../coaching'
import { decode, encode } from '../findings'
import { type FileData, type Finding, type Lead, lead, limit, type Rules } from '../model'

export { table } from '../model'
export type Sheet = {
  note: string
  file?: FileData
  diagram?: string[]
  csv?: string
  trace?: string[]
  dialect?: [string, string][]
  roles?: boolean
  client?: boolean
}
type Decision = { prompt: string; right: string; wrong: string; why: string; other?: string }
export const p = (
  prompt: string,
  right: string,
  wrong: string,
  why: string,
  other?: string,
): Decision => ({ prompt, right, wrong, why, other })
export const q = (
  prompt: string,
  answer: string,
  why: string,
  rules: Rules = {},
  starter = '',
  reason?: Decision,
) => ({ prompt, answer, why, rules, starter, reason })
type Step = Decision | ReturnType<typeof q>
type Seven = [Step, Step, Step, Step, Step, Step, Step]
export type Drill = Trial & {
  sheet: Sheet
  option?: (n: number) => string
  lead?: Lead
  finding?: Finding
}
export type Study = Omit<Lab, 'trials' | 'area'> & { trials: Drill[] }
const labels = [
  'Predict',
  'Follow the evidence',
  'Independent case',
  'At the boundary',
  'A different view',
  'Find the mistake',
  'New evidence',
]
function finding(d: Decision, seed: number): Finding {
  const choices: [string, string][] = [[d.wrong, d.why]]
  if (d.other) choices.push([d.other, d.why])
  const answer = seed % (choices.length + 1)
  choices.splice(answer, 0, [d.right, d.why])
  return { question: d.prompt, answer, choices }
}
export function study(
  id: string,
  title: string,
  question: string,
  requires: string,
  sheet: Sheet,
  principle: string,
  steps: Seven,
): Study {
  const c = coaching[`cs50sql-${id}`]
  if (!c?.steps) throw Error(`Missing SQL trial guidance for ${id}`)
  const stepsHelp = c.steps
  const seed = [...id].reduce((n, s) => n + s.charCodeAt(0), 0)
  return {
    id: `cs50sql-${id}`,
    title,
    question,
    requires: requires.split(' ').map((r) => `cs50sql-${r}`),
    principle,
    pitfall: 'wrong' in steps[0] ? steps[0].wrong : steps[0].why,
    trials: steps.map((step, i): Drill => {
      const titleHere = `${labels[i]} · ${title}`
      const [hint, guide] = i === 2 ? [c.hint, c.guide] : stepsHelp[i < 2 ? i : i - 1]
      const base = {
        sheet,
        title: titleHere,
        prompt: step.prompt,
        why: step.why,
        hint,
        guide,
      }
      if ('right' in step) {
        const f = finding(step, seed + i)
        const value = (n: number) => JSON.stringify([i, n])
        const index = (s: string) => f.choices.findIndex((_, n) => value(n) === s)
        return {
          ...base,
          option: value,
          finding: f,
          exercise: {
            starter: '',
            valid: (s) => s === '' || index(s) >= 0,
            example: value(f.answer),
            describe: (s) => f.choices[index(s)]?.[0] ?? 'No decision yet',
            check: (s) => ({
              ok: s === value(f.answer),
              message: !s
                ? 'Choose an answer using the case file.'
                : s === value(f.answer)
                  ? step.why
                  : `Reconsider your prediction. ${hint}`,
            }),
          },
        }
      }
      const file = sheet.file
      if (!file) throw Error(`Missing records ${id}`)
      const findingForSQL = step.reason ? finding(step.reason, seed + i) : undefined
      const task = lead(
        'practice',
        titleHere,
        step.prompt,
        step.starter,
        step.answer,
        hint,
        guide,
        step.why,
        step.rules,
      )
      const describe = (answer: string) => {
        const draft = decode(findingForSQL, answer)
        return [draft?.sql || 'Empty SQL editor', findingForSQL?.choices[draft?.choice ?? -1]?.[0]]
          .filter(Boolean)
          .join('\n')
      }
      return {
        ...base,
        lead: task,
        finding: findingForSQL,
        exercise: {
          starter: encode(findingForSQL, step.starter),
          example: encode(findingForSQL, step.answer, findingForSQL?.answer),
          valid: (s) => {
            const d = decode(findingForSQL, s)
            return !!d && d.sql.length <= limit
          },
          describe,
          live: {
            worker,
            request: (s) => {
              const d = decode(findingForSQL, s)
              if (!d) throw Error('Missing draft')
              return { file, lead: task, check: true, ...d, finding: findingForSQL }
            },
            feedback: (result) => result as Feedback,
          },
        },
      }
    }),
  }
}
