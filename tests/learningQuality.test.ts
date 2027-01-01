import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { paths } from '../src/curriculum'
import { station } from '../src/curriculum/field'
import { signals } from '../src/curriculum/field/signals'
import { foundations } from '../src/curriculum/foundations'
import { labUnit } from '../src/curriculum/lab'
import { task } from '../src/curriculum/task'
import { checkPractice } from '../src/engine/practice'

test('recaps never append the last review explanation to challenge feedback', () => {
  for (const path of Object.values(paths)) {
    for (const l of path.lessons) {
      const challenge = l.steps.find((t) => t.role === 'challenge')
      assert.notEqual(l.deeper, `${challenge?.explanation} ${l.reviews.at(-1)?.explanation}`, l.id)
    }
  }
})

test('generated lab recap is independent of unseen review feedback and supports an authored example', () => {
  const lab = signals[0]
  const build = (deeper?: string) =>
    labUnit('cs50x', 'field', {
      ...lab,
      deeper,
      trials: lab.trials.map((t, i) => (i < 3 ? t : { ...t, why: 'Hidden review feedback' })),
    }).lesson
  assert.doesNotMatch(build().deeper, /Hidden review feedback/)
  assert.equal(build('Fresh example').deeper, 'Fresh example')
})

test('worked answers appear once and a numeric prefix is never mistaken for the whole answer', () => {
  const base = paths.cs50x.lessons[0].steps[0]
  const solution = (worked: string, explain: string) =>
    task({ ...base, hint: 'Look', guide: 'Compare', worked, explain }).hints[2]
  assert.equal(solution('North', 'North — The pier is above us.'), 'North — The pier is above us.')
  assert.equal(solution('North', 'North. The pier is above us.'), 'North. The pier is above us.')
  assert.equal(solution('1', '1.5 rounds up.'), '1 1.5 rounds up.')
  assert.equal(solution('2', '20 divided by ten.'), '2 20 divided by ten.')
})

test('each early CS50x field activity has its own hint and guide', () => {
  for (const lab of signals) {
    const l = paths.cs50x.lessons.find((x) => x.id === lab.id)
    assert.ok(l)
    assert.equal(l.deeper, lab.deeper)
    const tasks = [...l.steps, ...l.reviews]
    for (const level of [0, 1])
      assert.equal(new Set(tasks.map((t) => t.hints[level])).size, tasks.length, l.id)
  }
})

test('every CS50x lesson offers a correctable smaller example and an independent task', () => {
  const prompts = new Set<string>()
  for (const l of paths.cs50x.lessons) {
    const p = l.practice
    assert.ok(p, l.id)
    assert.equal(l.steps[1].role, 'guide')
    assert.ok(l.steps.some((t) => t.role === 'challenge'))
    assert.ok(l.independent?.prompt && !l.independent.prompt.includes('Create a new example.'), l.id)
    assert.ok(!prompts.has(p.prompt), l.id)
    prompts.add(p.prompt)
    assert.deepEqual(checkPractice(p, p.misconception), { ok: false, message: p.feedback }, l.id)
    assert.deepEqual(checkPractice(p, p.answer), { ok: true, message: p.reason }, l.id)
    assert.equal(checkPractice(p, ' ').ok, false)
    assert.equal(checkPractice(p, '?').message, p.cue)
    const tasks = [...l.steps, ...l.reviews]
    assert.equal(new Set(tasks.map((t) => t.hints[0])).size, tasks.length, l.id)
  }
  for (const l of foundations.lessons) assert.deepEqual(l.practice, paths.cs50x.byId.get(l.id)?.practice)
})
test('practice preserves formatting where significant and handles near misses', () => {
  const item = (id: string) => {
    const p = paths.cs50x.byId.get(id)?.practice
    assert.ok(p)
    return p
  }
  assert.equal(checkPractice(item('cs50x-formats'), '3.5').ok, false)
  assert.equal(checkPractice(item('cs50x-checkpoint'), 'bay').ok, false)
  assert.equal(checkPractice(item('cs50x-division'), '−4').ok, true)
  assert.equal(checkPractice(item('examples'), ' Blue ').ok, true)
  assert.match(checkPractice(item('bits'), '9').message, /one too low/)
})
test('panel and sequence feedback preserve work that was already correct', () => {
  const interval = station('cs50x-interval-try').exercise
  assert.ok(interval.check)
  assert.match(interval.check('5\n7').message, /Keep.*Next low index.*Next high index/)
  const build = station('cs50x-build-try').exercise
  assert.ok(build.check)
  assert.match(build.check('Save dock.c\nRead greeting').message, /Save dock.c.*step 2/)
})
