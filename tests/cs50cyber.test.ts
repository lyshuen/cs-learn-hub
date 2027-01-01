import { test } from 'node:test'
import assert from 'node:assert/strict'
import { labs, drills, studies, weeks } from '../src/courses/cs50cyber/model'
import { instrument, observe } from '../src/courses/cs50cyber/boards'
import { packet } from '../src/courses/cs50cyber/cases'
import { blank, checks, exportText, sandbox, unpack } from '../src/courses/cs50cyber/draft'
test('Cyber Defense Lab registers all independent cases and review trials', () => {
  assert.deepEqual(
    weeks.map((w) => w.length),
    [14, 16, 18, 18, 12, 6],
  )
  assert.equal(drills.size, 588)
  assert.equal(studies.filter((x) => packet(x.id)).length, 10)
  for (const w of weeks.slice(0, 5)) {
    const [a, b] = w.slice(-2)
    assert.equal(a.project, b.project)
    assert.ok(b.requires.split(' ').includes(a.id))
    assert.notDeepEqual(packet(a.id), packet(b.id))
  }
  for (const l of labs) {
    assert.equal(l.trials.length, 7)
    for (const [i, t] of l.trials.entries()) {
      const e = t.exercise
      assert.equal(t.groups.length, i === 2 ? 2 : 1)
      assert.ok(e.valid(e.starter) && e.valid(e.example))
      assert.ok(!e.valid('other'))
      assert.ok(e.check)
      for (const x of ['', ...t.groups[0]])
        for (const y of ['', ...(t.groups[1] ?? [])]) {
          const s: string = t.groups.length === 1 ? x : [x, y].join('|')
          assert.ok(e.valid(s))
          const alternative =
            l.id === 'cs50cyber-reopen' &&
            i === 2 &&
            s === 'Wait for full service|No accessible refund alternative for this shift'
          assert.equal(e.check(s).ok, s === e.example || alternative, l.id)
        }
    }
  }
})
test('All 19 instruments replay their eight configurations and respond to each condition', () => {
  const boards = new Set(studies.map((x) => instrument(x.id)))
  assert.equal(boards.size, 19)
  for (const b of boards) {
    const traces = Array.from({ length: 8 }, (_, n) => observe(b, n))
    for (const [n, row] of traces.entries()) {
      assert.equal(row.length, 3)
      assert.deepEqual(observe(b, n), row)
    }
    for (const mask of [1, 2, 4])
      assert.ok(
        traces.some((row, i) => row.join() !== traces[i ^ mask].join()),
        b.name,
      )
  }
  assert.match(observe(instrument('cs50cyber-reopen'), 5)[2], /ready/)
  assert.match(observe(instrument('cs50cyber-reopen'), 7)[2], /Hold/)
})
test('Notebook is bounded, scoped by ID and rejects malformed imports', () => {
  assert.deepEqual(unpack(sandbox.starter), blank)
  for (const diff of [
    { tab: 4 },
    { selected: 'cs50ai-agent' },
    { unexpected: 1 },
    { notes: { wrong: [] } },
    { states: { [blank.selected]: 8 } },
    { report: [] },
    { states: [] },
    { version: 2 },
  ])
    assert.ok(!sandbox.valid(JSON.stringify({ ...blank, ...diff })))
  assert.ok(!sandbox.valid(' '.repeat(20001)))
  assert.ok(!sandbox.valid('{'))
  const data = {
    ...blank,
    notes: { [blank.selected]: ['first', 'second', 'third'] },
    states: { [blank.selected]: 3 },
  }
  assert.match(exportText(data), /first/)
  assert.deepEqual(unpack(JSON.stringify(data)), data)
})
test('Briefing date window changes in January 2027 and duration includes both endpoints', () => {
  const r = blank.report.slice()
  r[1] = '2025-12-31'
  r[2] = '2026-12-31'
  assert.ok(checks(r)[0][0] && checks(r)[1][0])
  r[2] = '2027-01-01'
  r[1] = '2026-01-01'
  assert.ok(!checks(r)[0][0] && !checks(r)[1][0])
  r[1] = '2026-01-02'
  r[3] = 'CVE-2026-12345'
  assert.ok(checks(r)[0][0] && checks(r)[1][0])
  for (const value of ['2026-02-30', '2028-01-01', '']) {
    r[1] = value
    assert.ok(!checks(r)[0][0])
  }
  for (const value of [6, 7, 10, 11]) {
    r[11] = String(value)
    assert.equal(checks(r)[3][0], value === 7 || value === 10)
  }
})
