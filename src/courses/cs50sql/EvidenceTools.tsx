import { useState } from 'react'
import { ResultTable } from '../../ui/ResultTable'
import { exampleClient } from './practice/client'
import { parseCsv } from './practice/csv'
import type { Sheet } from './practice/model'
import './practice.css'

export function Links({ lines }: { lines: string[] }) {
  const [reverse, flip] = useState(false)
  return (
    <div className="in-links">
      <button type="button" className="secondary" aria-pressed={reverse} onClick={() => flip(!reverse)}>
        Reverse direction
      </button>
      {[...new Set(lines)].map((s) => {
        const [parent, child] = s.split(/→|->/).map((k) => k.trim())
        if (!child) return <p key={s}>{s}</p>
        const optional = child.includes('(optional)')
        return (
          <div key={s} className="in-link">
            <strong>{reverse ? child : parent}</strong>
            <span>
              {reverse
                ? optional
                  ? 'can refer to zero or one'
                  : 'refers to one'
                : 'can have zero or many'}
            </span>
            <strong>{reverse ? parent : child}</strong>
          </div>
        )
      })}
    </div>
  )
}
function Csv({ sample }: { sample: string }) {
  const [text, set] = useState(sample)
  const [error, fail] = useState('')
  let result: React.ReactNode
  try {
    result = <ResultTable label="CSV preview" grid={parseCsv(text)} />
  } catch (e) {
    result = <p role="status">{(e as Error).message}</p>
  }
  return (
    <details>
      <summary>Preview CSV as text</summary>
      <p>
        Use invented data only. Preview edits stay here. The graded table always uses the original file.
      </p>
      <label>
        CSV text
        <textarea
          value={text}
          maxLength={8000}
          rows={6}
          onChange={(e) => {
            fail('')
            set(e.target.value)
          }}
        />
      </label>
      <label>
        Preview local CSV
        <input
          type="file"
          accept=".csv,text/csv"
          onChange={async (e) => {
            const f = e.target.files?.[0]
            e.target.value = ''
            if (!f) return
            if (f.size > 8000) {
              fail('Choose a CSV under 8,001 bytes.')
              return
            }
            try {
              set(await f.text())
              fail('')
            } catch {
              fail('Could not read that file.')
            }
          }}
        />
      </label>
      <button
        type="button"
        className="secondary"
        onClick={() => {
          set(sample)
          fail('')
        }}
      >
        Restore sample
      </button>
      {error ? <p role="alert">{error}</p> : result}
    </details>
  )
}
function Timeline({ steps }: { steps: string[] }) {
  const [at, go] = useState(0)
  return (
    <div className="in-timeline">
      <p>
        Supplied timeline · step {at + 1} of {steps.length}
      </p>
      <ol>
        {steps.slice(0, at + 1).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <div className="sql-tools">
        <button type="button" className="secondary" disabled={!at} onClick={() => go(at - 1)}>
          Previous event
        </button>
        <button
          type="button"
          className="secondary"
          disabled={at === steps.length - 1}
          onClick={() => go(at + 1)}
        >
          Next event
        </button>
      </div>
    </div>
  )
}
function Comparison({ pages }: { pages: [string, string][] }) {
  const [page, pick] = useState(0)
  return (
    <div>
      <div className="sql-tools">
        {pages.map(([title], i) => (
          <button
            key={title}
            type="button"
            className="secondary"
            aria-pressed={i === page}
            onClick={() => pick(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <pre>{pages[page][1]}</pre>
    </div>
  )
}
export function EvidenceTools({ sheet }: { sheet: Sheet }) {
  return (
    <>
      {sheet.diagram && (
        <details open>
          <summary>Relationship diagram</summary>
          <Links lines={sheet.diagram} />
        </details>
      )}
      {sheet.roles && <Roles />}
      {sheet.client && (
        <details>
          <summary>Python client · portable exercise</summary>
          <p>
            This desk tests the bound SQLite query. Run the separate Python file with your own sqlite3
            driver. Try O'Neil and then an unknown name. Change the report to include only ready jobs.
            The Hub gives no client execution credit.
          </p>
          <pre>{exampleClient}</pre>
          <a
            download="search.py"
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(exampleClient)}`}
          >
            Download Python example
          </a>
        </details>
      )}
      {sheet.csv && <Csv sample={sheet.csv} />}
      {sheet.dialect && <Comparison pages={sheet.dialect} />}
      {sheet.trace && <Timeline steps={sheet.trace} />}
    </>
  )
}
function Roles() {
  const [role, choose] = useState('Auditor')
  const [extra, grant] = useState(false)
  const [action, tryAction] = useState('Book')
  const allowed = action === 'Read' || (action === 'Book' && (role === 'Clerk' || extra))
  return (
    <div className="in-roles">
      <label>
        Role
        <select value={role} onChange={(e) => choose(e.target.value)}>
          <option>Auditor</option>
          <option>Clerk</option>
        </select>
      </label>
      <label>
        Operation
        <select value={action} onChange={(e) => tryAction(e.target.value)}>
          <option>Read</option>
          <option>Book</option>
          <option>Delete</option>
        </select>
      </label>
      <button type="button" className="secondary" aria-pressed={extra} onClick={() => grant(!extra)}>
        {extra ? 'Revoke auditor booking' : 'Grant auditor booking'}
      </button>
      <p role="status">
        {role} · {action} · {allowed ? 'Allowed' : 'Denied'}
      </p>
    </div>
  )
}
