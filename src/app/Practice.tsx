import { useState } from 'react'
import { checkPractice } from '../engine/practice'
import type { PracticeCase } from '../engine/types'
import './practice.css'

export function Practice({ item }: { item: PracticeCase }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [result, setResult] = useState<ReturnType<typeof checkPractice>>()
  const [revealed, setRevealed] = useState(false)
  return (
    <div className="practice-case">
      <button type="button" className="bare" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close practice' : 'Try a smaller example'}
      </button>
      {open && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setResult(checkPractice(item, value))
          }}
        >
          {item.tables?.map((table) => (
            <table className="practice-data" key={table.name}>
              <caption>{table.name}</caption>
              <thead>
                <tr>
                  {table.columns.map((name) => (
                    <th key={name} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: Static sample rows can be identical by design.
                  <tr key={index}>
                    {row.map((value, i) => (
                      <td key={table.columns[i]}>{value === null ? <em>NULL</em> : value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          {item.code && (
            <pre className="practice-code">
              <code>{item.code}</code>
            </pre>
          )}
          <label>
            {item.prompt}
            <input
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              required
              maxLength={80}
              value={value}
              onChange={(e) => {
                setValue(e.target.value)
                setResult(undefined)
                setRevealed(false)
              }}
            />
          </label>
          <div className="actions">
            <button type="submit" className="secondary">
              Check example
            </button>
            {result && !result.ok && !revealed && (
              <button type="button" className="bare" onClick={() => setRevealed(true)}>
                See reasoning
              </button>
            )}
          </div>
          <div role="status">
            {revealed ? (
              <p>
                <strong>{item.answer}</strong> · {item.reason}
              </p>
            ) : (
              result && (
                <p>
                  <strong>{result.ok ? 'Correct.' : 'Try again.'}</strong> {result.message}
                </p>
              )
            )}
          </div>
          <small>Optional practice. Your answer here is temporary and unscored.</small>
        </form>
      )}
    </div>
  )
}
