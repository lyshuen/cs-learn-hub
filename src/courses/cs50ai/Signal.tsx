import { useState } from 'react'
export function winner(board: string) {
  return ['X', 'O'].find((p) => (board + board.slice(0, 2)).includes(p.repeat(3)))
}
function score(board: string, side: string): number {
  if (winner(board)) return -1
  if (!board.includes('.')) return 0
  return Math.max(...actions(board, side).map((a) => a.value))
}
export function actions(board: string, side: string) {
  if (winner(board)) return []
  return [...board].flatMap((v, i) => {
    if (v !== '.') return []
    const after = board.slice(0, i) + side + board.slice(i + 1)
    return [{ i, after, value: -score(after, side === 'X' ? 'O' : 'X') }]
  })
}
export default function Signal() {
  const [past, set] = useState(['......'])
  const [show, toggle] = useState(false)
  const board = past[past.length - 1]
  const side = past.length % 2 ? 'X' : 'O'
  const moves = actions(board, side)
  const best = Math.max(...moves.map((m) => m.value))
  const win = winner(board)
  const result = (n: number) => (n < 0 ? 'loss' : n > 0 ? 'win' : 'draw')
  return (
    <>
      <strong>Signal Line · three adjacent posts win</strong>
      <div className="ai-ring">
        {[...board].map((v, i) => {
          const move = moves.find((m) => m.i === i)
          const key = String.fromCharCode(65 + i)
          return (
            <button
              type="button"
              key={key}
              disabled={!move}
              aria-label={'Post ' + i + ' · ' + (v === '.' ? 'empty' : v)}
              style={{
                left: 50 + 37 * Math.sin((i * Math.PI) / 3) + '%',
                top: 50 - 37 * Math.cos((i * Math.PI) / 3) + '%',
              }}
              onClick={() => move && set([...past, move.after])}
            >
              {v === '.' ? i : v}
            </button>
          )
        })}
      </div>
      <output>
        {win ? win + ' wins' : moves.length ? side + ' to move · posts 5 and 0 are adjacent' : 'Draw'}
      </output>
      <div className="ai-row">
        <button
          type="button"
          onClick={() => {
            const chosen = moves.find((m) => m.value === best)
            if (chosen) set([...past, chosen.after])
          }}
          disabled={!moves.length}
        >
          Play optimal move
        </button>
        <button type="button" disabled={past.length === 1} onClick={() => set(past.slice(0, -1))}>
          Undo move
        </button>
      </div>
      <label>
        <input type="checkbox" checked={show} onChange={() => toggle(!show)} /> Show minimax outcomes
      </label>
      {show &&
        moves.map((m) => (
          <div key={m.i}>
            Post {m.i} · {result(m.value)} for {side} with optimal replies
          </div>
        ))}
    </>
  )
}
