import type { PluginExercise } from '../../engine/plugin'
import { worker } from '../../engine/sql/client'
import type { Feedback } from '../../engine/types'
import { simulate } from './simulation'
import { gradePython } from './python'
import { webCheck } from '../../engine/web/grade'
export { pageFor, requestJS, judgeJS } from '../../engine/web/grade'
import { codeLimit, type Ticket } from './model'
export function exercise(t: Ticket, note: string): PluginExercise {
  const { lab, why, hint } = t
  const base = {
    starter: t.starter,
    example: t.answer,
    instructions: note,
    valid: (code: string) => code.length <= codeLimit && !code.includes('\0'),
    describe: (code: string) => code.trim() || 'Empty editor',
  }
  switch (lab.kind) {
    case 'html':
    case 'css':
    case 'js':
    case 'dom':
      return { ...base, live: webCheck(lab, why, hint) }
    case 'sql':
      return {
        ...base,
        live: {
          worker,
          request: (sql) => ({ file: lab.file, lead: { ...t, rules: lab.rules }, sql, check: true }),
          feedback: (r) => r as Feedback,
        },
      }
    case 'python':
    case 'test':
      return { ...base, live: gradePython(lab, why) }
    default:
      return {
        ...base,
        check: (code) => {
          const result = simulate(lab, code)
          if (result.problem) return { ok: false, message: result.problem }
          const target = simulate(lab, t.answer)
          if (result.state === target.state) return { ok: true, message: why }
          const row = result.rows.find((r, i) => JSON.stringify(r) !== JSON.stringify(target.rows[i]))
          const message =
            lab.kind === 'scale'
              ? 'Check your reserve, freshness and cost against the brief.'
              : lab.kind === 'git'
                ? row
                  ? `Check the working, staged and committed copies of ${row[0]}.`
                  : 'Check the current branch, the other branches and the number of commits.'
                : lab.kind === 'route'
                  ? `Follow the first matching pattern for ${row?.[0]}.`
                  : lab.kind === 'template'
                    ? `Check the output for ${row?.[0]}.`
                    : `Review the dependencies and branch rule for ${row?.[0]}.`
          return { ok: false, message }
        },
      }
  }
}
