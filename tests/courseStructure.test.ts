import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { summaryLinks } from '../src/app/summaryAction'
import { paths } from '../src/curriculum'
import { foundations } from '../src/curriculum/foundations'
import { courses, lessonOwner } from '../src/curriculum/fullCourses'

const counts = {
  cs50x: 110,
  cs50p: 80,
  cs50sql: 62,
  cs50w: 88,
  cs50ai: 96,
  cs50cyber: 84,
  cs50r: 88,
  cs50s: 80,
  cs502d: 96,
}
for (const [id, count] of Object.entries(counts)) {
  test(id + ' follows the shared learning path and project structure', { skip: !paths[id] }, () => {
    const c = courses[id]
    const { lessons, knownConcepts, areas, after } = paths[id]
    assert.equal(c.layout, 'outline')
    assert.ok(c.title && c.intro && c.labels?.duration && c.labels.explore)
    assert.ok(
      c.labels.reviewTitle &&
        c.labels.reviewAction &&
        c.labels.completionTitle &&
        c.labels.completionPrompt,
    )
    assert.equal(c.tools?.find((t) => t.id === 'source')?.href, c.source)
    assert.ok(c.completion && c.completion.href.startsWith('#/'))
    assert.equal(lessons.length, count)
    assert.equal(lessons[0].id, c.first)
    assert.deepEqual(
      lessons.map((t) => t.id),
      knownConcepts.map((t) => t.id),
    )
    assert.deepEqual(
      [...new Set(knownConcepts.map((t) => t.area))],
      areas.map((a) => a.id),
    )
    for (const [i, l] of lessons.entries()) {
      assert.equal(lessonOwner(l.id), id)
      assert.equal(after(l.id)?.id, lessons[i + 1]?.id)
      assert.match(l.steps.map((t) => t.role).join(' '), /^explore (guide )+challenge$/, l.id)
      assert.ok(l.reviews.length >= 4 && l.reviews.every((t) => t.role === 'review'), l.id)
      assert.ok(l.deeper && l.bridge && l.takeaway && l.independent?.title && l.independent.prompt, l.id)
      assert.ok(summaryLinks(id, l.id, false).action?.href.startsWith('#/'), l.id)
    }
    assert.equal(summaryLinks(id, lessons[count - 1].id, true).action?.href, c.completion.href)
  })
}
test('foundation practice stays the same after the full catalogue arrives', () => {
  for (const l of foundations.lessons)
    assert.deepEqual(l.independent, paths.cs50x.byId.get(l.id)?.independent)
})
