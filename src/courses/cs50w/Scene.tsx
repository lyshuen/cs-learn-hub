import type { SceneProps } from '../../engine/plugin'
import { assignmentFor } from './catalog'
import { Lab } from './Lab'
import { PixelIcon } from '../../art/Icon'
import { stamps } from './icons'
import '../../engine/web/studio.css'

export default function Scene({ exercise, answer }: SceneProps) {
  const { brief, lesson, t, week } = assignmentFor(exercise)
  return (
    <div className="ws ws-panel ws-client">
      <div className="ws-client-head">
        <PixelIcon id={lesson.id} pixels={stamps[lesson.id]} />
        <div>
          <span>
            {brief.client} ·{' '}
            {week === 9 ? 'Final project' : `Brief ${String(week + 1).padStart(2, '0')}`}
          </span>
          <h2>{brief.name}</h2>
        </div>
      </div>
      <p>{brief.request}</p>
      <Lab t={t} answer={answer} />
      <p className="ws-tip">{lesson.note}</p>
      {week === 9 && <a href="#/cs50w/tools/portfolio">Trace a request in Studio portfolio</a>}
    </div>
  )
}
