import { lazy, Suspense } from 'react'
import type { EditorProps } from '../../../engine/plugin'
import { station } from '../../../curriculum/field'
import { linkNames } from '../../../curriculum/field/buffer'
import './field.css'

const Workbench = lazy(() => import('./Workbench'))
export default function Editor(props: EditorProps) {
  const { exercise, answer, change, locked } = props
  if (!exercise)
    return (
      <Suspense fallback={<p role="status">Opening workbench…</p>}>
        <Workbench {...props} />
      </Suspense>
    )
  const { work } = station(exercise)
  if (work.kind === 'panel' || work.kind === 'buffer') {
    const fields =
      work.kind === 'panel'
        ? work.fields
        : [
            { name: 'Connection', options: linkNames },
            { name: 'Capacity in bytes', options: [] },
          ]
    const values = answer ? answer.split('\n') : ['', '']
    return (
      <div className="fx-input">
        {fields.map(({ name, options }, i) => {
          const set = (v: string) => change(values.map((prev, n) => (i === n ? v : prev)).join('\n'))
          return (
            <label key={name} htmlFor={exercise + i}>
              {name}
              {options.length ? (
                <select
                  id={exercise + i}
                  data-field-part=""
                  disabled={locked}
                  value={values[i]}
                  onChange={(e) => set(e.target.value)}
                >
                  <option value="">Choose…</option>
                  {options.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={exercise + i}
                  data-field-part=""
                  autoComplete="off"
                  spellCheck={false}
                  inputMode={work.kind === 'buffer' ? 'numeric' : 'text'}
                  readOnly={locked}
                  maxLength={work.kind === 'buffer' ? 2 : 180}
                  value={values[i]}
                  onChange={(e) => set(e.target.value)}
                />
              )}
            </label>
          )
        })}
      </div>
    )
  }
  if (work.kind === 'steps') {
    const picked = answer ? answer.split('\n') : []
    return (
      <div className="fx-input">
        <p>Choose the steps in order. Leave one out.</p>
        <div className="fx-pieces">
          {work.pieces.map((piece) => (
            <button
              key={piece}
              type="button"
              disabled={locked || picked.includes(piece)}
              data-field-piece=""
              onClick={() => change([...picked, piece].join('\n'))}
            >
              <span>{piece}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={locked || !picked.length}
          onClick={() => change(picked.slice(0, -1).join('\n'))}
        >
          Undo last step
        </button>
      </div>
    )
  }
  const language =
    work.kind === 'web'
      ? work.lab.kind === 'dom'
        ? 'JavaScript'
        : work.lab.kind.toUpperCase()
      : work.kind === 'sql'
        ? 'SQLite'
        : 'Python'
  return (
    <label className="plugin-editor">
      {language}
      <textarea
        data-plugin-answer=""
        rows={8}
        maxLength={4000}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        readOnly={locked}
        value={answer}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
