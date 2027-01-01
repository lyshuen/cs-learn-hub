import { useState } from 'react'
import { markup } from './markup'
import { requests } from './requests'
import { sources } from './index'
import { Board, Queue, Gate, Ledger, Merge, Festival } from './Tools'

function Finder() {
  const [mode, set] = useState('Routes')
  const [name, edit] = useState('West Bay')
  const [exclude, omit] = useState(false)
  const [named, toggle] = useState(true)
  const [result, show] = useState('')
  return (
    <>
      <p>Local timetable · compare the address with and without the field name.</p>
      <div className="bench-buttons">
        {['Routes', 'Piers', 'Accessible'].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => {
              set(m)
              show('')
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <label>
        <input type="checkbox" checked={named} onChange={() => toggle(!named)} /> Include name="q"
      </label>
      <label>
        Exclude Hill
        <input type="checkbox" checked={exclude} onChange={() => omit(!exclude)} />
      </label>
      <label>
        Destination
        <input
          name={named ? 'q' : undefined}
          value={name}
          maxLength={60}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              search(false)
            }
          }}
        />
      </label>
      <div className="bench-buttons">
        <button type="button" onClick={() => search(false)}>
          Find a crossing
        </button>
        <button type="button" onClick={() => search(true)}>
          Fastest only
        </button>
      </div>
      {result && (
        <>
          <p role="status">{result}</p>
          <button type="button" onClick={() => show('')}>
            Return to filters
          </button>
        </>
      )}
    </>
  )
  function search(fast: boolean) {
    const q = new URLSearchParams()
    if (named) q.set('q', name)
    if (exclude) q.set('exclude', 'Hill')
    if (fast) q.set('fast', '1')
    const matches = ['West Bay', 'Hill', 'North Pier'].filter(
      (n) =>
        named &&
        name.trim() &&
        n.toLowerCase().includes(name.trim().toLowerCase()) &&
        ((mode !== 'Accessible' && !exclude) || n !== 'Hill'),
    )
    show(
      `/${mode.toLowerCase()}/?${q.toString()} · ${matches.length ? matches.join(', ') + (mode === 'Piers' ? ' · Gate B' : fast ? ' · 09:00' : ' · 09:00, 11:00') : 'No matching destination'}`,
    )
  }
}
function Shortlist() {
  const [visitor, switchTo] = useState(0)
  const [lists, save] = useState<string[][]>([[], []])
  const [draft, edit] = useState('')
  const [token, enable] = useState(true)
  const [log, show] = useState('GET /piers/ → 200')
  return (
    <>
      <p>Request simulator · temporary sessions</p>
      <div className="bench-buttons">
        {['A', 'B'].map((id, n) => (
          <button
            type="button"
            key={id}
            aria-pressed={visitor === n}
            onClick={() => {
              switchTo(n)
              edit('')
              show('GET /piers/ → 200')
            }}
          >
            Visitor {id}
          </button>
        ))}
      </div>
      <label>
        Pier (Bay or Hill)
        <input value={draft} maxLength={40} onChange={(e) => edit(e.target.value)} />
      </label>
      <label>
        <input type="checkbox" checked={token} onChange={() => enable(!token)} /> Include CSRF token
      </label>
      <div className="bench-buttons">
        <button
          type="button"
          onClick={() => {
            if (!token) return show('POST → 403 · missing token')
            const value = draft.trim()
            if (!['Bay', 'Hill'].includes(value))
              return show('POST → 200 · choose Bay or Hill. Your entry is preserved.')
            save(lists.map((a, i) => (i === visitor ? [...new Set([...a, value])] : a)))
            edit('')
            show('POST → 303 · Location /piers/ → GET → 200')
          }}
        >
          Save pier
        </button>
        <button type="button" onClick={() => show('GET /piers/ → 200')}>
          Repeat GET
        </button>
      </div>
      <p role="status">
        {log} · Shortlist {lists[visitor].join(', ') || 'empty'}
      </p>
    </>
  )
}
export function Bench({ slug }: { slug: string }) {
  const has = (ls: typeof markup) => ls.some((l) => l.id === `cs50w-${slug}`)
  const name = sources.get(`cs50w-${slug}`)
  const Tool = has(markup)
    ? Finder
    : has(requests)
      ? Shortlist
      : (
          {
            'studio/history': Merge,
            'studio/database': Ledger,
            'studio/script': Queue,
            'studio/interfaceLab': Board,
            'studio/quality': Gate,
            'studio/operations': Festival,
          } as Record<string, typeof Board>
        )[name ?? '']
  return (
    <div className="studio-bench">
      {Tool ? <Tool /> : <a href="#/cs50w/tools/workshop">Open the project workshop</a>}
    </div>
  )
}
