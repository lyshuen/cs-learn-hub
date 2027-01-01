import type { EditorProps } from '../../engine/plugin'
import { Console } from './Editor'
import { decode, encode } from './findings'
import { drills } from './practice'
import './detective.css'
export default function PracticeEditor(props: EditorProps) {
  const { exercise, answer, locked, change } = props
  const trial = drills.get(exercise ?? '')
  if (!trial) return null
  const { sheet, lead, finding } = trial
  const draft = lead ? decode(finding, answer) : undefined
  const option = trial.option ?? (() => '')
  return (
    <>
      {lead && sheet.file && draft && (
        <Console
          {...props}
          initial={lead.starter}
          file={sheet.file}
          lead={lead}
          answer={draft.sql}
          change={(s) => change(encode(finding, s, draft.choice))}
        />
      )}
      {finding && (
        <fieldset className="sql-conclusion" disabled={locked}>
          <legend>{lead ? finding.question : 'Your decision'}</legend>
          {finding.choices.map(([name], i) => (
            <label key={name}>
              <input
                type="radio"
                name="finding"
                checked={draft ? draft.choice === i : answer === option(i)}
                onChange={() => change(draft ? encode(finding, draft.sql, i) : option(i))}
              />
              {name}
            </label>
          ))}
        </fieldset>
      )}
    </>
  )
}
