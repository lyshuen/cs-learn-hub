import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import init from 'sql.js'
import { assignments, commissions } from '../src/courses/cs50w/catalog'
import { grade, preview } from '../src/engine/sql/runtime'
import { executePython, limitMemory, type PythonRequest } from '../src/engine/python/runtime'
import { executeJS, loadJS } from '../src/engine/web/preview/js'
import { parsePage } from '../src/engine/web/preview/parse'
import { pageFor, requestJS, judgeJS, exercise } from '../src/courses/cs50w/grade'
import { simulate } from '../src/courses/cs50w/simulation'
import { fileNames, slugs, unpack, blank } from '../src/courses/cs50w/projects'

import content from '../src/courses/cs50w/content'
import { drills } from '../src/courses/cs50w/studio'
test('Web Studio preserves the commissioned work alongside 68 practice lessons', () => {
  assert.equal(commissions.length, 10)
  assert.equal(assignments.size, 140)
  assert.equal(drills.size + assignments.size, 616)
  assert.deepEqual(
    content.areas.map((a) => content.units.filter((u) => u.concept.area === a.id).length),
    [9, 6, 8, 11, 11, 9, 9, 8, 9, 8],
  )
  assert.deepEqual(Object.keys(fileNames).sort(), [...slugs].sort())
  for (const [id, { t, lesson }] of assignments) {
    const ex = exercise(t, lesson.note)
    assert.notEqual(ex.example, ex.starter, id)
    assert.ok(ex.valid(t.answer) && ex.valid(t.starter) && !ex.valid('x'.repeat(4001)), id)
    assert.ok(t.prompt && t.hint && t.guide && t.why, id)
    const { lab } = t
    if (ex.check) {
      assert.equal(ex.check(t.starter).ok, false, id)
      assert.deepEqual(ex.check(t.answer), { ok: true, message: t.why }, id)
      assert.equal(ex.check('').ok, false, id)
    } else if (lab.kind === 'html' || lab.kind === 'css') {
      for (const a of [t.answer, t.starter]) {
        const view = parsePage(pageFor(lab, a))
        assert.equal(view.problem, undefined, id)
        assert.ok(view.nodes.length, id)
      }
    }
  }
})

test('QuickJS runs every JS function and button sequence and rejects the starting bug', async () => {
  const vm = await loadJS()
  for (const [id, { t }] of assignments) {
    const { lab } = t
    if (lab.kind !== 'js' && lab.kind !== 'dom') continue
    for (const answer of [t.starter, t.answer]) {
      const out = executeJS(vm, requestJS(lab, answer))
      const result = judgeJS(lab, out, t.hint, t.why)
      assert.equal(result.ok, answer === t.answer, `${id} ${result.message}`)
    }
  }
  assert.match(executeJS(vm, { code: 'for (;;) {}' }).problem ?? '', /stopped/)
  const values = executeJS(vm, {
    code: 'function env(){return [typeof window, typeof fetch, typeof localStorage,typeof process]}',
    fn: 'env',
    calls: [[[], null]],
  }).values
  assert.deepEqual(values, [JSON.stringify(Array(4).fill('undefined'))])
  const result = executeJS(vm, {
    page: { html: '<output id="n">0</output><button id="b">Next</button>', css: '' },
    code: `const n = document.getElementById('n');
      n.textContent = 2;
      document.querySelector('#b').onclick = () => { n.textContent += 1; };`,
    sequences: [[{ id: 'b' }]],
  })
  // Assigning a number to textContent stores text even before the next event.
  assert.equal(result.screens?.[0][0].text, '21')
})

test('All Python functions and learner-authored tests run in the same WASI interpreter as the app', async () => {
  const python = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  for (const [id, { t }] of assignments) {
    if (t.lab.kind !== 'python' && t.lab.kind !== 'test') continue
    const ex = exercise(t, '')
    assert.ok(ex.live)
    for (const code of [t.starter, t.answer]) {
      const out = await executePython(python, ex.live.request(code) as PythonRequest)
      assert.ok(!out.problem, `${id} ${out.problem}`)
      assert.equal(ex.live.feedback(out).ok, code === t.answer, `${id} ${out.output}`)
    }
  }
})

test('SQL activities run against fresh fixtures, including changed schedules and stable tie breaks', async () => {
  const SQL = await init({ useOldExtensionFunctions: false })
  for (const [id, { t }] of assignments) {
    const { lab } = t
    if (lab.kind !== 'sql') continue
    const lead = { ...t, rules: lab.rules }
    assert.equal(grade(SQL, lab.file, lead, t.starter).ok, false, id)
    const result = grade(SQL, lab.file, lead, t.answer)
    assert.equal(result.ok, true, `${id} ${result.message}`)
    assert.ok(!preview(SQL, { sql: t.answer, file: lab.file, lead }).problem, id)
    if (id === 'launch-ship')
      assert.equal(grade(SQL, lab.file, lead, t.answer.replace(', id;', ';')).ok, false)
  }
})

test('A failed upstream job blocks releases and a feature branch skips deployment', () => {
  const a = assignments.get('pipeline-ship')
  assert.ok(a)
  const { t } = a
  assert.ok(t.lab.kind === 'pipeline')
  assert.deepEqual(
    simulate(t.lab, t.answer, 'test').rows.map((r) => r[3]),
    ['Failed', 'Blocked', 'Blocked'],
  )
  assert.deepEqual(
    simulate(t.lab, t.answer, '', 'feature').rows.map((r) => r[3]),
    ['Passed', 'Passed', 'Skipped'],
  )
  assert.match(simulate(t.lab, 'test: build\nbuild: test\ndeploy').problem, /loop/)
})

test('Only named studio files can be restored. Keys and sizes are bounded', () => {
  assert.deepEqual(unpack(JSON.stringify(blank)), blank)
  for (const edits of [
    { own: { 'index.html': 5 } },
    { own: { '../view.py': 'x' } },
    { own: { 'view.py': 'x'.repeat(4001) } },
    { fake: {} },
    { cafe: [] },
    { own: { 'main.js': '\0' } },
  ]) {
    assert.equal(unpack(JSON.stringify({ ...blank, edits })), undefined)
  }
  assert.equal(unpack('{"project":"own","edits":{"__proto__":{}}}'), undefined)
  assert.equal(unpack('null'), undefined)
})

test('a copied example cannot solve a later coding challenge', async () => {
  const SQL = await init({ useOldExtensionFunctions: false })
  const vm = await loadJS()
  const python = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  for (const { brief } of commissions) {
    for (const lesson of brief.lessons) {
      const t = lesson.work[2]
      const lab = t.lab
      const ex = exercise(t, lesson.note)
      for (const other of lesson.work.filter((item) => item !== t)) {
        const code = other.answer
        const label = `${lesson.id}/${other.id} solves ${t.id}`
        if (ex.check) assert.ok(!ex.check(code).ok, label)
        else if (lab.kind === 'python' || lab.kind === 'test') {
          const result = await executePython(python, ex.live.request(code) as PythonRequest)
          assert.ok(!result.ok, label)
        } else if (lab.kind === 'js' || lab.kind === 'dom') {
          assert.ok(!judgeJS(lab, executeJS(vm, requestJS(lab, code)), t.hint, t.why).ok, label)
        } else if (lab.kind === 'sql') {
          assert.ok(!grade(SQL, lab.file, { ...t, rules: lab.rules }, code).ok, label)
        }
      }
    }
  }
})

test('local previews reject loading, scripting, duplicate ids and oversized pages', () => {
  for (const html of [
    '<iframe></iframe>',
    '<script>42</script>',
    '<img src="external">',
    '<svg></svg>',
    '<input type="file">',
    '<button onclick="x()">Go</button>',
    '<p id="x"><b id="x">Oops</b></p>',
    '<div>'.repeat(17),
  ]) {
    assert.ok(parsePage({ html, css: '' }).problem, html)
  }
  for (const css of [
    '@import "external";',
    'div {background:url(/file)}',
    'div {background: image-set("photo.jpg" 1x)}',
    'p {grid-template-columns: repeat(5000,1fr)}',
    'a'.repeat(8001),
  ]) {
    assert.ok(parsePage({ html: '<main>Local</main>', css }).problem)
  }
  assert.ok(
    !parsePage({
      html: '<main>Local</main>',
      css: 'main { display:grid; grid-template-columns:repeat(2,1fr); justify-content:center; }',
    }).problem,
  )
})

test('every portfolio project has an editable set of files and keeps its client work separate', async () => {
  const { design, projectFiles } = await import('../src/courses/cs50w/files')
  const { archive } = await import('../src/courses/cs50w/download')
  const { unzipSync, strFromU8 } = await import('fflate')
  const solutions = new Map([...assignments].map(([id, a]) => [id, a.t.answer]))
  for (const slug of slugs) {
    const files = projectFiles(slug, solutions)
    assert.deepEqual(Object.keys(files).sort(), [...fileNames[slug]].sort(), slug)
    if ('index.html' in files) assert.equal(parsePage(design(slug, files)).problem, undefined, slug)
    const packed = unzipSync(archive(slug, files))
    assert.ok(packed['README.txt'])
    for (const [name, value] of Object.entries(files)) {
      assert.ok(value && value.length < 4000, `${slug}/${name}`)
      assert.ok(strFromU8(packed[name]).includes(value), `${slug}/${name}`)
    }
    for (const [id, { t, lesson, slug: owner }] of assignments) {
      if (owner === slug && lesson.work[2] === t) assert.ok(Object.values(files).includes(t.answer), id)
    }
  }
})

test('the app validator accepts text and integers without treating a field as Python source', async () => {
  const { viewSource, viewValue } = await import('../src/courses/cs50w/trace')
  const python = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  const raw = 'Kite 🦆 "42"'
  const code = viewSource('own', 'def validate(raw):\n    return raw')
  const test = await executePython(python, {
    mode: 'program',
    draft: { code, tests: '', input: raw, notes: '' },
  })
  assert.equal(viewValue(test.output), raw)
  assert.equal(viewValue('@invalid'), null)
  assert.equal(viewValue('@value 0'), 0)
  assert.equal(viewValue('@value 9007199254740992'), undefined)
  assert.equal(viewValue('@text'), '')
})
