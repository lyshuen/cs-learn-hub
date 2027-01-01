import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { labs, studies, weeks, drills, script } from '../src/courses/cs50r/model'
import { cases, compare, investigation, local } from '../src/courses/cs50r/practice'
import { bundle } from '../src/courses/cs50r/portfolio'
import { blank, inspect, unpack, workshop } from '../src/courses/cs50r/draft'
test('Studio follows the complete CS50R register and all review options are distinct', () => {
  const rows = readFileSync('docs/curriculum/cs50r.csv', 'utf8').trim().split('\n').slice(1)
  assert.equal(rows.length, 88)
  assert.deepEqual(
    weeks.map((w) => studies.filter((s) => s.area === w.area).length),
    [16, 12, 12, 14, 12, 10, 6, 6],
  )
  assert.equal(drills.size, 616)
  assert.equal(new Set(studies.flatMap((s) => s.problem_urls.split(' | ').filter(Boolean))).size, 15)
  assert.equal(studies.filter((s) => s.short_url).length, 6)
  for (const [i, l] of labs.entries()) {
    assert.ok(rows[i].startsWith('"' + (i + 1) + '","' + l.id + '",'))
    assert.equal(l.trials.length, 7)
    for (const t of l.trials) {
      const e = t.exercise
      assert.ok(e.check)
      assert.ok(e.valid(e.example) && e.valid('') && !e.valid('null'))
      assert.ok(!e.check('').ok && e.check(e.example).ok)
      for (const [j, g] of t.groups.entries()) {
        assert.equal(new Set(g).size, 2, l.id)
        const values = JSON.parse(e.example)
        values[j] = g.find((x) => x !== values[j])
        assert.ok(!e.check(JSON.stringify(values)).ok)
      }
    }
  }
})
test('Each investigation includes a separate fixture, check and native route', () => {
  assert.equal(Object.keys(cases).length, 12)
  for (const s of studies) {
    const entry = investigation(s)
    assert.equal(!!entry, ['Build', 'Audit'].includes(s.stage))
    assert.ok(!script(s).includes('___'))
    assert.ok(local(s, script(s)).includes(s.apply))
    if (entry) {
      assert.match(entry.code, /read.csv/)
      assert.ok(compare(s, entry.code, entry.expected).includes(entry.expected))
    }
  }
})
test('Portfolio keeps only named files and small per-lesson drafts', () => {
  assert.deepEqual(unpack(workshop.starter), blank)
  for (const patch of [
    { files: {} },
    { files: { ...blank.files, '../x': 'bad' } },
    { selected: 'missing' },
    { scripts: { 'cs50r-input': 42 } },
    { notes: { 'cs50r-input': 'x'.repeat(20000) } },
  ])
    assert.equal(unpack(JSON.stringify({ ...blank, ...patch })), undefined)
  assert.ok(!inspect(blank.files).every(([ok]) => ok))
  const tree = bundle({
    ...blank,
    scripts: { 'cs50r-calls': 'round(2.7)' },
    notes: { 'cs50r-input': 'leading zero' },
  })
  assert.match(tree['analysis/cs50r-calls.R'], /round\(2.7\)/)
  assert.match(tree['notebook.md'], /leading zero/)
  assert.equal(Object.keys(tree).filter((k) => k.endsWith('.csv')).length, 12)
  assert.ok(tree['harbour/man/report.Rd'].includes('\\examples'))
})
