import { test } from 'node:test'
import assert from 'node:assert/strict'
import { actions, byId, knownConcepts, lessons, paths } from '../src/curriculum'
import { findLessons, questionFor } from '../src/curriculum/questions'
import { emptyBook } from '../src/progress/book'

test('every invitation is distinct, searchable and tied to a published question', () => {
  const questions = knownConcepts.map((c) => questionFor(c.id))
  assert.equal(new Set(questions).size, lessons.length)
  for (const [i, q] of questions.entries()) {
    assert.match(q, /\?$/)
    assert.ok(q.length <= 78, q)
    assert.ok(findLessons(knownConcepts, byId, emptyBook(), { query: q }).includes(knownConcepts[i]))
  }
})

test('search accepts ordinary terms, limits a phrase to a subject and leaves work alone', () => {
  const { byId, knownConcepts } = paths.cs50x
  const book = actions.apply(emptyBook(), lessons[0], { type: 'edit', answer: '1000' }, 123)
  const ids = (query: string, area = '', show = '') =>
    findLessons(knownConcepts, byId, book, { query, area, show }).map((c) => c.id)
  assert.deepEqual(
    ids(' C '),
    knownConcepts.filter((c) => c.area === '1' || /\bC\b/.test(c.outcome)).map((c) => c.id),
  )
  assert.deepEqual(ids('  LOOP   python '), ['py-loop'])
  assert.deepEqual(
    ids('Week 7'),
    knownConcepts.filter((c) => c.area === '7').map((c) => c.id),
  )
  assert.deepEqual(
    ids('AI'),
    knownConcepts.filter((c) => c.area === 'ai').map((c) => c.id),
  )
  assert.deepEqual(ids('  ', '', 'started'), ['bits'])
  assert.deepEqual(ids('  ', '', 'complete'), [])
  assert.deepEqual(ids('  ', '', 'short'), [
    'bits',
    'codes',
    'pixels',
    'events',
    'loops',
    'conditions',
    'c-values',
    'arrays',
  ])
  assert.deepEqual(ids('sql', '0'), [])
  assert.ok(ids('function', '1').includes('functions'))
  assert.ok(ids('pointer').includes('addresses'))
  assert.ok(ids('Python', '6', 'new').includes('py-loop'))
  assert.ok(!ids('', '', 'new').includes('bits'))
  assert.equal(book.runs.bits.answer, '1000')
})

test('the Python catalogue supports subjects, week numbers and Python vocabulary', () => {
  const { knownConcepts, byId } = paths.cs50p
  const results = (query: string, area = '') =>
    findLessons(knownConcepts, byId, emptyBook(), { query, area }).map((c) => c.id)
  assert.deepEqual(results('week 7'), [
    'p-regex',
    'p-full-field',
    'p-groups',
    'p-captures',
    'p-validators',
    'p-shelf',
  ])
  assert.deepEqual(results('csv', 'p6'), ['p-csv', 'p-roundtrip'])
  assert.ok(results('yield').includes('p-generators'))
  assert.deepEqual(
    results('CS50P Python'),
    knownConcepts.map((c) => c.id),
  )
  assert.deepEqual(results('Python', '6'), [])
})

test('a recorded finish survives loss of a draft and can coexist with a replay', () => {
  const filters = (b: ReturnType<typeof emptyBook>) =>
    ['new', 'started', 'complete'].map((show) =>
      findLessons(knownConcepts, byId, b, { show }).some((c) => c.id === 'bits'),
    )
  const b = emptyBook()
  b.stops = [{ conceptId: 'bits', mode: 'learn', at: 100 }]
  assert.deepEqual(filters(b), [false, false, true])
  const unfinished = actions.apply(emptyBook(), lessons[0], { type: 'check' }, 102)
  const lost = { ...unfinished, runs: {} }
  assert.deepEqual(filters(lost), [false, true, false])
  assert.deepEqual(filters({ ...unfinished, stops: b.stops }), [false, true, true])
})
