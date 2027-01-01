import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { strFromU8, unzipSync } from 'fflate'
import { summaryLinks } from '../src/app/summaryAction'
import { actions, lessons, paths } from '../src/curriculum'
import { originalPython } from '../src/curriculum/cs50p'
import { codingTask, codingTasks, sources } from '../src/curriculum/cs50p/practice'
import { example } from '../src/engine/author'
import { checkPractice } from '../src/engine/practice'
import { validPythonDraft } from '../src/engine/python/draft'
import { projectFiles } from '../src/engine/python/project'
import { executePython, limitMemory, type PythonRequest } from '../src/engine/python/runtime'
import { emptyBook } from '../src/progress/book'
import { lessonState } from '../src/progress/navigation'

const { cs50p } = paths
const compiled = WebAssembly.compile(
  limitMemory(new Uint8Array(readFileSync('node_modules/@antonz/python-wasi/dist/python.wasm'))),
)
async function submit(id: string, answer: string) {
  const { exercise } = codingTask(id)
  const { live } = exercise
  assert.ok(live && exercise.valid(answer), id)
  const module = await compiled
  const request = live.request(answer) as PythonRequest | PythonRequest[]
  const run = (r: PythonRequest) => executePython(module, r)
  const result = Array.isArray(request) ? await Promise.all(request.map(run)) : await run(request)
  return live.feedback(result, answer)
}

test('CS50P retains its original sequence and inserts a live challenge into every new lesson', () => {
  const ids = cs50p.lessons.map((l) => l.id)
  assert.deepEqual(
    ids.filter((id) => !sources.has(id)),
    originalPython.map((u) => u.lesson.id),
  )
  assert.deepEqual(
    [...Array(11).keys()].map(
      (i) => cs50p.knownConcepts.filter((c) => c.area === (i === 10 ? 'p-project' : `p${i}`)).at(-1)?.id,
    ),
    [
      'p-packets',
      'p-room',
      'p-garden',
      'p-rain',
      'p-sky',
      'p-returns-desk',
      'p-ledger',
      'p-shelf',
      'p-calendar',
      'p-trail',
      'p-capstone-handoff',
    ],
  )
  assert.equal(sources.size, 59)
  assert.equal(codingTasks.size, 177)
  assert.equal(cs50p.lessons.flatMap((l) => l.steps).length, 262)
  assert.equal(cs50p.lessons.flatMap((l) => l.reviews).length, 320)
  for (const c of cs50p.knownConcepts) {
    assert.equal(!!c.added, sources.has(c.id))
    if (!c.added) continue
    const { steps, reviews } = cs50p.byId.get(c.id) ?? assert.fail(c.id)
    assert.deepEqual(
      [...steps, ...reviews].map((t) => t.activity.kind),
      ['pyLab', 'pyLab', 'plugin', 'pyLab', 'pyLab', 'plugin', 'plugin'],
    )
    assert.equal(codingTask(`${c.id}-apply`).exercise.starter, '')
    assert.equal(new Set([...steps, ...reviews].map(example)).size, 7, c.id)
  }
  const last = 'p-capstone-handoff'
  const copy = '#/cs50p/workshop/p-capstone-handoff/apply'
  assert.equal(summaryLinks('cs50p', last, true, copy).action?.href, '#/cs50p/workshop/project')
  assert.equal(summaryLinks('cs50p', last, true, copy).finalTool?.href, copy)
  assert.equal(summaryLinks('cs50p', 'p-project', false).finalTool?.href, '#/cs50p/workshop/project')
})

test('all live examples pass, broken drafts fail even with the correct diagnosis, and a fix needs the right explanation', async (t) => {
  let count = 0
  for (const [id, trial] of codingTasks) {
    const e = trial.exercise
    const accepted = await submit(id, e.example)
    assert.ok(accepted.ok, `${id} ${accepted.message}`)
    const draft = trial.draft(e.example)
    assert.ok(validPythonDraft(draft), id)
    assert.equal(e.valid('x'.repeat(20001)), false)
    if (trial.diagnosis) {
      const { cause, choices } = trial.diagnosis
      const broken = JSON.stringify([cause, trial.problem.broken])
      assert.equal((await submit(id, broken)).ok, false, id)
      const wrong = JSON.stringify([choices.find((c) => c !== cause), trial.problem.example])
      assert.equal(
        e.live?.feedback(
          trial.problem.suite
            ? [
                ...trial.problem.suite.good.map(() => ({ ok: true, output: '' })),
                ...trial.problem.suite.faults.map(() => ({ ok: false, output: 'Failed test_sample' })),
              ]
            : { ok: true, output: '' },
          wrong,
        ).ok,
        false,
        id,
      )
      assert.equal(e.valid(trial.problem.example), false)
    } else assert.equal((await submit(id, e.starter)).ok, false, id)
    count++
  }
  t.diagnostic(`${count} exercises run in the same isolated interpreter as the workshop.`)
})
test('independent implementations and boundary failures in the weekly builds', async () => {
  const grade = async (name: string, code: string) => (await submit(`p-${name}-apply`, code)).ok
  assert.ok(
    await grade(
      'garden',
      `from collections import Counter
def survey(plots):
    return dict(Counter(s.strip() for p in plots for s in p if s.strip()))`,
    ),
  )
  assert.equal(await grade('packets', 'def packet(crop,mass,count):\n    print("Pea | 3.33 g")'), false)
  assert.ok(
    await grade(
      'trail',
      `from itertools import islice
def trail(source,n):
    return list(islice((x for x in source if x is not None and x>=0),n))`,
    ),
  )
  assert.equal(
    await grade(
      'trail',
      'def trail(source,n):\n    return [x for x in source if x is not None and x>=0][:n]',
    ),
    false,
  )
  const weak = await submit(
    'p-returns-desk-apply',
    'from project import allowed\ndef test_edge():\n    assert allowed(14)',
  )
  assert.ok(!weak.ok && /day 15/.test(weak.message) && /negative/.test(weak.message))
  assert.doesNotMatch(weak.message, /rejects day 14/)
  assert.equal(await grade('returns-desk', 'def test_everything():\n    assert False'), false)
  assert.equal(await grade('returns-desk', 'def check():\n    pass'), false)
  assert.equal(
    await grade(
      'ledger',
      `${codingTask('p-ledger-apply').exercise.example}\n    open("inspections.csv","w").close()`,
    ),
    false,
  )
})
test('previous Python milestones, review, partial lesson and workshop edits survive restoration', () => {
  const before = lessons.filter((l) => !sources.has(l.id))
  const [a, b] = originalPython.map((u) => u.lesson)
  let book = actions.apply(emptyBook(), a, { type: 'edit', answer: example(a.reviews[0]) }, 1, 'review')
  book = actions.apply(book, b, { type: 'hint' }, 2)
  book.stops = originalPython.map(({ lesson }, i) => ({
    conceptId: lesson.id,
    mode: 'learn',
    at: i + 10,
  }))
  const draft = { code: 'print(input())', tests: '', input: 'ready', notes: 'private' }
  book.python = { 'p-variables/carriage': draft, project: draft }
  const restored = actions.parseBook(
    JSON.stringify(actions.parseBook(JSON.stringify(book), before)),
    lessons,
  )
  assert.deepEqual(restored, book)
  assert.equal(cs50p.lessons.filter((l) => lessonState(restored, l.id).complete).length, 21)
  const plan = {
    scope: 'private details',
    handoff: 'Use the sample',
    reviewed: ['scope' as const],
    expected: 'ready',
    check: { ok: true, message: 'Pass' },
  }
  const updated = { ...draft, plan }
  book.python.project = updated
  assert.deepEqual(actions.parseBook(JSON.stringify(book), lessons).python, book.python)
  assert.equal(validPythonDraft({ ...draft, plan: { reviewed: ['unused'] } }), false)
  assert.equal(validPythonDraft({ ...draft, plan: { ...plan, check: undefined } }), true)
  assert.equal(validPythonDraft({ ...draft, plan: { reviewed: ['scope', 'scope'] } }), false)
  const archive = unzipSync(projectFiles(updated))
  assert.deepEqual(Object.keys(archive).sort(), [
    'README.md',
    'input.txt',
    'project.py',
    'requirements.txt',
    'test_project.py',
  ])
  assert.match(strFromU8(archive['README.md']), /Use the sample/)
  for (const file of Object.values(archive)) assert.doesNotMatch(strFromU8(file), /private/)
})

test('each Python practice prediction matches the workshop interpreter and coaches a specific mistake', async () => {
  const snippets = new Set<string>()
  const projects = new Set<string>()
  const module = await compiled
  for (const lesson of cs50p.lessons) {
    const { practice, independent, id } = lesson
    assert.ok(practice?.code && independent?.prompt, id)
    snippets.add(practice.code)
    projects.add(independent.prompt)
    const tasks = [...lesson.steps, ...lesson.reviews]
    for (const index of [0, 1]) {
      assert.equal(new Set(tasks.map((t) => t.hints[index])).size, tasks.length, id)
    }
    for (const t of tasks) assert.notEqual(t.hints[1], t.explanation, id)
    const result = await executePython(module, {
      mode: 'program',
      draft: { code: practice.code, tests: '', input: '', notes: '' },
    })
    assert.ok(result.ok, id)
    assert.equal(result.output.trimEnd(), practice.answer, id)
    assert.deepEqual(
      checkPractice(practice, practice.misconception),
      { ok: false, message: practice.feedback },
      id,
    )
    assert.deepEqual(
      checkPractice(practice, practice.answer),
      { ok: true, message: practice.reason },
      id,
    )
  }
  assert.equal(snippets.size, 80)
  assert.equal(projects.size, 80)
})

test('Python retry advice changes with the actual interpreter error', async () => {
  const syntax = await submit('p-tidy-apply', 'def badge(name)\n    return name')
  assert.match(syntax.message, /needs a colon/)
  const missing = await submit('p-tidy-apply', 'def badge(name):\n    return nam')
  assert.match(missing.message, /spelling/)
})
