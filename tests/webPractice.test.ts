import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import init from 'sql.js'
import { grade } from '../src/engine/sql/runtime'
import { executePython, limitMemory, type PythonRequest } from '../src/engine/python/runtime'
import { executeJS, loadJS } from '../src/engine/web/preview/js'
import { requestJS, judgeJS } from '../src/courses/cs50w/grade'
import { drills, labs, sources } from '../src/courses/cs50w/studio'
import { readPlan, workshop } from '../src/courses/cs50w/studio/plan'
import { unpack } from '../src/courses/cs50w/projects'
import content from '../src/courses/cs50w/content'

test('every new task rejects a blank or broken answer and accepts a solution', async () => {
  assert.equal(sources.size, 68)
  assert.equal(drills.size, 476)
  const SQL = await init({ useOldExtensionFunctions: false })
  const vm = await loadJS()
  const python = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  let programs = 0
  for (const [id, { exercise: ex, options, ticket: t }] of drills) {
    assert.ok(ex.valid(ex.starter) && ex.valid(ex.example), id)
    assert.ok(!ex.valid('z'.repeat(4001)), id)
    if (t) programs++
    if (t?.lab.kind === 'python' && t.lab.fn === 'dispatch') {
      assert.ok(ex.live)
      const mutating = ex.example.replace(
        'seen = {}',
        'rows.append("9:50")\n    rows = rows[:-1]\n    seen = {}',
      )
      assert.notEqual(mutating, ex.example)
      const out = await executePython(python, ex.live.request(mutating) as PythonRequest)
      assert.ok(!out.problem)
      assert.equal(ex.live.feedback(out).ok, false)
    }
    for (const code of [ex.starter, ex.example, ...(options ?? [])]) {
      const lab = t?.lab
      let ok = ex.check?.(code).ok
      if (t && lab?.kind === 'sql') ok = grade(SQL, lab.file, { ...t, rules: lab.rules }, code).ok
      if (t && lab?.kind === 'js')
        ok = judgeJS(lab, executeJS(vm, requestJS(lab, code)), t.hint, t.why).ok
      if (lab?.kind === 'python' || lab?.kind === 'test') {
        assert.ok(ex.live)
        const out = await executePython(python, ex.live.request(code) as PythonRequest)
        assert.ok(!out.problem, id)
        ok = ex.live.feedback(out).ok
      }
      assert.equal(ok, code === ex.example, id)
    }
  }
  assert.equal(programs, 20)
  assert.ok(labs.every((l) => l.trials.length === 7))
})
test('commission order and old portfolio limits survive alongside separate project notes', () => {
  const original: Record<string, string> = {
    menu: 'sign special order label list time sold',
    mobile: 'fit space cap size corners align height',
    stage: 'sign hours repair unstage discard queue undo',
    branches: 'see accept combine sale copy team all',
    fare: 'coins return age group refund passes boats',
    sailings: 'later pier next shift count unique seat',
    routes: 'list id compose calendar first name slug',
    templates: 'name flag board length repeat alert empty',
    models: 'waiting known directory counts none search labels',
    migrate: 'add default place rename link index backfill',
    prices: 'plus subtotal total tax sell pair label',
    clicks: 'first more both lock confirm two clear',
    layout: 'row vertical switch grid wrap center card',
    state: 'east switch restore fog toggle status disable',
    tests: 'adult empty fee trim double first limit',
    pipeline: 'gate both ship parallel preview release chain',
    scale: 'second cached reserve private static burst weather',
    access: 'known mine staff public role amount message',
    request: 'trim convert party status request single count',
    launch: 'open active ship after left howmany busy',
  }
  const retained = content.units.filter((u) => !sources.has(u.lesson.id))
  assert.deepEqual(
    retained.map((u) => u.lesson.id.slice(6)),
    Object.keys(original),
  )
  for (const { lesson } of retained) {
    const key = lesson.id.slice(6)
    assert.equal(lesson.version, 1)
    assert.equal(lesson.steps.length, 3)
    assert.deepEqual(
      [...lesson.steps, ...lesson.reviews].map((t) => {
        assert.equal(t.version, 1)
        assert.deepEqual(t.activity, {
          kind: 'plugin',
          course: 'cs50w',
          tool: 'portfolio',
          exercise: key + '-' + t.id,
        })
        return t.id
      }),
      original[key].split(' '),
    )
  }
  const pack = (n: number) =>
    JSON.stringify({
      project: 'own',
      edits: {
        own: Object.fromEntries(
          ['index.html', 'style.css', 'main.js', 'view.py', 'query.sql'].map((name) => [
            name,
            'x'.repeat(n),
          ]),
        ),
      },
    })
  assert.ok(unpack(pack(3950)))
  assert.equal(unpack(pack(4000)), undefined)
  assert.equal(
    unpack(JSON.stringify({ project: 'own', edits: { own: { 'index.html': 'x'.repeat(4001) } } })),
    undefined,
  )
  assert.deepEqual(readPlan(workshop.starter), Array(6).fill(''))
  assert.ok(workshop.valid(JSON.stringify(Array(6).fill('x'.repeat(1500)))))
  for (const bad of [
    '{}',
    '[',
    pack(1),
    JSON.stringify(Array(6).fill(true)),
    JSON.stringify(Array(6).fill('x'.repeat(1501))),
  ])
    assert.ok(!workshop.valid(bad))
})
