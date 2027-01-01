import type { EditorProps } from '../../engine/plugin'
import { drills } from './model'
import './city.css'
export default function Editor({ answer, change, exercise, locked }: EditorProps) {
  const card = drills.get(exercise ?? '')
  if (!card) return null
  const fields = card.groups.map((_, i) => answer.split('|')[i] || '')
  return (
    <div className="cy-city">
      {card.groups.map((group, i) => (
        <fieldset key={i ? 'reason' : 'decision'} disabled={locked}>
          <legend>{i ? 'Supporting evidence' : 'Your decision'}</legend>
          {group.map((item) => (
            <label className="cy-option" key={item}>
              <input
                type="radio"
                name={'cy-answer-' + i}
                checked={fields[i] === item}
                onChange={() => change(fields.map((v, j) => (j === i ? item : v)).join('|'))}
              />
              {item}
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  )
}
