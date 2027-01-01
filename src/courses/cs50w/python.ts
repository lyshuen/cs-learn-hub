import { ticket, type PythonLab, type TestLab } from './model'
import { pythonCheck } from '../../engine/python/grade'
export { runPython } from '../../engine/python/client'
import type { PythonResult } from '../../engine/python/runtime'

export function py(
  id: string,
  title: string,
  prompt: string,
  signature: string,
  start: string,
  solution: string,
  cases: PythonLab['cases'],
  hint: string,
  guide: string,
  why: string,
  preserveList = false,
) {
  const program = (body: string) => `def ${signature}:\n    ${body.replaceAll('\n', '\n    ')}`
  return ticket(id, title, prompt, program(start), program(solution), hint, guide, why, {
    kind: 'python',
    fn: signature.split('(')[0],
    cases,
    ...(preserveList ? { preserveList } : {}),
  })
}
export function checks(lab: PythonLab | TestLab) {
  if (lab.kind === 'python')
    return `from project import ${lab.fn}\n${lab.cases
      .map(([args, want], i) => {
        const call = lab.preserveList
          ? `rows = ${args}\n    got = ${lab.fn}(rows)\n    assert rows == ${args}, 'Keep the input unchanged'`
          : `got = ${lab.fn}(${args})`
        return `def test_case_${i}():\n    ${call}\n    assert type(got) is type(${want}) and got == ${want}, repr(got)`
      })
      .join('\n')}`
  return `from project import check
def test_good():
    assert check(${lab.good}) is None
${lab.bad
  .map(
    (fn, i) => `def test_mutation_${i}():
    try:
        check(${fn})
    except AssertionError:
        return
    assert False, "An incorrect function passed."`,
  )
  .join('\n')}`
}
export function gradePython(lab: PythonLab | TestLab, why: string) {
  const check = pythonCheck(
    checks(lab),
    why,
    'Check your Python syntax and function name. Run the code to inspect the output.',
  )
  return {
    ...check,
    feedback(value: unknown) {
      const result = check.feedback(value)
      if (result.ok) return result
      const output = (value as PythonResult).output
      const match = output.match(/^Failed test_(case|mutation)_(\d+)$/m)
      if (lab.kind === 'test') {
        if (/^Failed test_good$/m.test(output))
          return {
            ok: false,
            message: 'Your test rejected the correct function. Check the expected result first.',
          }
        if (match)
          return {
            ok: false,
            message: `Fault ${Number(match[2]) + 1} did not trigger an assertion. Try a different input.`,
          }
      } else if (match && lab.cases[Number(match[2])]) {
        const [args, expected] = lab.cases[Number(match[2])]
        return {
          ok: false,
          message: `Check ${lab.fn}(${args}). The expected result is ${expected}. Run samples to compare.`,
        }
      }
      return result
    },
  }
}
