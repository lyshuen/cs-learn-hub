import assert from 'node:assert/strict'
import { test } from 'node:test'
import init from 'sql.js'
import { drills, studies } from '../src/courses/cs50sql/practice'
import { submit, preview, type Request } from '../src/engine/sql/runtime'
import { encode } from '../src/courses/cs50sql/findings'
const engine = await init({ useOldExtensionFunctions: false })
function grade(id: string, sql: string, wrong = false) {
  const t = drills.get(`cs50sql-${id}-apply`)
  assert.ok(t?.exercise.live)
  const choice = t.finding?.answer
  const answer = encode(t.finding, sql, wrong ? Number(!choice) : choice)
  return submit(engine, t.exercise.live.request(answer) as Request)
}
test('every practice decision and SQLite check starts unsolved and rejects borrowed answers', (t) => {
  let liveCount = 0
  const issues: string[] = []
  for (const lesson of studies)
    for (const [i, drill] of lesson.trials.entries()) {
      const e = drill.exercise,
        id = `${lesson.id}/${i}`
      const check = (s: string) => (e.live ? submit(engine, e.live.request(s) as Request) : e.check(s))
      try {
        assert.ok(e.valid(e.starter) && e.valid(e.example))
        if (e.live) {
          liveCount++
          const previewed = preview(engine, e.live.request(e.example) as Request)
          if (previewed.problem) issues.push(`${id} preview ${previewed.message}`)
        }
        if (check(e.starter).ok) issues.push(`${id} starter`)
        if (!check(e.example).ok) issues.push(`${id} reference`)
        if (drill.lead && drill.finding) {
          assert.equal(check(encode(drill.finding, drill.lead.answer)).ok, false)
        }
        if (i >= 2)
          for (const [j, other] of lesson.trials.entries()) {
            if (i !== j && e.valid(other.exercise.example) && check(other.exercise.example).ok)
              issues.push(`${id} solved by ${j}`)
          }
      } catch (err) {
        issues.push(`${id} ${String(err)}`)
      }
    }
  t.diagnostic(`${liveCount} live SQL activities, ${drills.size - liveCount} decisions`)
  assert.deepEqual(issues, [])
})
test('passenger totals follow identity, preserve zeroes and require a reason', () => {
  const alt =
    'SELECT id,name,(SELECT IFNULL(SUM(people),0) FROM boardings WHERE boat=boats.id) FROM boats'
  assert.equal(grade('totals', alt).ok, true)
  assert.match(grade('totals', alt, true).message, /Your SQL works/)
  assert.equal(
    grade(
      'totals',
      'SELECT b.id,name,IFNULL(SUM(DISTINCT people),0) FROM boats b LEFT JOIN boardings r ON r.boat=b.id GROUP BY b.id',
    ).ok,
    false,
  )
  assert.equal(
    grade(
      'totals',
      'SELECT b.id,name,IFNULL(SUM(people),0) FROM boats b LEFT JOIN boardings r ON r.boat=b.id LEFT JOIN inspections i ON i.boat=b.id GROUP BY b.id',
    ).ok,
    false,
  )
})
import { spawnSync } from 'node:child_process'
import { hasPython } from '../scripts/runtimes'
import { empty, casebook } from '../src/courses/cs50sql/projectDraft'
import { exportCase, importCase, sample } from '../src/courses/cs50sql/projectFiles'
import { rebuild } from '../src/courses/cs50sql/rebuild'
import { parseCsv } from '../src/courses/cs50sql/practice/csv'
import { exampleClient } from '../src/courses/cs50sql/practice/client'
import { emptyFile, pack } from '../src/courses/cs50sql/notebook'
import { workshopsFor } from '../src/progress/workshops'
import { pluginVersion, validPluginDraft } from '../src/engine/plugins'
import { lessonState } from '../src/progress/navigation'
import { actions, lessons, paths } from '../src/curriculum'
import { emptyBook } from '../src/progress/book'
import { story } from '../src/courses/cs50sql/catalog'
import { sources } from '../src/courses/cs50sql/practice'
import { example } from '../src/engine/author'
import { unzipSync, zipSync, strToU8 } from 'fflate'

test('accept equivalent solutions and reject inflated counts, missing links and excessive indexes', () => {
  assert.equal(grade('gauge', 'SELECT COUNT(*),AVG(cm) FROM levels').ok, false)
  assert.equal(grade('gauge', 'SELECT COUNT(cm) AS n, SUM(cm)*1.0/COUNT(cm) AS m FROM levels').ok, true)
  const other =
    'CREATE TABLE loans(id INTEGER PRIMARY KEY, day TEXT NOT NULL,person INTEGER NOT NULL REFERENCES borrowers(id),tool INTEGER NOT NULL REFERENCES tools(id), UNIQUE(tool,person,day))'
  assert.ok(grade('loan-key', other).ok)
  assert.ok(!grade('loan-key', other.replace('REFERENCES tools(id)', '')).ok)
  const indexes =
    'CREATE INDEX timetable ON trips(pier,minute); CREATE INDEX minute_lookup ON trips(minute);'
  assert.ok(grade('budget', indexes).ok)
  assert.ok(!grade('budget', `${indexes}CREATE INDEX unused ON trips(seats);`).ok)
  assert.ok(!grade('budget', indexes.replace('pier,minute', 'pier,seats')).ok)
  const trial = drills.get('cs50sql-budget-apply')
  assert.ok(trial?.exercise.live)
  const result = preview(engine, trial.exercise.live.request(indexes) as Request)
  assert.match(JSON.stringify(result.grids), /SEARCH.*timetable.*SEARCH.*minute_lookup/)
})
test('CSV import preserves identifiers, escaped quotes, line breaks and empty fields', () => {
  assert.deepEqual(parseCsv('\uFEFFid,note,x\r\n007,"East,\r\n""old""",\r\n'), {
    columns: ['id', 'note', 'x'],
    rows: [['007', 'East,\n"old"', '']],
  })
  for (const bad of [
    'a,b\n1',
    'a,a\n1,2',
    'a\n"open',
    'a\nx"',
    'a\n"closed"extra',
    'a\n\0',
    `a\n${'1\n'.repeat(101)}`,
    `a\n${'1'.repeat(8000)}`,
  ])
    assert.throws(() => parseCsv(bad))
})
test('portable customer search uses the host Python SQLite driver', {
  skip: !hasPython() && 'python3 unavailable',
}, () => {
  for (const [name, expected] of [
    ["O'Neil", '1 East ready\n3 West waiting\n'],
    ['May', '2 West waiting\n'],
    ['New', 'No matches\n'],
  ]) {
    const r = spawnSync('python3', ['-c', exampleClient], { input: `${name}\n`, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr)
    assert.equal(r.stdout, expected)
  }
})
const run = async (sql: string, report?: string) => preview(engine, { file: emptyFile, sql, report })
test('project rebuild isolates each input, checks a real relationship and compares only report output', async () => {
  const check = (patch: Partial<typeof sample>) => rebuild({ ...sample, ...patch }, run, 'check')
  const result = await check({})
  assert.ok(result.ok, result.message)
  assert.deepEqual(result.original?.[0].rows, [
    [8, 'Reed'],
    [9, 'Juniper'],
  ])
  assert.deepEqual(result.changed?.[0].rows, [[9, 'Juniper']])
  assert.equal(result.checks.length, 3)
  const other = await check({
    schema:
      '-- Alternative design\nCREATE TABLE groups(code TEXT PRIMARY KEY); CREATE TABLE items(n INTEGER PRIMARY KEY,g TEXT REFERENCES groups(code));',
    data: "INSERT INTO groups VALUES('E'); INSERT INTO items VALUES(1,'E');",
    queries: '-- One total per group\nSELECT g,count(*) FROM items GROUP BY g',
    change: "INSERT INTO items VALUES(2,'E');",
    reject1: "INSERT INTO items VALUES(4,'Z');",
    reject2: "INSERT INTO items VALUES(1,'E');",
  })
  assert.ok(other.ok, other.message)
  for (const patch of [
    empty,
    { schema: 'CREATE TABLE' },
    { data: '' },
    {
      data: 'SELECT 1',
      change: "INSERT INTO radios VALUES(1,'A'); INSERT INTO slips VALUES(8,1,NULL);",
    },
    { prediction: '' },
    { reject1: 'INSERT ???' },
    { reject1: 'INSERT INTO slips VALUES(92,2,NULL)' },
    { reject1: sample.reject2 },
    { queries: '-- Remove evidence\nDELETE FROM slips RETURNING id' },
    { queries: '-- no report' },
    { queries: '-- constant\nSELECT 1', change: `SELECT 2;${sample.change}` },
    { change: 'UPDATE slips SET returned=NULL WHERE id=8' },
    { schema: sample.schema.split('\n').slice(1).join('\n') },
  ])
    assert.equal((await check(patch)).ok, false, JSON.stringify(patch))
  assert.ok((await run('SELECT 1;'.repeat(24), 'SELECT 2;')).problem)
})
test('project ZIP has independent files, never exports rubric answers and rejects partial archives', () => {
  const d = { ...sample, design: 'An island ⚓\nTwo tides', reviewed: [1, 2] }
  const bytes = exportCase(d)
  assert.deepEqual(importCase(bytes), { ...d, reviewed: [] })
  const files = unzipSync(bytes)
  assert.equal(Object.keys(files).length, 10)
  assert.equal(new TextDecoder().decode(files['schema.sql']), sample.schema)
  for (const bad of [
    new Uint8Array(96001),
    new Uint8Array(7),
    zipSync({ 'schema.sql': strToU8('x') }),
    zipSync(files, { level: 6 }),
    zipSync({ ...files, 'schema.sql': strToU8('x'.repeat(3501)) }, { level: 0 }),
    zipSync({ ...files, other: strToU8('x') }, { level: 0 }),
  ])
    assert.throws(() => importCase(bad))
  for (const patch of [
    { version: 2 },
    { reviewed: [0, 0] },
    { reviewed: [4] },
    { data: '\0' },
    { queries: 'a'.repeat(2101) },
    { extra: true },
  ])
    assert.ok(!casebook.valid(JSON.stringify({ ...sample, ...patch })))
})
test('upgrading a Tide Atlas backup preserves all clues, previous drafts, reviews and the notebook', () => {
  const before = lessons.filter((l) => !sources.has(l.id))
  const tools = workshopsFor({ pluginVersion, validPluginDraft })
  const old = story.map((f) => {
    const lesson = paths.cs50sql.byId.get(f.id)
    assert.ok(lesson)
    return lesson
  })
  const [a, b] = old
  let book = actions.apply(emptyBook(), a, { type: 'edit', answer: example(a.reviews[0]) }, 1, 'review')
  book = actions.apply(book, b, { type: 'edit', answer: 'SELECT 1' }, 2)
  book.stops = old.map((l, i) => ({ conceptId: l.id, mode: 'learn', at: 10 + i }))
  const desk = pack('cs50sql-library', 'SELECT 42', 'Keep this note')
  book = tools.edit(book, 'cs50sql', 'desk', 1, desk)
  const restored = actions.parseBook(
    JSON.stringify(actions.parseBook(JSON.stringify(book), before)),
    lessons,
  )
  assert.deepEqual(restored, book)
  assert.equal(paths.cs50sql.lessons.filter((l) => lessonState(restored, l.id).complete).length, 16)
  const draft = JSON.stringify({ ...sample, reviewed: [2] })
  const saved = tools.edit(restored, 'cs50sql', 'casebook', 1, draft)
  const again = actions.parseBook(JSON.stringify(saved), lessons)
  assert.equal(tools.read(again, 'cs50sql', 'casebook', 1), draft)
  assert.equal(tools.read(again, 'cs50sql', 'desk', 1), desk)
})
test('a repeated sale must match no rows, even when an assignment leaves the same value', () => {
  const always = 'UPDATE trips SET seats=0 WHERE id=1;'
  const guarded = 'UPDATE trips SET seats=seats-1 WHERE id=1 AND seats>0;'
  assert.match(grade('contention', always).message, /zero rows/)
  const plan = 'CREATE INDEX itinerary ON trips(pier,minute); BEGIN;'
  assert.ok(grade('office', plan + guarded + guarded + 'ROLLBACK;').ok)
  assert.ok(!grade('office', plan + guarded + always + 'ROLLBACK;').ok)
})
