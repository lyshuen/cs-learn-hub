import { useState } from 'react'
const names = ['Port', 'Cove', 'Reef', 'Gull', 'Beacon']
const points = [
  [30, 88],
  [160, 31],
  [110, 140],
  [214, 140],
  [290, 88],
]
const h = [6, 4, 4, 2, 0]
export const methods = ['BFS', 'DFS', 'Greedy', 'A*']
export function trace(method: string, delay: boolean, closed: boolean) {
  const edges = [
    [0, 1, 5],
    [1, 4, 7],
    [0, 2, 2],
    [2, 3, 3],
    [3, 4, delay ? 11 : 3],
  ].filter(([i, j]) => !closed || i !== 1 || j !== 4)
  const open = [{ path: [0], cost: 0, node: 0, priority: 0 }]
  const best = new Map([[0, 0]])
  const steps = []
  while (open.length) {
    const row = open.shift()
    if (!row) break
    const { node, cost, path } = row
    if (method === 'A*' && cost !== best.get(node)) continue
    if (node !== 4)
      for (const [a, b, w] of edges) {
        const v = node === a ? b : node === b ? a : -1
        const next = cost + w
        if (v < 0 || (best.has(v) && (method !== 'A*' || next >= (best.get(v) ?? Infinity)))) continue
        best.set(v, next)
        const entry = {
          path: [...path, v],
          cost: next,
          node: v,
          priority: method === 'A*' ? next + h[v] : method === 'Greedy' ? h[v] : 0,
        }
        if (method === 'DFS') open.unshift(entry)
        else open.push(entry)
      }
    open.sort((a, b) => a.priority - b.priority)
    steps.push({
      ...row,
      frontier: open.map((t) => names[t.node] + (t.priority ? ` (${t.priority})` : '')).join(', '),
    })
    if (node === 4) break
  }
  return { edges, steps }
}
export function Search({ initial }: { initial: string }) {
  const [method, pick] = useState(initial)
  const [delay, late] = useState(false)
  const [closed, block] = useState(false)
  const [i, step] = useState(0)
  const { edges, steps } = trace(method, delay, closed)
  const row = steps[i]
  return (
    <>
      <div className="ai-row">
        {methods.map((m) => (
          <button
            type="button"
            key={m}
            aria-pressed={m === method}
            onClick={() => {
              pick(m)
              step(0)
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <svg
        className="ai-network"
        viewBox="0 0 320 178"
        role="img"
        aria-label="Ferry routes in minutes. Current path and frontier below."
      >
        {edges.map(([a, b, c]) => {
          const [x, y] = points[a],
            [u, v] = points[b]
          const active = row.path.some(
            (p, j) => (p === a && row.path[j + 1] === b) || (p === b && row.path[j + 1] === a),
          )
          return (
            <g key={`${a}-${b}`}>
              <line
                x1={x}
                y1={y}
                x2={u}
                y2={v}
                stroke={active ? '#f1c551' : '#8bbbb9'}
                strokeWidth={active ? 4 : 2}
                strokeDasharray={active ? 'none' : '4 3'}
              />
              <circle cx={(x + u) / 2} cy={(y + v) / 2} r="11" fill="#163f48" />
              <text x={(x + u) / 2} y={(y + v) / 2 + 4}>
                {c}
              </text>
            </g>
          )
        })}
        {points.map(([x, y], k) => (
          <g key={names[k]}>
            <circle
              cx={x}
              cy={y}
              r={row.node === k ? 10 : 6}
              fill={row.path.includes(k) ? '#f8d166' : '#a2e9dc'}
            />
            <text x={x} y={y + (k === 2 || k === 3 ? 24 : -15)}>
              {names[k]}
            </text>
          </g>
        ))}
      </svg>
      <div className="ai-row">
        <label>
          <input
            type="checkbox"
            checked={delay}
            onChange={() => {
              late(!delay)
              step(0)
            }}
          />{' '}
          Delay Gull +8 min
        </label>
        <label>
          <input
            type="checkbox"
            checked={closed}
            onChange={() => {
              block(!closed)
              step(0)
            }}
          />{' '}
          Close Cove exit
        </label>
      </div>
      <output>
        {row.path.map((n) => names[n]).join(' → ')} · {row.cost} min · {row.path.length - 1} crossings
        <br />
        {row.node === 4 ? 'Goal reached' : `Frontier · ${row.frontier || 'empty'}`}
      </output>
      <div className="ai-row">
        <button type="button" disabled={!i} onClick={() => step(i - 1)}>
          Back one step
        </button>
        <button type="button" disabled={i === steps.length - 1} onClick={() => step(i + 1)}>
          Next node
        </button>
        <button type="button" onClick={() => step(steps.length - 1)}>
          Finish route
        </button>
        <button type="button" onClick={() => step(0)}>
          Replay
        </button>
      </div>
      <details>
        <summary>Routes, priorities and comparison</summary>
        {edges.map(([a, b, n]) => (
          <div key={`${a}-${b}`}>
            {names[a]} ↔ {names[b]} · {n} min
          </div>
        ))}
        <p>
          Priorities in parentheses. Greedy uses estimated minutes left. A* adds paid minutes. Estimates
          in map order from Port, Cove, Reef, Gull and Beacon are 6, 4, 4, 2 and 0. BFS takes the oldest
          pending node. DFS takes the newest.
        </p>
        {methods.map((m) => {
          const s = trace(m, delay, closed).steps
          return (
            <div key={m}>
              {m} · {s.length} nodes inspected · {s[s.length - 1].cost} min
            </div>
          )
        })}
      </details>
    </>
  )
}
