import test from 'node:test'
import assert from 'node:assert/strict'
import { foundations } from '../src/curriculum/foundations'
import { actions, lessons } from '../src/curriculum'
import { emptyBook } from '../src/progress/book'
import { example } from '../src/engine/author'

test('the same foundation book works with either download and with every checked answer', () => {
  for (const lesson of foundations.lessons) {
    let b = emptyBook()
    for (const task of lesson.steps) {
      const action = { type: 'edit' as const, answer: example(task) }
      b = foundations.actions.apply(b, lesson, action, 100)
      assert.deepEqual(actions.parseBook(JSON.stringify(b), lessons), b)
      const checked = foundations.actions.apply(b, lesson, { type: 'check' }, 101)
      assert.deepEqual(actions.apply(b, lesson, { type: 'check' }, 101), checked)
      assert.ok(checked.runs[lesson.id].feedback?.ok)
      b = actions.apply(checked, lesson, { type: 'next' }, 102)
    }
    assert.equal(b.runs[lesson.id].complete, true)
  }
})
test('full-course validation rejects an invalid later draft even if the entry catalogue deferred it', () => {
  const tree = lessons.find((l) => l.id === 'trees')
  if (!tree) throw new Error('missing tree')
  const b = actions.apply(emptyBook(), tree, { type: 'edit', answer: 'unknown' }, 123)
  const parsed = foundations.actions.parseBook(JSON.stringify(b), foundations.lessons)
  assert.deepEqual(parsed, b)
  assert.throws(() => actions.upgrade(parsed, lessons), /draft/)
})

test('the compact path names the same lessons, prerequisites and next step as the full one', async () => {
  const full = await import('../src/curriculum')
  assert.equal(foundations.lessons.length, 6)
  assert.deepEqual(foundations.knownConcepts, full.knownConcepts.slice(0, 6))
  for (const lesson of foundations.lessons) {
    assert.deepEqual(foundations.after(lesson.id), full.after(lesson.id))
  }
  assert.equal(foundations.after('conditions')?.id, 'cs50x-encoding')
})
