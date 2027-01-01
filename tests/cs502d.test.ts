import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { unpack, workshop } from '../src/courses/cs502d/draft'
import { drills, labs, studies, weeks } from '../src/courses/cs502d/model'

test('Game Development Studio maps the register to eight projects and one final workshop sequence', () => {
  const rows = readFileSync('docs/curriculum/cs502d.csv', 'utf8').trim().split('\n').slice(1)
  assert.equal(rows.length, 96)
  assert.equal(labs.length, 96)
  assert.equal(drills.size, 672)
  assert.deepEqual(
    weeks.map((w) => studies.filter((s) => s.area === w.area).length),
    [12, 9, 10, 11, 13, 12, 10, 11, 8],
  )
  for (const [i, s] of studies.entries()) {
    assert.ok(rows[i].startsWith(`"${i + 1}","${s.id}",`))
    for (const text of [s.title, s.concepts, s.guide, s.apply, s.check, ...s.reviews, s.project_url])
      assert.ok(text && rows[i].includes(`"${text.replaceAll('"', '""')}"`), s.id)
  }
})
test('All 2D decisions accept the intended answer and reject each flipped choice', () => {
  for (const l of labs) {
    assert.equal(l.trials.length, 7)
    assert.deepEqual(
      l.trials.slice(3).map((t) => t.prompt),
      l.reviews.map((q, i) => (i === 1 ? 'Which observation supports the design goal?' : q)),
    )
    for (const t of l.trials) {
      const e = t.exercise
      assert.ok(e.check)
      assert.ok(e.valid(e.example) && e.valid('') && !e.valid('null'))
      assert.ok(!e.check('').ok && e.check(e.example).ok)
      for (const [j, g] of t.groups.entries()) {
        assert.equal(new Set(g).size, 2, l.id)
        const values = JSON.parse(e.example)
        values[j] = g.find((x) => x !== values[j])
        assert.ok(!e.check(JSON.stringify(values)).ok, l.id)
      }
    }
  }
})

import { blank, initial } from '../src/courses/cs502d/draft'
import goals from '../src/courses/cs502d/goals'

test('Arcade preserves project work and rejects invalid scene settings', () => {
  assert.equal(goals.length, 9)
  assert.equal(new Set(goals.flat().map((g) => g.id)).size, 37)
  assert.deepEqual(unpack(workshop.starter), blank)
  const game = initial(0)
  const save = { ...blank, games: { [studies[0].area]: game } }
  assert.deepEqual(unpack(JSON.stringify(save)), save)
  game.tiles.push(-1)
  assert.ok(!workshop.valid(JSON.stringify(save)))
})
