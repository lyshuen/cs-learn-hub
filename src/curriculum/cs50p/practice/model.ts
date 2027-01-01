import type { LiveCheck } from '../../../engine/plugin'
import { limits, type PythonDraft } from '../../../engine/python/draft'
import { pythonCheck } from '../../../engine/python/grade'
import type { PythonRequest, PythonResult } from '../../../engine/python/runtime'
import type { Lab, Trial } from '../../lab'
import { coaching } from '../coaching'
import { pyTask } from '../unit'
import { faultChoices, splitRepair } from './faults'

type Pair = [string, string]
export type Problem = {
  prompt: string
  example: string
  tests: string
  examples?: Pair[]
  preview?: string
  why: string
  broken?: string
  suite?: { good: string[]; faults: Pair[] }
}
export type Coding = Trial & {
  diagnosis?: ReturnType<typeof faultChoices>
  problem: Problem
  draft: (answer: string) => PythonDraft
}
export type Practice = Omit<Lab, 'trials' | 'requires' | 'area'> & {
  trials: (ReturnType<typeof pyTask> | Coding)[]
}

// Each trace runs against the recorded CPython table. The inverse problem
// asks for an input that would produce a new result.
export function trace(
  code: string,
  first: Pair,
  target: Pair,
  edge: Pair,
  other: [string, string, string],
  focus: string,
) {
  return { code, first, target, edge, other, focus }
}

export function program(
  prompt: string,
  example: string,
  checks: string | ReturnType<typeof cases>,
  fault: Pair,
  why: string,
): Problem {
  const broken = example.replace(fault[0], () => fault[1])
  if (broken === example) throw Error(`No repair for ${prompt}`)
  return { prompt, example, broken, why, ...(typeof checks === 'string' ? { tests: checks } : checks) }
}

// Check returned values, including false, zero and missing values. Do not
// prescribe the implementation or compare learner code with the example.
export function cases(...rows: Pair[]) {
  const tests = rows.map(
    ([call, want], i) => `
def test_case_${i + 1}():
    got = ${call}
    expected = ${want}
    assert got == expected and (type(expected) not in (bool, int) or type(got) is type(expected)), ${JSON.stringify(`${call} should give ${want}, received `)} + repr(got)
`,
  )
  const run = (n: number) => `from project import *\n${tests.slice(0, n).join('')}`
  return {
    tests: run(rows.length),
    examples: rows.slice(0, 2),
    preview: rows.length > 2 ? run(2) : undefined,
  }
}

export function small(
  prompt: string,
  signature: string,
  body: string,
  one: Pair,
  two: Pair,
  why: string,
): Problem {
  return {
    prompt: `Write ${signature}. ${prompt}`,
    example: `def ${signature}:\n    return ${body}`,
    ...cases(one, two),
    why,
  }
}

export function suiteCheck({ good, faults }: NonNullable<Problem['suite']>): LiveCheck {
  return {
    worker: () =>
      new Worker(new URL('../../../engine/python/worker.ts', import.meta.url), { type: 'module' }),
    request(tests): PythonRequest[] {
      return [...good, ...faults.map(([code]) => code)].map((code) => ({
        mode: 'tests',
        draft: { code, tests, input: '', notes: '' },
      }))
    },
    feedback(value) {
      const results = value as PythonResult[]
      if (
        !Array.isArray(results) ||
        results.length !== good.length + faults.length ||
        results.some(
          (r) =>
            !r || typeof r.ok !== 'boolean' || typeof r.output !== 'string' || r.problem !== undefined,
        )
      )
        throw Error('Incomplete test comparison')
      const rejected = results.slice(0, good.length).find((r) => !r.ok)
      if (rejected)
        return {
          ok: false,
          message: `A working version failed. Check the import, test names and expected values. ${rejected.output.trim().slice(-380)}`,
        }
      const missed = faults
        .filter((_, i) => {
          const r = results[i + good.length]
          return r.ok || !/^Failed test_/m.test(r.output)
        })
        .map(([, reason]) => reason)
      return missed.length
        ? { ok: false, message: `Your tests let this behaviour through. ${missed.join(' ')}` }
        : {
            ok: true,
            message: `Both working versions passed. Your tests exposed all ${faults.length} faults.`,
          }
    },
  }
}

// Keep the actual exception visible, with one debugging action before the worked solution.
function retryAdvice(last: string, fallback: string) {
  if (/^(IndentationError|TabError):/.test(last))
    return 'Check the indentation of the first line in the block and align its siblings.'
  if (last.startsWith('SyntaxError:'))
    return 'Inspect the marked line and the line before it. Pair the quotes and brackets and check whether a block needs a colon.'
  if (/^(NameError|UnboundLocalError):/.test(last))
    return 'Find where that name first gets a value. Check its spelling and whether that line runs on this path.'
  if (last.startsWith('TypeError:'))
    return 'Write down the type of each argument and the value returned by the last call. Check whether an operation received text or None unexpectedly.'
  if (last.startsWith('IndexError:'))
    return 'Trace the collection length just before the lookup. Try an empty collection and check the last valid index.'
  if (last.startsWith('KeyError:'))
    return 'Compare the requested key with the keys actually present. Decide what should happen when a record is missing.'
  if (last.startsWith('ValueError:'))
    return 'Trace the exact value entering the failing operation. Check its format and range before converting or unpacking.'
  return fallback
}

function coding(title: string, problem: Problem, hint: string, guide: string, repair?: string): Coding {
  const { example, tests, prompt, why, suite } = problem
  const check = suite ? suiteCheck(suite) : pythonCheck(tests, why, guide)
  const live: LiveCheck = suite
    ? check
    : {
        ...check,
        feedback(value) {
          const result = check.feedback(value)
          if (result.ok) return result
          const output = (value as PythonResult).output
            .trim()
            .split('\n')
            .filter((line) => !line.endsWith('tests passed') && !line.startsWith('Passed '))
          return {
            ok: false,
            message:
              `${output.slice(-2).join(' ').slice(-340)} ${retryAdvice(output.at(-1) ?? '', hint)}`.trim(),
          }
        },
      }
  const diagnosis = repair ? faultChoices(repair) : undefined
  const draft = (answer: string) => ({
    code: suite ? suite.good[0] : answer,
    tests: suite ? answer : tests,
    input: '',
    notes: '',
  })
  const limit = suite ? limits.tests : limits.code
  if (!diagnosis)
    return {
      title,
      prompt,
      why,
      hint,
      guide,
      problem,
      draft,
      exercise: { starter: '', valid: (answer) => answer.length <= limit, example, live },
    }
  const source = (answer: string) => splitRepair(answer)?.[1] ?? ''
  return {
    title,
    prompt: `Identify the fault in the original draft, then repair the code. ${prompt}`,
    why,
    hint,
    guide,
    problem,
    diagnosis,
    draft: (answer) => draft(source(answer)),
    exercise: {
      starter: JSON.stringify(['', problem.broken]),
      example: JSON.stringify([diagnosis.cause, example]),
      valid(answer) {
        const pair = splitRepair(answer)
        return !!pair && (!pair[0] || diagnosis.choices.includes(pair[0])) && pair[1].length <= limit
      },
      describe(answer) {
        const [cause, body] = splitRepair(answer) ?? ['', '']
        return [cause, body].filter(Boolean).join('\n')
      },
      live: {
        worker: live.worker,
        request: (answer) => live.request(source(answer)),
        feedback(value, answer) {
          const result = live.feedback(value, source(answer ?? ''))
          return splitRepair(answer ?? '')?.[0] === diagnosis.cause
            ? result
            : { ok: false, message: `Trace the original draft again. ${hint}` }
        },
      },
    },
  }
}

export function practice(
  id: string,
  title: string,
  question: string,
  principle: string,
  demo: ReturnType<typeof trace>,
  challenge: Problem,
  transfer: Problem,
): Practice {
  const { first, target, edge, other, focus, code } = demo
  const lesson = coaching[`p-${id}`]
  if (!lesson?.variation) throw Error(`Missing Python variation for ${id}`)
  const variation = lesson.variation
  const sample = transfer.examples?.[0]
  const repairHint = challenge.examples?.[0]
    ? `Run the original with ${challenge.examples[0][0]}. Compare the actual result with the contract before changing any code.`
    : `Compare the two proposed diagnoses with the original code. ${lesson.hint}`

  const read = (key: string, name: string, src: string, output: string, why: string) =>
    pyTask({
      id: key,
      title: name,
      role: key === 'try' ? 'explore' : 'review',
      prompt:
        key === 'review-2'
          ? variation.prompt
          : `Predict exactly what the program prints. ${key === 'try' ? question : focus}`,
      activity: { kind: 'pyLab', mode: 'predict', code: src, cases: [{ label: name, run: '', output }] },
      hint:
        key === 'review-2'
          ? variation.hint
          : key === 'try'
            ? focus
            : `Substitute ${edge[0]} for x. Which operation now behaves differently?`,
      guide: key === 'review-2' ? variation.guide : key === 'try' ? variation.traceGuide : focus,
      worked: `The output is ${output}.`,
      explain: why,
      insight: 'Trace complete',
    })
  const options = [first[0], target[0], edge[0]]
  if (first[1] === target[1]) options.reverse()
  if (options[0] === target[0] || (first[1] === target[1] && edge[1] === target[1]))
    throw Error(`Guide starts solved ${id}`)
  // Vary the location of the valid input. All equivalent results are accepted.
  if (id.length % 2) [options[1], options[2]] = [options[2], options[1]]
  const withInput = (value: string) => `x = ${value}\n${code}`
  const guide = pyTask({
    id: 'guide',
    title: `Work backwards · ${title}`,
    role: 'guide',
    prompt: `Change x to print ${target[1]}. ${focus}`,
    activity: {
      kind: 'pyLab',
      mode: 'build',
      code: withInput('{{0}}'),
      slots: [{ label: 'Starting value', options }],
      cases: [{ label: 'Target', run: '', output: target[1] }],
    },
    hint: question,
    guide: principle,
    worked: `Try x = ${target[0]}.`,
    explain: focus,
    insight: 'Input found',
  })
  return {
    id: `p-${id}`,
    title,
    question,
    principle,
    pitfall: focus,
    trials: [
      read('try', `Trace · ${title}`, withInput(first[0]), first[1], principle),
      guide,
      coding(title, challenge, lesson.hint, lesson.guide),
      read('review-1', `At the edge · ${title}`, withInput(edge[0]), edge[1], principle),
      read('review-2', `Another view · ${title}`, other[0], other[1], other[2]),
      coding(
        `Find the fault · ${title}`,
        challenge,
        repairHint,
        `Use the unedited version first. ${lesson.guide} Find the earliest point where the draft diverges from that plan.`,
        id,
      ),
      coding(
        `A new use · ${title}`,
        transfer,
        sample
          ? `Trace ${sample[0]} by hand. Identify the return type before writing the body.`
          : principle,
        sample
          ? `The first call should give ${sample[1]}. Try the same steps with the next input and check where the result changes.`
          : 'List one input on each side of the cutoff. For each, write the expected Boolean before choosing an assertion that would fail if the boundary moved.',
      ),
    ],
  }
}
