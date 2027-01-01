import { pack } from '../src/courses/cs50sql/notebook'
import { encodeProject, starterProject } from '../src/engine/studio/project'
import { workshopsFor } from '../src/progress/workshops'
import { pluginVersion, validPluginDraft } from '../src/engine/plugins'
import { lessonState } from '../src/progress/navigation'
import { summaryAction } from '../src/app/summaryAction'
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import init from 'sql.js'
import { paths, actions, lessons } from '../src/curriculum'
import { emptyBook } from '../src/progress/book'
import { fields, station, stations } from '../src/curriculum/field'
import { extendPath, evidenceFor } from '../src/curriculum/expand'
import content from '../src/courses/cs50x/content'
import { deliverables, briefs } from '../src/courses/cs50w/catalog'
import { projectFormat, empty } from '../src/courses/cs50x/field/project'
import { submit, type Request } from '../src/engine/sql/runtime'
import { executePython, limitMemory, type PythonRequest } from '../src/engine/python/runtime'
import { parsePage } from '../src/engine/web/preview/parse'
import { example } from '../src/engine/author'

function liveRequest(id: string, code: string) {
  const { live } = station(id).exercise
  assert.ok(live, id)
  return live.request(code)
}
const original =
  'bits codes pixels events loops conditions c-values c-math c-branch c-loop functions arrays strings array-calls search sorting recursion growth addresses lifetime files lists queues trees hash py-loop py-data py-input sql-filter sql-join sql-group decisions examples claims html css javascript routes state templates systems design studio'.split(
    ' ',
  )
test('CS50x preserves original order, section budgets and seven distinct cases per addition', () => {
  const { knownConcepts } = paths.cs50x
  assert.deepEqual(
    knownConcepts.filter((c) => !c.id.startsWith('cs50x-')).map((c) => c.id),
    original,
  )
  assert.deepEqual(
    content.areas.map((a) => knownConcepts.filter((c) => c.area === a.id).length),
    [11, 11, 8, 10, 10, 9, 8, 9, 7, 9, 9, 3, 6],
  )
  assert.equal(fields.length, 67)
  assert.equal(stations.size, 469)
  for (const lab of fields) {
    const answers = lab.trials.map((t) => t.exercise.example)
    assert.equal(new Set(answers).size, 7, lab.id)
    for (const { exercise } of lab.trials) {
      assert.ok(!exercise.valid('x'.repeat(20001)))
      if (!exercise.check) continue
      for (const other of answers)
        assert.equal(exercise.check(other).ok, other === exercise.example, `${lab.id} ${other}`)
    }
  }
})
test('insertions reject unknown anchors, collisions and forward dependencies', () => {
  const [first, second] = content.units
  assert.throws(() => extendPath([first], [{ after: 'missing', units: [second] }]), /anchor/)
  assert.throws(() => extendPath([first], [{ after: first.lesson.id, units: [first] }]), /Duplicate/)
  assert.throws(() => extendPath([second], []), /prerequisite/)
  const proof = evidenceFor(
    new Map([
      ['old', 'old'],
      ['new', 'new'],
    ]),
    ['old'],
    { unit: ['field'], browser: ['field'] },
  )
  assert.equal(proof.old.status, 'verified')
  assert.deepEqual(proof.new, { status: 'playable', source: 'new', unit: [], browser: [] })
})
test('inserting a rehearsal into a Web brief preserves its named deliveries', () => {
  const brief = briefs.launch
  const extra = { ...brief.lessons[0], id: 'optional' }
  const next = deliverables({ ...brief, lessons: [extra, ...brief.lessons] })
  assert.deepEqual(
    next.map((x) => [x.file, x.ticket.id, x.handoff]),
    [
      ['view.py', 'party', false],
      ['query.sql', 'ship', true],
    ],
  )
})
test('a pre-expansion C draft and review round-trip with an independent workshop', () => {
  const c = paths.cs50x.byId.get('c-values')
  const bits = paths.cs50x.byId.get('bits')
  assert.ok(c && bits)
  let b = actions.apply(emptyBook(), c, { type: 'edit', answer: example(c.steps[0]) }, 100)
  b = actions.apply(b, bits, { type: 'edit', answer: example(bits.reviews[0]) }, 101, 'review')
  const loaded = actions.parseBook(JSON.stringify(b), lessons)
  assert.deepEqual(loaded, b)
  assert.ok(projectFormat.valid(JSON.stringify({ ...empty, code: 'print(1)' })))
  assert.ok(!projectFormat.valid(JSON.stringify({ ...empty, code: 12 })))
  assert.ok(!projectFormat.valid(JSON.stringify({ ...empty, checkpoint: 'x'.repeat(3501) })))
})
test('the new SQL tasks execute on both files, reject starters and check side effects', async () => {
  const sql = await init({ useOldExtensionFunctions: false })
  const check = (id: string, code: string) => submit(sql, liveRequest(id, code) as Request)
  for (const [id, t] of stations)
    if (t.work.kind === 'sql') {
      const result = check(id, t.exercise.example)
      assert.ok(result.ok, `${id} ${result.message}`)
      assert.ok(!check(id, t.exercise.starter).ok, id)
    }
  assert.ok(
    check(
      'cs50x-rank-apply',
      'SELECT id FROM samples WHERE score IN (SELECT MAX(score) FROM samples) ORDER BY id ASC',
    ).ok,
  )
  assert.ok(!check('cs50x-rank-apply', 'SELECT id FROM samples WHERE score=9 ORDER BY id').ok)
  assert.ok(!check('cs50x-writes-apply', "UPDATE stations SET name=:value WHERE name='West'").ok)
  assert.ok(
    !check(
      'cs50x-transactions-apply',
      'BEGIN IMMEDIATE; UPDATE trips SET seats=seats-1 WHERE id=1; ROLLBACK;',
    ).ok,
  )
})
test('local Python tasks with independent test inputs include blanks, ties and bad responses', async () => {
  const module = await WebAssembly.compile(
    limitMemory(new Uint8Array(readFileSync('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  for (const [id, t] of stations)
    if (t.work.kind === 'python') {
      const run = (code: string) => executePython(module, liveRequest(id, code) as PythonRequest)
      const result = await run(t.exercise.example)
      assert.ok(result.ok, `${id} ${result.output}`)
      assert.ok(!(await run(t.exercise.starter)).ok, id)
      if (id === 'cs50x-division-apply') {
        assert.ok((await run('def port(n,d):\n    return (1 if n>=0 else -1)*(abs(n)//d)')).ok)
        assert.ok(!(await run('def port(n,d):\n    return n//d')).ok)
      }
    }
})
test('preview links accept only a local sibling name', () => {
  for (const href of [
    'https://example.org',
    '../out.html',
    'file:///page',
    '//site',
    'data:text/plain,1',
  ])
    assert.ok(parsePage({ html: `<a href="${href}">Go</a>`, css: '' }).problem)
  assert.ok(!parsePage({ html: '<a href="trips.html">Go</a>', css: '' }).problem)
})

test('an old four-course backup preserves milestones, independent drafts and pending reviews', () => {
  const before = lessons.filter((l) => !l.id.startsWith('cs50x-'))
  const tools = workshopsFor({ pluginVersion, validPluginDraft })
  const pocket = starterProject()
  pocket.device.title = 'Morning route'
  const sql = pack('cs50sql-library', 'SELECT 42', 'Remember this observation')
  const web = JSON.stringify({
    project: 'launch',
    edits: { launch: { 'view.py': 'def party(raw): return 5' } },
  })
  let book = emptyBook()
  book.projects = [{ id: 'p-1', updated: 1, answer: encodeProject(pocket) }]
  book.python = { project: { code: 'print(33)', input: '', notes: 'My first idea', tests: '' } }
  book = tools.edit(book, 'cs50sql', 'desk', 1, sql)
  book = tools.edit(book, 'cs50w', 'portfolio', 1, web)
  book.stops = before.map((l, i) => ({ conceptId: l.id, mode: 'learn', at: 100 + i }))
  for (const path of Object.values(paths)) {
    const [intro, next] = path.lessons
    book = actions.apply(book, intro, { type: 'edit', answer: example(intro.reviews[0]) }, 300, 'review')
    book = actions.apply(book, next, { type: 'edit', answer: example(next.steps[0]) }, 310)
  }
  const saved = actions.parseBook(JSON.stringify(book), before)
  const loaded = actions.parseBook(JSON.stringify(saved), lessons)
  assert.deepEqual(loaded, book)
  for (const l of before) assert.ok(lessonState(loaded, l.id).complete, l.id)
  assert.equal(lessons.filter((l) => !lessonState(loaded, l.id).complete).length, 67)
  const project = JSON.stringify({ ...empty, code: 'print(4)' })
  const edited = tools.edit(loaded, 'cs50x', 'field', 1, project)
  const reopened = actions.parseBook(JSON.stringify(edited), lessons)
  assert.equal(tools.read(reopened, 'cs50x', 'field', 1), project)
  assert.equal(tools.read(reopened, 'cs50sql', 'desk', 1), sql)
  assert.equal(tools.read(reopened, 'cs50w', 'portfolio', 1), web)
  assert.deepEqual(reopened.projects, book.projects)
  assert.deepEqual(reopened.python, book.python)
  assert.equal(summaryAction('cs50p', 'p-project', true)?.href, '#/cs50p/workshop/project')
  assert.equal(summaryAction('cs50x', 'studio', false)?.label, 'Open my projects')
})
