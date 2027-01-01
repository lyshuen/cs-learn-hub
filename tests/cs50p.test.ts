import { test } from 'node:test'
import assert from 'node:assert/strict'
import { after, actions, lessons, paths, byId } from '../src/curriculum'
import { lessonCourse } from '../src/curriculum/courses'
import { foundations } from '../src/curriculum/foundations'
import { courseRoute, firstVisit, restoredLink, resumeLink } from '../src/app/courseRoute'
import { latestDraft } from '../src/app/Course'
import { backupContents } from '../src/app/RestoreFile'
import { returning } from '../src/progress/navigation'
import { emptyBook } from '../src/progress/book'
import { hasWork } from '../src/progress/storage'
import { example } from '../src/engine/author'
import { workshopExample, starters } from '../src/engine/python/examples'
import { limits, validPythonEntry } from '../src/engine/python/draft'

const { cs50x, cs50p } = paths
const variables = cs50p.lessons[0]
const first = variables.steps[0]
const functions = cs50p.byId.get('p-functions') ?? assert.fail('Missing functions lesson')

test('two complete paths with no crossover at the end of CS50x, including old Python IDs', () => {
  assert.equal(cs50x.lessons.length, 110)
  assert.equal(cs50p.lessons.length, 80)
  assert.equal(cs50p.lessons.at(-1)?.id, 'p-capstone-handoff')
  assert.equal(variables.id, 'p-variables')
  for (const id of ['py-input', 'py-loop', 'py-data']) assert.ok(cs50x.byId.has(id))
  for (const [course, path] of Object.entries(paths)) {
    assert.equal(path.knownConcepts.length, path.lessons.length)
    for (const [i, lesson] of path.lessons.entries()) {
      assert.equal(lessonCourse(lesson.id), course)
      assert.equal(path.knownConcepts[i].id, lesson.id)
      assert.equal(after(lesson.id)?.id, path.lessons[i + 1]?.id)
      assert.equal(path.after(lesson.id)?.id, path.lessons[i + 1]?.id)
    }
  }
  assert.deepEqual(
    [...new Set(cs50p.knownConcepts.map((c) => c.area))].map(
      (area) => cs50p.knownConcepts.filter((c) => c.area === area).length,
    ),
    [8, 6, 10, 6, 8, 7, 7, 6, 8, 8, 6],
  )
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
  assert.deepEqual(
    [...cs50x.byId.keys(), ...cs50p.byId.keys()],
    lessons.filter((l) => ['cs50x', 'cs50p'].includes(lessonCourse(l.id))).map((l) => l.id),
  )
})

test('course links use an explicit prefix for shared pages and an unambiguous ID for lessons', () => {
  for (const hash of [
    '#/home',
    '#/explore',
    '#/review',
    '#/studio',
    '#/learn/py-loop',
    '#/author/py-data',
    '#/practice/py-input',
    '#/review/py-input/1',
  ])
    assert.equal(courseRoute(hash, variables.id).course, 'cs50x', hash)
  for (const hash of [
    '#/cs50p',
    '#/cs50p/explore/p3',
    '#/cs50p/data',
    '#/cs50p/review',
    '#/cs50p/workshop/project',
    '#/learn/p-files',
    '#/author/p-variables/boat',
    '#/review/p-retry/4',
    '#/practice/p-regex',
  ])
    assert.equal(courseRoute(hash, 'bits').course, 'cs50p', hash)
  assert.equal(courseRoute('#/cs50p').page, 'home')
  assert.equal(courseRoute('#/cs50p/review').id, undefined)
  assert.equal(courseRoute('#/cs50p/workshop/p-project/ferry').taskId, 'ferry')
  assert.equal(courseRoute('#/', variables.id).course, 'cs50p')
  assert.equal(courseRoute('').course, 'cs50x')
})

test('the old saved book, the opening lessons and the combined catalogue agree about both courses', () => {
  const initial = actions.apply(emptyBook(), cs50x.lessons[0], { type: 'edit', answer: '1000' }, 1)
  assert.equal(resumeLink('cs50p', initial), '#/learn/p-variables')
  const working = actions.apply(initial, variables, { type: 'edit', answer: example(first) }, 2)
  assert.equal(resumeLink('cs50x', working), '#/learn/bits')
  assert.equal(resumeLink('cs50p', working), '#/learn/p-variables')
  const review = actions.apply(working, variables, { type: 'start' }, 3, 'review')
  const back = actions.apply(review, cs50x.lessons[0], { type: 'hint' }, 4)
  assert.equal(resumeLink('cs50p', back), '#/practice/p-variables')
  assert.deepEqual(back.runs[variables.id], working.runs[variables.id])
  assert.deepEqual(back.reviews, review.reviews)
  assert.deepEqual(actions.parseBook(JSON.stringify(initial), lessons), initial)
  const checked = foundations.actions.parseBook(JSON.stringify(back), foundations.lessons)
  assert.deepEqual(actions.upgrade(checked, lessons), back)
})

test('lesson copies need a correct submission for this task version', () => {
  const started = actions.apply(emptyBook(), variables, { type: 'check' }, 1)
  assert.equal(workshopExample(started, variables, first), undefined)
  const edited = actions.apply(started, variables, { type: 'edit', answer: example(first) }, 2)
  assert.equal(workshopExample(edited, variables, first), undefined)
  const solved = actions.apply(edited, variables, { type: 'check' }, 3)
  assert.equal(workshopExample(solved, variables, first)?.code, 'boat = "Orca"\nprint(boat)\n')
  assert.equal(workshopExample(solved, variables, { ...first, version: 2 }), undefined)
  assert.equal(workshopExample(solved, variables, variables.steps[1]), undefined)
})

test('a retired lesson stays in an old backup without trapping the learner on a missing page', () => {
  const current = actions.apply(emptyBook(), functions, { type: 'hint' }, 10)
  const retired = { ...current.runs['p-functions'], conceptId: 'p-retired', updated: 11 }
  const old = actions.parseBook(
    JSON.stringify({
      ...current,
      reviews: { 'p-retired': retired },
      last: 'p-retired',
      lastMode: 'review',
    }),
    lessons,
  )
  assert.deepEqual(old.reviews?.['p-retired'], retired)
  assert.equal(resumeLink('cs50p', old, byId), '#/learn/p-functions')
  assert.equal(restoredLink(old, byId), '#/learn/p-functions')
  assert.equal(firstVisit(old, byId).last, 'p-functions')
  assert.equal(firstVisit(old, byId).mode, 'learn')
  const mixed = actions.apply(old, cs50x.lessons[0], { type: 'hint' }, 12)
  assert.equal(resumeLink('cs50p', mixed, byId), '#/learn/p-functions')
  assert.equal(restoredLink(mixed, byId), '#/learn/bits')
  assert.deepEqual(mixed.reviews?.['p-retired'], retired)
})

test('recovery resumes the most recent readable draft and keeps lesson and review modes together', () => {
  let book = actions.apply(emptyBook(), cs50x.lessons[0], { type: 'start' }, 100)
  book = actions.apply(book, functions, { type: 'hint' }, 200)
  book = actions.apply(book, variables, { type: 'start' }, 300, 'review')
  const bad = {
    ...book,
    reviews: { [variables.id]: { ...book.reviews?.[variables.id], answer: 'broken' } },
  }
  const recovered = actions.readBook(JSON.stringify(bad), lessons)
  assert.equal(recovered.issue, 'invalid')
  assert.equal(recovered.book.last, undefined)
  assert.equal(firstVisit(recovered.book, byId).last, 'p-functions')
  assert.equal(restoredLink(recovered.book, byId), '#/learn/p-functions')
  const tied = actions.apply(recovered.book, functions, { type: 'start' }, 200, 'review')
  assert.equal(latestDraft(tied, cs50p.byId), tied.reviews?.['p-functions'])
  assert.equal(resumeLink('cs50p', tied, byId), '#/practice/p-functions')
})

test('the return prompt follows the selected course across attempts, stops and drafts', () => {
  const then = 10
  const now = then + 31 * 60 * 1000
  let book = actions.apply(emptyBook(), variables, { type: 'check' }, then)
  book = actions.apply(book, cs50x.lessons[0], { type: 'check' }, now)
  assert.equal(returning(book, now, 'cs50p'), true)
  assert.equal(returning(book, now, 'cs50x'), false)
  assert.equal(returning({ ...book, runs: {} }, now, 'cs50p'), true)
  assert.equal(
    returning(
      { ...book, runs: {}, stops: [{ conceptId: variables.id, mode: 'learn', at: now }] },
      now,
      'cs50p',
    ),
    false,
  )
})

test('an isolated prior-use record in a damaged backup still prevents fresh credit', () => {
  const task = variables.reviews[0]
  const priorUse = [{ conceptId: variables.id, taskId: task.id, version: task.version, started: 1 }]
  const raw = JSON.stringify({ ...emptyBook(), priorUse, reviews: { [variables.id]: null } })
  const recovered = actions.readBook(raw, lessons)
  assert.equal(recovered.issue, 'invalid')
  assert.ok(hasWork(recovered.book))
  assert.match(backupContents(recovered.book), /1 prior task record/)
  const start = actions.apply(
    recovered.book,
    variables,
    { type: 'start', reviewId: task.id },
    2,
    'review',
  )
  const edited = actions.apply(start, variables, { type: 'edit', answer: example(task) }, 3, 'review')
  const checked = actions.apply(edited, variables, { type: 'check' }, 4, 'review')
  assert.equal(checked.attempts[0].ok, true)
  assert.equal(checked.attempts[0].independent, false)
})

test('restoring a creation alone offers a direct link to the saved work', () => {
  assert.equal(restoredLink(emptyBook()), undefined)
  assert.equal(
    restoredLink({ ...emptyBook(), python: { project: starters.project.draft } }),
    '#/cs50p/workshop/project',
  )
  assert.equal(restoredLink({ ...emptyBook(), postcard: '1'.repeat(25) }), '#/lab')
  assert.equal(restoredLink({ ...emptyBook(), pattern: { rule: 'x' } }), '#/patterns')
  assert.equal(
    restoredLink({ ...emptyBook(), last: 'p-files', lastMode: 'review' }),
    '#/practice/p-files',
  )
})

test('recovery drops a damaged Python draft and preserves other work', () => {
  const safe = {
    ...emptyBook(),
    python: { project: starters.project.draft, 'p-variables/boat': starters.board.draft },
  }
  assert.ok(hasWork(safe))
  assert.deepEqual(actions.parseBook(JSON.stringify(safe), lessons), safe)
  for (const [field, max] of Object.entries(limits)) {
    const bad = { ...starters.board.draft, [field]: 'x'.repeat(max + 1) }
    const raw = JSON.stringify({ ...safe, python: { ...safe.python, blank: bad } })
    assert.throws(() => actions.parseBook(raw, lessons))
    const recovery = actions.readBook(raw, lessons)
    assert.equal(recovery.issue, 'invalid')
    assert.deepEqual(recovery.book, safe)
  }
  for (const key of ['../p-test', 'cs50p', 'constructor', '__proto__', 'p-files/story/1', 'bits/boat'])
    assert.equal(validPythonEntry([key, starters.board.draft]), false)
})
