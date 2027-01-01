import { useState } from 'react'
import type { SceneProps } from '../../engine/plugin'
import { drills } from './model'
import { instrument, observe } from './boards'
import { packet } from './cases'
import './city.css'
export function Monitor({ id, state, save }: { id: string; state: number; save: (n: number) => void }) {
  const b = instrument(id)
  const [past, remember] = useState<number[]>([])
  function update(next: number) {
    remember([...past.slice(-15), state])
    save(next)
  }
  const [forecast, predict] = useState('')
  const [snapshot, freeze] = useState<number>()
  return (
    <section className="cy-sim" aria-label={b.name}>
      <strong>{b.name}</strong>
      <p>
        {b.name === 'Harbour risk desk'
          ? 'What will happen to annual cost if you add verification? Predict, then change the conditions.'
          : 'Predict whether the service is ready. Change a condition and compare the result.'}
      </p>
      <div className="cy-actions">
        {(b.name === 'Harbour risk desk'
          ? ['Higher cost', 'Lower cost', 'No change']
          : ['Ready', 'Hold', 'Uncertain']
        ).map((p) => (
          <button
            type="button"
            key={p}
            aria-pressed={forecast === p}
            onClick={() => {
              predict(p)
              freeze(state)
            }}
          >
            {p}
          </button>
        ))}
      </div>
      {b.labels.map((label, i) => (
        <label key={label} className="cy-option">
          <input
            type="checkbox"
            checked={!!(state & (1 << i))}
            onChange={() => update(state ^ (1 << i))}
          />
          {label}
        </label>
      ))}
      <div className="cy-trace" aria-live="polite">
        {observe(b, state).map((line, i) => (
          <div key={['in', 'check', 'out'][i]}>
            <b>{i + 1}</b>
            {line}
          </div>
        ))}
      </div>
      {snapshot !== undefined && (
        <p>
          Your prediction · {forecast}. Previous result · {observe(b, snapshot)[2]}
        </p>
      )}
      <div className="cy-actions">
        <button
          type="button"
          disabled={!past.length}
          onClick={() => {
            save(past.at(-1) ?? 0)
            remember(past.slice(0, -1))
          }}
        >
          Undo
        </button>
        <button type="button" disabled={snapshot === undefined} onClick={() => update(snapshot ?? 0)}>
          Replay
        </button>
        <button
          type="button"
          onClick={() => {
            update(0)
            predict('')
            freeze(undefined)
          }}
        >
          Reset simulation
        </button>
      </div>
    </section>
  )
}
export default function Scene({ exercise }: SceneProps) {
  const trial = drills.get(exercise)
  const [state, save] = useState(0)
  if (!trial) return null
  const s = trial.study
  return (
    <div className="cy-city cy-scene">
      <strong>{s.lab}</strong>
      <p>{s.question}</p>
      {packet(s.id) && (
        <div className="cy-trace">
          {packet(s.id).map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      )}
      <details open={exercise.endsWith('-try')}>
        <summary>City simulation</summary>
        <Monitor id={s.id} state={state} save={save} />
      </details>
      <details>
        <summary>Field notes</summary>
        <p>{s.principle}</p>
        <p>{s.guide}.</p>
      </details>
      {s.project && <a href="#/cs50cyber/tools/sandbox">Security Sandbox · {s.project}</a>}
    </div>
  )
}
