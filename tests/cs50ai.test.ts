import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { drills, projects, weeks, labs } from '../src/courses/cs50ai/catalog'
import { executePython, limitMemory, type PythonRequest } from '../src/engine/python/runtime'
test('AI Lab covers seven areas and twelve build/test pairs', () => {
  assert.deepEqual(
    weeks.map((w) => w.length),
    [14, 12, 15, 11, 16, 13, 15],
  )
  assert.equal(drills.size, 672)
  assert.equal(projects.length, 12)
  for (const p of projects) assert.ok(p.test.requires.split(' ').includes(p.build.id))
  for (const l of labs) assert.equal(l.trials.length, 7)
})
test('AI Lab examples, distractors and starter programs', async () => {
  const py = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  let n = 0
  for (const [id, { exercise: e, options }] of drills) {
    if (e.live) n++
    for (const s of [e.starter, e.example, ...(options ?? [])]) {
      assert.ok(e.valid(s), id)
      if (e.check) assert.equal(e.check(s).ok, s === e.example, id)
      else {
        const out = await executePython(py, e.live.request(s) as PythonRequest)
        assert.ok(!out.problem, `${id} ${out.problem}`)
        assert.equal(e.live.feedback(out).ok, s === e.example, `${id} ${out.output}`)
      }
    }
  }
  assert.equal(n, 51)
})
import { studies } from '../src/courses/cs50ai/catalog'
import { briefFor } from '../src/courses/cs50ai/projects'
import { sandbox, blank, unpack } from '../src/courses/cs50ai/draft'
import { trace } from '../src/courses/cs50ai/searchLab'
import { actions, winner } from '../src/courses/cs50ai/Signal'
import { random } from '../src/courses/cs50ai/Instruments'
test('AI Lab keeps bounded stable drafts and discards incompatible records', () => {
  assert.ok(unpack(sandbox.starter))
  assert.ok(unpack(JSON.stringify({ ...blank, notes: { 'cs50ai-mask': 'one' } })))
  for (const bad of [
    '{',
    'null',
    '[]',
    ...[
      { seed: -1 },
      { lab: 0 },
      { project: 'cs50ai-neuron' },
      { result: true },
      { code: 'x'.repeat(7001) },
      { reflection: 'x'.repeat(601) },
      { notes: { 'cs50ai-mask': 42 } },
      { notes: { unknown: 'text' } },
      { extra: true },
    ].map((p) => JSON.stringify({ ...blank, ...p })),
  ])
    assert.equal(sandbox.valid(bad), false, bad.slice(0, 100))
})
test('the search experiment separates hops from costs, seeded traces replay and Signal Line respects terminal states', () => {
  for (const [delay, closed, bfs, astar] of [
    [false, false, 12, 8],
    [true, false, 12, 12],
    [true, true, 16, 16],
  ] as const) {
    assert.equal(trace('BFS', delay, closed).steps.at(-1)?.cost, bfs)
    assert.equal(trace('A*', delay, closed).steps.at(-1)?.cost, astar)
  }
  const a = random(11),
    b = random(11)
  for (let i = 0; i < 100; i++) assert.equal(a(), b())
  assert.equal(winner('XXO.OX'), 'X')
  assert.deepEqual(actions('XXO.OX', 'O'), [])
  assert.equal(actions('XOO.X.', 'X').find((m) => m.i === 5)?.value, 1)
})
test('all project starter files fail their independent check and valid implementations pass', async () => {
  const py = await WebAssembly.compile(
    limitMemory(new Uint8Array(await readFile('node_modules/@antonz/python-wasi/dist/python.wasm'))),
  )
  const extra: Record<string, string> = {
    reports: `def assess(names, reports, target):
    possible=[]
    for bits in range(2**len(names)):
        w={n:bool(bits & 2**i) for i,n in enumerate(names)}
        if all(w[a]==(w[b]==claim) for a,b,claim in reports):
            possible.append(w[target])
    return 'conflict' if not possible else 'forced' if all(possible) else 'open' if any(possible) else 'false'`,
    subsets: `def safe(board, visited, scans):
    possible=[]
    for bits in range(2**len(board)):
        mines={x for i,x in enumerate(board) if bits & 2**i}
        if not mines & visited and all(len(mines & s)==c for s,c in scans):
            possible.append(mines)
    if possible: return board-visited-set().union(*possible)`,
    faults: `def alarm(prior,rates):
    values=[a*b for a,b in zip(prior,rates)]
    if sum(values): return [v/sum(values) for v in values]`,
    shifts: `def roster(domains, links):
    def go(plan):
        if len(plan)==len(domains): return plan
        slot=min((s for s in domains if s not in plan),key=lambda s:len(domains[s]))
        for word in domains[slot]:
            if word in plan.values(): continue
            new=dict(plan)
            new[slot]=word
            if all(a not in new or b not in new or new[a][i]==new[b][j] for a,i,b,j in links):
                found=go(new)
                if found is not None: return found
    return go({})`,
    bookings: `def rates(actual,predicted):
    return tuple(sum(a==p==c for a,p in zip(actual,predicted))/actual.count(c) if c in actual else None for c in [1,0])`,
    signals: `def errors(truth,scores):
    return [i for i,row in enumerate(scores) if row.index(max(row))!=truth[i]]`,
    commands: `def chunks(tree):
    tag,children=tree
    parts=[s for c in children if type(c)==tuple for s in chunks(c)]
    if tag=='NP' and not parts: return [' '.join(children)]
    return parts`,
    mask: `def mask(tokens):
    if tokens.count('[MASK]')==1: return tokens.index('[MASK]')
def shades(row):
    return [round(255*x) for x in row]`,
  }
  assert.equal(studies.length, 96)
  for (const { build: b, test: t } of projects) {
    const brief = briefFor(b.id)
    const reference = [b.program?.example, t.program?.example, extra[b.id.slice(7)]]
      .filter(Boolean)
      .join('\n')
    for (const code of [brief.starter, reference]) {
      const out = await executePython(py, {
        mode: 'tests',
        draft: { code, tests: brief.tests, input: '', notes: '' },
      })
      assert.ok(!out.problem, b.id)
      assert.equal(out.ok, code === reference, b.id + ' ' + out.output)
    }
  }
})
