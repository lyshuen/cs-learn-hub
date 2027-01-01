import { useState } from 'react'
import type { SceneProps } from '../../engine/plugin'
import { drills } from './catalog'
import { Instrument } from './Instruments'
import './lab.css'
export default function Scene({ exercise }: SceneProps) {
  const item = drills.get(exercise)
  const [session, reset] = useState(0)
  if (!item) return null
  const s = item.study
  return (
    <div className="ai-panel">
      <strong className="ai-name">
        {s.lab}
        {s.project ? ` · ${s.project}` : ''}
      </strong>
      <p>{s.principle}</p>
      <details open={exercise.endsWith('-try')}>
        <summary>Lab experiment</summary>
        <div className="ai-controls">
          <Instrument study={s} key={session} />
          <button type="button" onClick={() => reset(session + 1)}>
            Reset experiment
          </button>
        </div>
      </details>
      {(s.project || s.assessment === 'Local' || s.assessment === 'Review') && (
        <a href="#/cs50ai/tools/sandbox">AI Sandbox · projects and local labs</a>
      )}
    </div>
  )
}
