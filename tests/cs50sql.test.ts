import assert from 'node:assert/strict'
import { test } from 'node:test'
import init from 'sql.js'
import { assignments, files, story } from '../src/courses/cs50sql/catalog'
import content from '../src/courses/cs50sql/content'
import { decode, encode, findingFor } from '../src/courses/cs50sql/findings'
import { limit } from '../src/courses/cs50sql/model'
import { blueprint, emptyFile, pack, script, starter, unpack } from '../src/courses/cs50sql/notebook'
import { drills } from '../src/courses/cs50sql/practice'
import { paths } from '../src/curriculum'
import { checkPractice } from '../src/engine/practice'
import { grade, preview, submit } from '../src/engine/sql/runtime'

const SQL = await init({ useOldExtensionFunctions: false })
const task = (id: string) => {
  const entry = assignments.get(id)
  assert.ok(entry, id)
  return entry
}
function check(id: string, sql: string) {
  const { lesson, lead } = task(id)
  return grade(SQL, lesson.file, lead, sql)
}
function run(id: string, sql?: string) {
  const { lesson, lead } = task(id)
  const output = preview(SQL, { file: lesson.file, lead, sql: sql ?? lead.answer })
  assert.ok(!output.problem, `${id} ${output.message}`)
  return output.grids[0].rows
}

test('the detective path follows all seven topics and the final project', () => {
  assert.deepEqual(
    content.areas.map((a) => a.official),
    ['Querying', 'Relating', 'Designing', 'Writing', 'Viewing', 'Optimizing', 'Scaling', 'Project'],
  )
  for (const [week, area] of content.areas.entries()) {
    assert.equal(
      area.url,
      week === 7
        ? 'https://cs50.harvard.edu/sql/project/'
        : `https://cs50.harvard.edu/sql/weeks/${week}/`,
    )
    assert.equal(
      content.units.filter((u) => u.concept.area === area.id).length,
      [8, 9, 8, 7, 7, 7, 8, 8][week],
    )
  }
  for (const { icon } of content.units) {
    assert.ok(icon && icon.length <= 16 && icon.every((line) => /^[ drypwgbm]{1,14}$/.test(line)))
  }
  assert.equal(story.length, 16)
  assert.equal(assignments.size, story.length * 7)
  assert.equal(drills.size + assignments.size, 434)
})

test('every SQL example runs with visible output, passes on two files and starts unsolved', () => {
  for (const [id, { lead }] of assignments) {
    assert.ok(run(id).length, id)
    assert.equal(check(id, lead.starter).ok, false, id)
    assert.deepEqual(check(id, lead.answer), { ok: true, message: lead.why }, id)
  }
})

test('reusing an earlier script never completes a challenge or a different review', () => {
  for (const { lesson } of files) {
    for (const target of [lesson.steps[2], ...lesson.reviews]) {
      for (const other of [...lesson.steps, ...lesson.reviews]) {
        if (target === other) continue
        assert.equal(
          grade(SQL, lesson.file, target, other.answer).ok,
          false,
          `${lesson.id}: ${other.id} solved ${target.id}`,
        )
      }
    }
  }
})

test('ties, midnight returns and misleading matches require the full rule', () => {
  const shortcuts: [string, string][] = [
    ['library-logged', "SELECT title,returned FROM books WHERE shelf='B' AND returned>0"],
    ['library-prefix', "SELECT id,title FROM books WHERE title LIKE '%Tide%'"],
    ['library-missing', "SELECT id FROM books WHERE returned IS NULL AND title LIKE 'Tide A%'"],
    ['courier-timeline', 'SELECT place,hour FROM stops ORDER BY hour'],
    ['courier-next', "SELECT place FROM stops WHERE bag='Anchor' AND hour>17 ORDER BY hour LIMIT 1"],
    ['courier-next', 'SELECT place FROM stops WHERE hour>17 ORDER BY hour,id LIMIT 1'],
    ['courier-next', "SELECT place FROM stops WHERE bag='Anchor' AND hour>17 ORDER BY id LIMIT 1"],
    ['courier-last', 'SELECT place,id FROM stops ORDER BY hour DESC LIMIT 2'],
    ['courier-offset', 'SELECT id,place FROM stops ORDER BY hour LIMIT 1 OFFSET 1'],
    ['passes-gallery', 'SELECT p.id,p.holder FROM passes p JOIN visits v ON p.id=v.pass WHERE hour=19'],
    ['passes-repeat', 'SELECT pass,COUNT(*) FROM visits GROUP BY pass HAVING COUNT(*)=2'],
    ['repair-delay', 'UPDATE log SET hour=hour+1 WHERE hour>=19'],
    ['repair-restore', 'UPDATE log SET active=1 WHERE id=9'],
    [
      'audit-previous',
      'CREATE TRIGGER moved AFTER UPDATE OF hour ON log WHEN OLD.hour<>NEW.hour BEGIN INSERT INTO audit VALUES(OLD.id,OLD.hour); END;',
    ],
    ['replicas-source', "SELECT 'North' FROM origin WHERE tag='K9'"],
    [
      'verdict-rescue',
      "SELECT DISTINCT copy FROM cards JOIN moves USING(box) WHERE room='Loft' AND signed=1",
    ],
    [
      'verdict-rescue',
      "SELECT DISTINCT copy FROM cards JOIN moves USING(box) JOIN rooms USING(room) WHERE purpose='Flood rescue'",
    ],
  ]
  for (const [id, sql] of shortcuts) assert.equal(check(id, sql).ok, false, id)
})

test('a book is a copy, a missing return is NULL, and result comparison preserves duplicates', () => {
  assert.deepEqual(run('library-missing'), [[23]])
  assert.equal(
    check('library-missing', "select b.id from books b where returned is null and b.title='Tide Atlas'")
      .ok,
    true,
  )
  assert.match(
    check('library-missing', "SELECT id FROM books WHERE title='Tide Atlas' AND returned=NULL").message,
    /0 rows/,
  )
  assert.match(check('library-missing', 'SELECT id FROM books WHERE id=23').message, /changed records/)
  assert.equal(check('library-titles', 'select distinct title from books').ok, false)
  assert.equal(check('library-titles', 'SELECT title AS name FROM books ORDER BY title DESC').ok, true)
  assert.match(check('library-titles', 'select typo from books').message, /no such column/)
  assert.equal(check('library-titles', 'DELETE FROM books; SELECT title FROM books;').ok, false)
  assert.deepEqual(run('courier-next'), [['Museum']])
  assert.equal(
    check('courier-next', "SELECT place FROM stops WHERE bag='Anchor' AND hour>17 LIMIT 1").ok,
    false,
  )
  assert.match(
    check('courier-timeline', 'SELECT place, hour FROM stops ORDER BY hour DESC, id').message,
    /different order/,
  )
  assert.deepEqual(run('courier-duration'), [[4, 8.8]])
})

test('outer joins, repeated names and set operations have independent alternatives', () => {
  assert.deepEqual(run('passes-unused'), [[5]])
  assert.equal(check('passes-unused', 'SELECT id FROM passes EXCEPT SELECT pass FROM visits').ok, true)
  assert.equal(
    check(
      'passes-counts',
      'SELECT p.id,COUNT(*) FROM passes p LEFT JOIN visits v ON p.id=v.pass GROUP BY p.id',
    ).ok,
    false,
  )
  assert.deepEqual(run('parcels-lost'), [['K9']])
  assert.equal(
    check(
      'parcels-lost',
      "SELECT code FROM outbox WHERE code IN (SELECT tag FROM camera WHERE room='Gallery') AND code NOT IN (SELECT code FROM receipts)",
    ).ok,
    true,
  )
})

test('DDL checks exercise constraints, cardinality, defaults and foreign keys', () => {
  assert.match(
    check('seals-shape', "CREATE TABLE seals(code TEXT,pieces INTEGER); INSERT INTO seals VALUES('C',1)")
      .message,
    /Result 2/,
  )
  assert.equal(check('seals-add', 'ALTER TABLE parcels ADD COLUMN "grams" INTEGER').ok, true)
  assert.equal(check('seals-add', 'ALTER TABLE parcels ADD COLUMN grams TEXT').ok, false)
  assert.equal(
    check('seals-default', 'CREATE TABLE seals(code INTEGER,pieces INTEGER NOT NULL DEFAULT 1)').ok,
    false,
  )
  const missingType =
    'CREATE TABLE seals(code TEXT PRIMARY KEY NOT NULL,pieces INTEGER NOT NULL CHECK(pieces>0))'
  assert.match(check('seals-count', missingType).message, /1.5/)
  assert.equal(
    check(
      'seals-count',
      'CREATE TABLE seals(code TEXT PRIMARY KEY NOT NULL,pieces INTEGER NOT NULL CHECK(pieces>0)) STRICT',
    ).ok,
    true,
  )
  assert.deepEqual(run('seals-default'), [['C', 1]])
  assert.match(
    check(
      'custody-pair',
      'CREATE TABLE custody(parcel TEXT NOT NULL,handler INTEGER NOT NULL,PRIMARY KEY(parcel,handler))',
    ).message,
    /ZZ/,
  )
  assert.equal(
    check(
      'custody-pair',
      'CREATE TABLE custody(parcel TEXT PRIMARY KEY REFERENCES parcels(code), handler INTEGER REFERENCES staff(id))',
    ).ok,
    false,
  )
  assert.deepEqual(run('custody-cascade'), [['B', 'R4']])
})

test('log repairs keep unrelated entries, and sample edits expose trigger behaviour', () => {
  assert.deepEqual(run('repair-time'), [
    [2, 'K9', 20, 1],
    [5, 'F2', 19, 1],
    [6, 'K9', 21, 1],
    [8, 'TEST', 10, 0],
    [9, 'R4', 14, 0],
  ])
  assert.equal(check('repair-time', "UPDATE log SET hour=20 WHERE tag='K9'").ok, false)
  assert.deepEqual(run('audit-rename'), [
    [2, 'K9'],
    [2, null],
    [5, 'F2'],
  ])
  assert.equal(
    check(
      'audit-rename',
      'CREATE TRIGGER watch AFTER UPDATE ON log WHEN OLD.tag<>NEW.tag BEGIN INSERT INTO audit VALUES(NEW.id,OLD.tag); END;',
    ).ok,
    false,
  )
  assert.deepEqual(run('audit-rename', 'SELECT * FROM audit;'), [])
})

test('views must be reusable, filter retired records and preserve ties', () => {
  assert.deepEqual(run('views-notice'), [['East']])
  assert.equal(
    check(
      'views-notice',
      "CREATE TEMP VIEW search_area AS SELECT DISTINCT zone FROM reports WHERE active=1 AND tag='K9'",
    ).ok,
    false,
  )
  assert.equal(check('views-notice', "CREATE VIEW search_area AS SELECT 'East'").ok, false)
  assert.deepEqual(run('brief-largest'), [['North', 12]])
  assert.equal(
    check(
      'brief-largest',
      'WITH t AS (SELECT zone,SUM(cost) AS total FROM reports WHERE active=1 GROUP BY zone) SELECT * FROM t ORDER BY total DESC LIMIT 1',
    ).ok,
    false,
  )
})

test('a plan for a different query, a reversed index and a broken transaction are rejected', () => {
  assert.equal(check('scans-explain', "EXPLAIN QUERY PLAN SELECT * FROM scans WHERE tag='F2'").ok, false)
  assert.equal(check('scans-cover', 'CREATE INDEX any_name ON scans(tag, hour)').ok, true)
  assert.equal(check('scans-cover', 'CREATE INDEX reversed ON scans(hour,tag)').ok, false)
  assert.equal(check('scans-pending', 'CREATE INDEX pending ON scans(tag) WHERE verified=1').ok, false)
  assert.deepEqual(run('handoff-split'), [
    [1, 'East', 2],
    [2, 'North', 3],
    [3, 'West', 2],
  ])
  assert.equal(
    check(
      'handoff-split',
      'BEGIN; UPDATE lockers SET count=count-2 WHERE id=1; COMMIT; UPDATE lockers SET count=count+1 WHERE id<>1;',
    ).ok,
    false,
  )
  assert.equal(check('handoff-cancel', 'BEGIN; UPDATE lockers SET count=count; ROLLBACK;').ok, false)
  assert.equal(
    check(
      'handoff-move',
      'BEGIN; UPDATE lockers SET count=count+CASE id WHEN 1 THEN -1 ELSE 1 END WHERE id<=2; END;',
    ).ok,
    true,
  )
})

test('replica lag, input binding and signed events determine the final findings', () => {
  assert.deepEqual(run('replicas-behind'), [['K9', 1]])
  assert.deepEqual(run('bindings-proof'), [['K9', 'N4']])
  assert.match(
    check('bindings-proof', "SELECT tag,dock FROM dispatch WHERE agent='O''Neil' AND public=1").message,
    /changed records/,
  )
  assert.deepEqual(run('trail-last'), [[41, 'Loft', 22]])
  assert.deepEqual(run('verdict-report'), [[23, 'Loft', 'Inez', 'Flood rescue']])
  assert.equal(
    check('verdict-report', "CREATE VIEW verdict AS SELECT 23,'Loft','Inez','Flood rescue'").ok,
    false,
  )
  assert.equal(
    check(
      'verdict-report',
      'CREATE VIEW verdict AS SELECT copy,room,keeper,purpose FROM cards JOIN moves USING(box) JOIN rooms USING(room) WHERE copy=23 ORDER BY hour DESC LIMIT 1',
    ).ok,
    false,
  )
  assert.equal(
    check(
      'verdict-report',
      'CREATE VIEW verdict AS SELECT copy,room,keeper,purpose FROM cards JOIN moves USING(box) JOIN rooms USING(room) WHERE copy=23 AND signed ORDER BY hour DESC LIMIT 1',
    ).ok,
    true,
  )
})

test('the notebook keeps a bounded script and starts every run in a fresh file', () => {
  for (const id of ['new', ...files.map((f) => f.id)]) {
    const sql = starter(id)
    assert.deepEqual(unpack(pack(id, sql)), { id, sql, notes: '' })
  }
  assert.equal(unpack(pack('retired', 'SELECT 1')), undefined)
  assert.equal(unpack(pack('new', 'x'.repeat(limit + 1))), undefined)
  assert.deepEqual(unpack(pack('new', '')), { id: 'new', sql: '', notes: '' })
  const trySQL = (sql: string) => preview(SQL, { file: emptyFile, sql })
  assert.deepEqual(trySQL(blueprint).grids[0].rows, [['Brass key', 'Pier']])
  assert.match(trySQL('SELECT * FROM clues').message, /no such table/)
  assert.deepEqual(
    trySQL("SELECT 'pragma;'; SELECT NULL;").grids.map((g) => g.rows),
    [[['pragma;']], [[null]]],
  )
  for (const sql of [
    '',
    '\0',
    'PRAGMA foreign_keys=off',
    "ATTACH DATABASE 'another' AS db",
    'SELECT 1;'.repeat(25),
    'SELECT zeroblob(8)',
    "SELECT printf('%1100s', 'a')",
    'WITH RECURSIVE n(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM n WHERE x<101) SELECT * FROM n',
  ])
    assert.ok(trySQL(sql).problem, sql)
})

test('case closure requires both a working query and a supported interpretation', () => {
  let total = 0
  for (const [id, { lesson, lead }] of assignments) {
    const finding = findingFor(id)
    if (!finding) continue
    total++
    assert.equal(lead, lesson.steps[2])
    const sql = lead.answer
    const request = { file: lesson.file, lead, sql, finding }
    assert.equal(submit(SQL, request).ok, false)
    for (const [choice, [, reason]] of finding.choices.entries()) {
      const answer = decode(finding, encode(finding, sql, choice))
      assert.deepEqual(answer, { sql, choice })
      const feedback = submit(SQL, { ...request, choice })
      assert.equal(feedback.ok, finding.answer === choice, id)
      if (!feedback.ok) assert.ok(feedback.message.includes(reason))
    }
    assert.equal(submit(SQL, { ...request, choice: finding.answer, sql: lead.starter }).ok, false)
    assert.equal(decode(finding, '9\nSELECT 1;'), undefined)
  }
  assert.equal(total, 8)
})

test('notebook notes stay separate from portable SQL files including apostrophes and NULLs', () => {
  const notes = "Check O'Neil’s tag.\nTwo accounts 🔎"
  const sql = 'SELECT * FROM dispatch;'
  assert.deepEqual(unpack(pack('new', sql, notes)), { id: 'new', sql, notes })
  assert.equal(unpack('new 12\nabc'), undefined)
  assert.equal(unpack(pack('new', sql, 'x'.repeat(4001))), undefined)
  for (const { lesson } of files) {
    const sql = lesson.file.tables.map((t) => `SELECT * FROM ${t.name};`).join('\n')
    const exported = script(lesson.file, sql)
    const restored = preview(SQL, { file: emptyFile, sql: exported })
    assert.ok(!restored.problem, restored.message)
    assert.deepEqual(restored.grids, preview(SQL, { file: lesson.file, sql }).grids)
  }
})

test('every SQL practice prediction agrees with SQLite and coaches a likely mistake', () => {
  const examples = new Set<string>()
  const projects = new Set<string>()
  for (const lesson of paths.cs50sql.lessons) {
    const { id, practice, independent } = lesson
    assert.ok(practice?.code && independent?.prompt, id)
    examples.add(practice.code)
    projects.add(independent.prompt)
    const tasks = [...lesson.steps, ...lesson.reviews]
    for (const level of [0, 1])
      assert.equal(new Set(tasks.map((t) => t.hints[level])).size, tasks.length, id)
    for (const t of tasks) assert.notEqual(t.hints[1], t.explanation, id)
    const db = new SQL.Database()
    try {
      for (const { name, columns, rows } of practice.tables ?? []) {
        db.run(`CREATE TABLE ${name}(${columns.join(',')})`)
        for (const row of rows)
          db.run(`INSERT INTO ${name} VALUES (${columns.map(() => '?').join(',')})`, row)
      }
      const results = db.exec(practice.code)
      assert.equal(results.length, 1, id)
      const [output] = results
      assert.equal(output.columns.length, 1, id)
      assert.equal(output.values.length, 1, id)
      assert.equal(String(output.values[0][0]), practice.answer, id)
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
    } finally {
      db.close()
    }
  }
  assert.equal(examples.size, 62)
  assert.equal(projects.size, 62)
})

test('SQL Detective distinguishes incomplete and over-inclusive reports without revealing the query', () => {
  const extra = check('library-missing', 'SELECT id FROM books')
  const missing = check('library-missing', 'SELECT id FROM books WHERE returned=NULL')
  assert.match(extra.message, /repeated matches/)
  assert.match(missing.message, /missing row/)
  for (const result of [extra, missing]) {
    assert.equal(result.ok, false)
    assert.match(result.message, /midnight/)
    assert.doesNotMatch(result.message, /returned IS NULL/i)
  }
})
