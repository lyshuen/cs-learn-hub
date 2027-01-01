import type { Trial } from '../../curriculum/lab'
import { pythonCheck } from '../../engine/python/grade'
import { limits } from '../../engine/python/draft'
export type Study = {
  id: string
  lab: string
  area: string
  requires: string
  assessment: string
  question: string
  title: string
  principle: string
  tasks: string[]
  experiment: string
  reasoning: string
  apply: string
  stage: string
  project: string
  official_project: string
  project_url: string
  program: null | { prompt: string; example: string; starter: string; tests: string }
}
export type Experiment = Trial & { study: Study; options?: string[]; code?: boolean }
const labels = ['Predict', 'Reason', 'Apply', 'Boundary', 'Read the trace', 'Find the error', 'Transfer']
function build(study: Study, line: string, i: number): Experiment {
  const { principle, program } = study
  const title = `${labels[i]} · ${study.title}`
  if (line === '*') {
    if (!program) throw Error(study.id)
    const { starter, example, prompt, tests } = program
    return {
      study,
      title,
      code: true,
      prompt,
      why: principle,
      hint: 'Start with the first example call. Write down the expected type and the result before running it.',
      guide: principle,
      exercise: {
        starter,
        example,
        valid: (s) => s.length <= limits.code,
        live: pythonCheck(
          tests,
          `Passed the test cases. ${principle}`,
          `A test failed. Check the return type and boundary cases. ${principle}`,
        ),
      },
    }
  }
  const cut = line.lastIndexOf('? ')
  if (cut < 0) throw Error(line)
  const prompt = line.slice(0, cut + 1)
  const [answer, wrong] = line.slice(cut + 2).split('/')
  const options = wrong ? [answer, wrong] : undefined
  if (options && [...prompt].reduce((h, x) => h + x.charCodeAt(0), i) % 2) options.reverse()
  const numeric = Number.isFinite(Number(answer))
  const correct = (s: string) =>
    numeric
      ? s.trim() !== '' &&
        /^-?(?:\d+\.?\d*|\.\d+)$/.test(s.trim()) &&
        Math.abs(Number(s) - Number(answer)) < 1e-8
      : s.trim().toLowerCase() === answer.toLowerCase()
  const why = `${answer} — ${principle}`
  return {
    study,
    title,
    prompt,
    options,
    why,
    hint: `Think about this question first. ${study.question}`,
    guide: `Use this rule. ${principle}`,
    exercise: {
      starter: '',
      example: answer,
      valid: (s) => s.length <= 160 && (!options || !s || options.includes(s)),
      check: (s) => ({
        ok: correct(s),
        message: correct(s) ? why : s ? `Revisit the rule. ${principle}` : 'Make a prediction first.',
      }),
    },
  }
}
export function lab(s: Study) {
  const trials = s.tasks.map((line, i) => build(s, line, i))
  return {
    id: s.id,
    area: s.area,
    title: s.title,
    question: s.question,
    principle: s.principle,
    pitfall:
      trials[0].options?.find((o) => o !== trials[0].exercise.example) ??
      'The same answer works for every input',
    requires: s.requires.split(' ').filter(Boolean),
    trials,
  }
}
