import { useState } from 'react'
import type { Study } from './model'
import Signal from './Signal'
import { Search } from './searchLab'

type SliderProps = { label: string; value: number; min?: number; max: number; set: (n: number) => void }
function Slider({ label, value, min = 0, max, set }: SliderProps) {
  return (
    <label className="ai-slider">
      {label} · {value}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      />
    </label>
  )
}
function Meters({ names, values }: { names: string[]; values: number[] }) {
  const scale = Math.max(1, ...values.map(Math.abs))
  return (
    <div className="ai-bars">
      {names.map((n, i) => (
        <div key={n}>
          {n}
          <span>
            <i
              style={{
                width: `${(Math.abs(values[i]) / scale) * 100}%`,
                background: values[i] < 0 ? '#a74929' : '#097469',
              }}
            />
          </span>
          {Number(values[i].toFixed(3))}
        </div>
      ))}
    </div>
  )
}
function Logic() {
  const [op, select] = useState('implies')
  const [known, toggle] = useState(false)
  const rows = [
    [1, 1],
    [1, 0],
    [0, 1],
    [0, 0],
  ].map(([a, b]) => ({
    a,
    b,
    ok:
      (
        { implies: !a || b, and: a && b, or: a || b, equals: a === b } as Record<
          string,
          boolean | number
        >
      )[op] &&
      (!known || a),
  }))
  const valid = rows.filter((r) => r.ok)
  return (
    <>
      <strong>Beacon rules · A is fog, B is light</strong>
      <label>
        Connective
        <select value={op} onChange={(e) => select(e.target.value)}>
          {['implies', 'and', 'or', 'equals'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        <input type="checkbox" checked={known} onChange={() => toggle(!known)} /> Add evidence · fog
        observed
      </label>
      <div className="ai-row">
        {rows.map((r) => (
          <span className="ai-chip" key={`${r.a}-${r.b}`}>
            A{r.a} B{r.b} · {r.ok ? 'keep' : 'reject'}
          </span>
        ))}
      </div>
      <output>
        {valid.length} possible worlds · light {valid.every((r) => r.b) ? 'forced on' : 'uncertain'}
      </output>
    </>
  )
}
function Sonar() {
  const [a, x] = useState(1),
    [b, y] = useState(2)
  const worlds = Array.from({ length: 8 }, (_, i) => [i >> 2, (i >> 1) % 2, i % 2]).filter(
    ([p, q, r]) => p + q === a && p + q + r === b,
  )
  return (
    <>
      <strong>Sonar · A, B and C</strong>
      <Slider label="Hazards in AB" value={a} max={2} set={x} />
      <Slider label="Hazards in ABC" value={b} max={3} set={y} />
      <output>
        {worlds.length
          ? `C is ${b - a ? 'occupied' : 'clear'} · possible layouts ${worlds.map((w) => w.join('')).join(', ')}`
          : 'No compatible layout. Check the counts.'}
      </output>
      1 means occupied. Each digit represents one cell in order.
    </>
  )
}
export function random(seed: number) {
  let state = seed + 1
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}
function Odds({ seed }: { seed: number }) {
  const [base, set] = useState(10),
    [alarm, change] = useState(20),
    [n, draw] = useState(100)
  const rng = random(seed)
  let real = 0,
    falseAlarm = 0
  for (let i = 0; i < n; i++) {
    if (rng() < base / 100) {
      if (rng() < 0.9) real++
    } else if (rng() < alarm / 100) falseAlarm++
  }
  const tp = base * 0.9,
    fp = ((100 - base) * alarm) / 100
  return (
    <>
      <strong>Fault → alarm · detection 90%</strong>
      <Slider label="Fault rate (%)" max={100} value={base} set={set} />
      <Slider label="False alarm rate (%)" max={100} value={alarm} set={change} />
      <Meters names={['True alerts', 'False alerts']} values={[real, falseAlarm]} />
      <output>
        Fault given alarm · exact {tp + fp ? `${((100 * tp) / (tp + fp)).toFixed(1)}%` : 'undefined'} ·
        sampled {real + falseAlarm ? `${((100 * real) / (real + falseAlarm)).toFixed(1)}%` : 'no alerts'}
      </output>
      <div className="ai-row">
        {[10, 100, 1000].map((k) => (
          <button type="button" key={k} aria-pressed={k === n} onClick={() => draw(k)}>
            {k} draws
          </button>
        ))}
      </div>
    </>
  )
}
function Walk() {
  const [d, set] = useState(80),
    [n, step] = useState(0)
  let x = 1,
    y = 0
  const log = ['Start · all mass on A']
  for (let i = 0; i < n; i++) {
    x = (x * (1 - d / 100)) / 2 + y / 2
    y = 1 - x
    log.push(`Step ${i + 1} · A ${x.toFixed(3)} · B ${y.toFixed(3)}`)
  }
  return (
    <>
      <strong>Two papers · A links to B, B has no links</strong>
      <Slider label="Follow a link (%)" value={d} max={100} set={set} />
      <Meters names={['A', 'B']} values={[x, y]} />
      <output>{log[n]}</output>
      <Steps i={n} max={12} step={step} />
      <details>
        <summary>Inspect walk</summary>
        {log.map((t) => (
          <div key={t}>{t}</div>
        ))}
      </details>
    </>
  )
}
function Steps({ i, max, step }: { i: number; max: number; step: (v: number) => void }) {
  return (
    <div className="ai-row">
      <button type="button" onClick={() => step(i - 1)} disabled={!i}>
        Previous step
      </button>
      <button type="button" onClick={() => step(i + 1)} disabled={i >= max}>
        Next step
      </button>
      <button type="button" onClick={() => step(0)}>
        Replay
      </button>
    </div>
  )
}
function Landscape({ seed }: { seed: number }) {
  const [heat, set] = useState(0),
    [start, place] = useState(1),
    [n, step] = useState(0)
  const rng = random(seed)
  const costs = [7, 4, 2, 4, 5, 3, 1, 0]
  let x = start
  const route = [x]
  for (let i = 0; i < n; i++) {
    const j = x === 0 ? 1 : x === 7 ? 6 : x + (rng() < 0.5 ? -1 : 1)
    const delta = costs[j] - costs[x]
    if (delta < 0 || (heat && rng() < Math.exp((-delta * (i + 1)) / heat))) x = j
    route.push(x)
  }
  return (
    <>
      <strong>Minimize depot cost · select a starting site</strong>
      <div className="ai-row">
        {costs.map((v, k) => (
          <button
            type="button"
            key={String.fromCharCode(65 + k)}
            aria-pressed={x === k}
            onClick={() => {
              place(k)
              step(0)
            }}
          >
            {String.fromCharCode(65 + k)} · {v}
          </button>
        ))}
      </div>
      <Slider label="Initial temperature" value={heat} max={20} set={set} />
      <output>
        Cost {costs[x]} · {route.map((v) => String.fromCharCode(65 + v)).join(' → ')}
      </output>
      <Steps i={n} step={step} max={24} />
      Each step tries one adjacent site. Temperature falls with each step.
    </>
  )
}
function Slots() {
  const [n, set] = useState(2),
    [cycle, close] = useState(true)
  const colors = ['Red', 'Blue', 'Gold'].slice(0, n)
  const valid = colors.flatMap((a) =>
    colors.flatMap((b) =>
      colors.filter((c) => a !== b && b !== c && (!cycle || a !== c)).map((c) => [a, b, c].join(' · ')),
    ),
  )
  return (
    <>
      <strong>Berths A, B and C need different colours from their neighbours</strong>
      <Slider label="Colours" min={1} max={3} value={n} set={set} />
      <label>
        <input type="checkbox" checked={cycle} onChange={() => close(!cycle)} /> Connect C back to A
      </label>
      <output>
        {valid.length} of {n ** 3} assignments survive · {valid[0] ?? 'No solution'}
      </output>
      <details>
        <summary>List solutions</summary>
        {valid.map((v) => (
          <div key={v}>{v}</div>
        ))}
      </details>
    </>
  )
}
function Learning() {
  const [data, set] = useState([1, 1, 0, 0, 2, 2, 0, 2, 0])
  const [point, query] = useState(4),
    [k, count] = useState(3)
  const labels = ['Empty', 'Kept', 'Lost']
  const near = data
    .map((v, i) => ({ v, i }))
    .filter((r) => r.v)
    .sort((a, b) => Math.abs(a.i - point) - Math.abs(b.i - point))
    .slice(0, k)
  const a = near.filter((x) => x.v === 1).length,
    b = near.length - a
  return (
    <>
      <strong>Bookings · select a point to cycle its label</strong>
      <div className="ai-row">
        {data.map((v, i) => (
          <button
            type="button"
            key={String.fromCharCode(65 + i)}
            aria-pressed={near.some((r) => r.i === i)}
            onClick={() => set(data.map((x, j) => (j === i ? (x + 1) % 3 : x)))}
          >
            {i} · {labels[v]}
          </button>
        ))}
      </div>
      <Slider label="Query location" max={8} value={point} set={query} />
      <Slider label="Nearest examples" min={1} max={5} value={k} set={count} />
      <output>
        Kept {a} · Lost {b} · {a === b ? 'No majority' : a > b ? 'Predict kept' : 'Predict lost'}
      </output>
      Equal distances favour the earlier index.
    </>
  )
}
function Reward() {
  const [reward, set] = useState(2),
    [rate, change] = useState(50),
    [n, step] = useState(0)
  let q = 0
  const target = reward + 0.5 * 4
  for (let j = 0; j < n; j++) q += (rate / 100) * (target - q)
  return (
    <>
      <strong>Learn one action · next values −1 and 4 · discount 0.5</strong>
      <Slider label="Reward" value={reward} min={-5} max={5} set={set} />
      <Slider label="Learning rate (%)" value={rate} max={100} set={change} />
      <Meters names={['Estimate', 'Target']} values={[q, target]} />
      <output>
        After {n} updates · Q = {q.toFixed(3)}
      </output>
      <Steps i={n} step={step} max={15} />
    </>
  )
}
function Network() {
  const [start, set] = useState(-2),
    [bias, offset] = useState(1),
    [rate, adjust] = useState(2),
    [n, step] = useState(0)
  let w = start
  const loss = []
  for (let j = 0; j <= n; j++) {
    const error = 2 * w + bias - 5
    loss.push(error ** 2 / 2)
    if (j < n) w -= (rate / 10) * 2 * error
  }
  return (
    <>
      <strong>Train one linear neuron · input 2 · target 5</strong>
      <Slider label="Starting weight" value={start} min={-4} max={4} set={set} />
      <Slider label="Fixed bias" value={bias} min={-3} max={3} set={offset} />
      <Slider label="Rate in tenths" value={rate} min={0} max={6} set={adjust} />
      <Meters names={['Output', 'Target']} values={[2 * w + bias, 5]} />
      <output>
        Step {n} · weight {w.toFixed(3)} · half squared loss {loss[n].toFixed(4)}
      </output>
      <Steps i={n} step={step} max={12} />
      <details>
        <summary>Loss history</summary>
        {loss.map((x) => Number(x.toFixed(4))).join(' → ')}
      </details>
    </>
  )
}
function Filter() {
  const [pixels, set] = useState([0, 1, 1, 0, 1, 0, 1, 0, 0])
  const [max, toggle] = useState(false)
  const values = [0, 1, 3, 4].map((i) =>
    max
      ? Math.max(pixels[i], pixels[i + 1], pixels[i + 3], pixels[i + 4])
      : pixels[i] - pixels[i + 1] + pixels[i + 3] - pixels[i + 4],
  )
  return (
    <>
      <strong>3 × 3 patch · toggle pixels</strong>
      <div className="ai-grid">
        {pixels.map((v, i) => (
          <button
            key={String.fromCharCode(65 + i)}
            type="button"
            aria-label={`Pixel ${i + 1}, value ${v}`}
            aria-pressed={!!v}
            onClick={() => set(pixels.map((x, j) => (i === j ? 1 - x : x)))}
          >
            {v}
          </button>
        ))}
      </div>
      <label>
        <input type="checkbox" checked={max} onChange={() => toggle(!max)} /> Max pooling instead of left
        minus right column
      </label>
      <output>
        2 × 2 result at stride one · rows {values.slice(0, 2).join(', ')} and{' '}
        {values.slice(2).join(', ')}
      </output>
    </>
  )
}
function TextLab() {
  const [text, type] = useState('Move the boat with the crane')
  const tokens: string[] = text.toLowerCase().match(/[a-z]+/g) ?? []
  const pairs = tokens.slice(1).map((t, i) => `${tokens[i]} ${t}`)
  const split = tokens.indexOf('with')
  return (
    <>
      <strong>English word windows</strong>
      <label>
        Instruction
        <input value={text} maxLength={96} onChange={(e) => type(e.target.value)} />
      </label>
      <output>
        {tokens.length} tokens · {new Set(tokens).size} distinct
        <br />
        Bigrams · {pairs.join(' / ') || 'none'}
      </output>
      {split > 0 && (
        <div>
          Possible attachments of “with” · action ({tokens[0]}) or object ({tokens[split - 1]}). This is
          a cue for analysis, not a full parser.
        </div>
      )}
    </>
  )
}
function Attention() {
  const [q, change] = useState(1),
    [mask, hide] = useState(false)
  const names = ['lift', 'the', 'crate', 'now']
  const scores = [-1, 0, 1, 2].map((x, i) => (mask && i > 1 ? 0 : Math.exp(q * x)))
  const total = scores.reduce((a, b) => a + b)
  return (
    <>
      <strong>One attention head · synthetic scalar keys −1, 0, 1, 2</strong>
      <Slider label="Query at “the”" min={-3} max={3} value={q} set={change} />
      <label>
        <input type="checkbox" checked={mask} onChange={() => hide(!mask)} /> Hide future tokens
      </label>
      <Meters names={names} values={scores.map((v) => v / total)} />
      <output>Largest weight · {q === 0 ? 'tie' : names[scores.indexOf(Math.max(...scores))]}</output>
    </>
  )
}
export function Instrument({ study, seed = 7 }: { study: Study; seed?: number }) {
  const slug = study.id.slice(7)
  switch (study.area) {
    case 'search':
      return ['games', 'minimax', 'prune', 'flags', 'rival'].includes(slug) ? (
        <Signal />
      ) : (
        <Search
          initial={
            ({ depth: 'DFS', greedy: 'Greedy', astar: 'A*' } as Record<string, string>)[slug] ?? 'BFS'
          }
        />
      )
    case 'knowledge':
      return ['counts', 'subsets', 'soundings'].includes(slug) ? <Sonar /> : <Logic />
    case 'uncertainty':
      return ['chain', 'citations', 'ranks'].includes(slug) ? <Walk /> : <Odds seed={seed} />
    case 'optimization':
      return ['domains', 'arcs', 'backtrack', 'ordering', 'shifts', 'roster'].includes(slug) ? (
        <Slots />
      ) : (
        <Landscape seed={seed} />
      )
    case 'learning':
      return ['rewards', 'qlearn', 'explore', 'reserves', 'selfplay'].includes(slug) ? (
        <Reward />
      ) : (
        <Learning />
      )
    case 'neural-networks':
      return ['vision', 'pool', 'cnn', 'signals', 'evaluate'].includes(slug) ? <Filter /> : <Network />
    default:
      return ['attention', 'transformer', 'mask', 'interpret'].includes(slug) ? (
        <Attention />
      ) : (
        <TextLab />
      )
  }
}
