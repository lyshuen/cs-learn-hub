import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { compile } from '../src/courses/cs50s/blocks'
import { unpack, workshop } from '../src/courses/cs50s/draft'
import { drills, labs, studies, weeks } from '../src/courses/cs50s/model'
import { starter } from '../src/courses/cs50s/starters'

test('Creative Coding Studio maps the register to nine projects and one final workshop sequence', () => {
  const rows = readFileSync('docs/curriculum/cs50s.csv', 'utf8').trim().split('\n').slice(1)
  assert.equal(rows.length, 80)
  assert.equal(labs.length, 80)
  assert.equal(drills.size, 560)
  assert.deepEqual(
    weeks.map((w) => studies.filter((s) => s.area === w.area).length),
    [6, 8, 8, 8, 9, 9, 9, 8, 9, 6],
  )
  assert.deepEqual(
    studies.slice(74).map((s) => s.stage),
    Array(6).fill('Workshop'),
  )
  for (const [i, s] of studies.entries()) {
    assert.ok(rows[i].startsWith(`"${i + 1}","${s.id}",`))
    for (const text of [s.title, s.concepts, s.guide, s.apply, s.check, ...s.reviews, s.project_url])
      assert.ok(text && rows[i].includes(`"${text.replaceAll('"', '""')}"`), `${s.id} · ${text}`)
    const project = s.week === 'final' ? '9' : s.week
    assert.equal(s.project_url, `https://cs50.harvard.edu/scratch/projects/${project}/`)
  }
  for (const stage of ['Build', 'Debug']) {
    assert.deepEqual(
      studies.filter((s) => s.stage === stage).map((s) => s.official_project),
      ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    )
  }
})
test('All Scratch decisions accept the intended answer and reject each flipped choice', () => {
  for (const l of labs) {
    assert.equal(l.trials.length, 7)
    assert.deepEqual(
      l.trials.slice(3).map((t) => t.prompt),
      l.reviews,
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

test('All lesson starters restore and compile without mutating the draft or sharing edits', () => {
  for (let i = 1; i <= 80; i++) {
    const project = starter(i)
    const serialized = JSON.stringify(project)
    assert.deepEqual(unpack(serialized), project, `restore ${i}`)
    const { targets } = compile(project)
    assert.equal(targets.length, project.actors.length)
    for (const [index, target] of targets.entries()) {
      assert.equal(target.isStage, index === 0)
      assert.equal(target.name, project.actors[index].name)
      assert.ok(target.costumes.length > 0)
      const seen = new Set<string>()
      function visit(id: string, parent: string | null) {
        assert.ok(!seen.has(id), `duplicate or cyclic block ${id} in ${i}`)
        seen.add(id)
        const block = target.blocks[id]
        assert.ok(block?.opcode, `missing block ${id} in ${i}`)
        assert.equal(block.parent, parent)
        assert.equal(block.topLevel, parent === null)
        if (block.next !== null) visit(block.next, id)
        for (const input of Object.values(block.inputs))
          for (const child of input.slice(1)) if (typeof child === 'string') visit(child, id)
      }
      for (const [id, block] of Object.entries(target.blocks)) if (block.topLevel) visit(id, null)
      assert.equal(seen.size, Object.keys(target.blocks).length, `orphaned blocks in ${i}`)
    }
    assert.equal(JSON.stringify(project), serialized)
    project.actors[0].name = 'Changed'
    assert.equal(JSON.stringify(starter(i)), serialized)
  }
})

test('Invalid shapes, oversized drafts and unknown opcodes stay out of Scratch execution', () => {
  assert.ok(workshop.valid(workshop.starter))
  const project = starter(1)
  const actor = project.actors[1]
  for (const patch of [
    { notes: 'x'.repeat(20001) },
    { actors: [] },
    { actors: [project.actors[0], { ...actor, blocks: [['unknown', '']] }] },
    { actors: [project.actors[0], { ...actor, x: null }] },
    { actors: [project.actors[0], { ...actor, shape: -1 }] },
  ])
    assert.equal(workshop.valid(JSON.stringify({ ...project, ...patch })), false)
})

test('Editable incomplete stacks are safe to save and must be closed before running', () => {
  const project = starter(1)
  project.actors[1].blocks = [
    ['flag', ''],
    ['repeat', '2'],
    ['if', 'score > 0'],
    ['say', 'Hello'],
    ['end', ''],
  ]
  assert.ok(workshop.valid(JSON.stringify(project)))
  assert.throws(() => compile(project), /end/i)
  project.actors[1].blocks.push(['end', ''])
  const blocks = compile(project).targets[1].blocks
  const loop = Object.values(blocks).find((b) => b.opcode === 'control_repeat')
  assert.ok(loop)
  const branch = blocks[String(loop.inputs.SUBSTACK[1])]
  assert.equal(branch.opcode, 'control_if')
  assert.equal(blocks[String(branch.inputs.SUBSTACK[1])].opcode, 'looks_say')
})

import { inventory } from '../src/courses/cs50s/inventory'

test('Portfolio distinguishes independent branches, repeated calls and separate sprite storage', () => {
  const p = starter(1)
  const a = p.actors[1]
  a.blocks = [
    ['flag', ''],
    ['if', 'edge'],
    ['show', ''],
    ['else', ''],
    ['hide', ''],
    ['end', ''],
  ]
  assert.deepEqual(
    inventory(p, 5).map(([, ok]) => ok),
    [false, true],
  )
  a.blocks.push(
    ['if', 'mouse'],
    ['say', 'Hi'],
    ['end', ''],
    ['call', 'wave'],
    ['define', 'wave'],
    ['change', 'local,1'],
  )
  assert.ok(inventory(p, 5).every(([, ok]) => ok))
  assert.equal(inventory(p, 8)[1][1], false)
  a.blocks.unshift(['click', ''], ['call', 'wave'])
  assert.ok(inventory(p, 8).every(([, ok]) => ok))
  const { targets } = compile(p)
  assert.ok(Object.hasOwn(targets[1].variables, 'private1'))
  assert.ok(!Object.hasOwn(targets[2].variables, 'private1'))
  assert.equal(inventory(p, 9).length, 9)
})
