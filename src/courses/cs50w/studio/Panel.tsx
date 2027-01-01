import type { EditorProps, SceneProps } from '../../../engine/plugin'
import { drills } from './index'
import { Code } from '../Code'
import { language } from '../model'
import { Lab } from '../Lab'
import { Bench } from './Bench'
import '../../../engine/web/studio.css'
import './studio.css'
export function Scene({ exercise, answer }: SceneProps) {
  const item = drills.get(exercise)
  if (!item) return null
  return (
    <div className={item.ticket ? 'ws ws-panel' : 'ws studio-study'}>
      <strong>Web Studio · Practice</strong>
      <p>{item.note}</p>
      {item.ticket ? <Lab t={item.ticket} answer={answer} /> : <Bench slug={item.slug} />}
    </div>
  )
}
export default function Panel({ exercise, answer, locked, change }: EditorProps) {
  const t = drills.get(exercise ?? '')
  if (!t) return null
  if (t.ticket)
    return (
      <Code
        key={exercise}
        starter={t.ticket.starter}
        lab={t.ticket.lab}
        label={language[t.ticket.lab.kind]}
        value={answer}
        onChange={change}
        locked={locked}
      />
    )
  return t.options ? (
    <fieldset className="studio-options" disabled={locked}>
      <legend>Your decision</legend>
      {t.options.map((option) => (
        <label key={option}>
          <input
            name="decision"
            type="radio"
            checked={option === answer}
            onChange={() => change(option)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  ) : (
    <label className="studio-answer">
      Your answer
      <input
        data-plugin-answer=""
        type="text"
        autoComplete="off"
        spellCheck={false}
        maxLength={400}
        value={answer}
        readOnly={locked}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
