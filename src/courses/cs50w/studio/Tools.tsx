import { useState, useRef } from 'react'

export function Merge() {
  const [patch, set] = useState('09:10 stairs')
  const [notes, include] = useState(false)
  const [merged, save] = useState('')
  const [msg, show] = useState('Choose a resolution, then request a review.')
  return (
    <>
      <strong>Two contributors · Git simulation</strong>
      <pre>
        Base 09:00 stairs{'\n'}Local 09:10 stairs{'\n'}Remote 09:00 step-free
      </pre>
      <label>
        Resolved line
        <input maxLength={50} value={patch} onChange={(e) => set(e.target.value)} />
      </label>
      <label>
        <input type="checkbox" checked={notes} onChange={() => include(!notes)} /> Stage private draft
        too
      </label>
      <div className="bench-buttons">
        <button
          type="button"
          onClick={() => {
            if (notes) return show('Changes requested. Leave the draft unstaged.')
            if (patch.trim() !== '09:10 step-free')
              return show('Changes requested. Keep the new departure and access label.')
            save(patch.trim())
            show('Merged both changes. Now try reverting only the time.')
          }}
        >
          Request review
        </button>
        <button
          type="button"
          onClick={() => {
            if (!merged) return show('Merge the changes first.')
            save('09:00 step-free')
            show('Revert added. The access label survives.')
          }}
        >
          Revert time
        </button>
      </div>
      <p role="status">
        {msg} · Published row {merged || '09:00 stairs'}
      </p>
    </>
  )
}
export function Ledger() {
  const [staff, role] = useState(false)
  const [done, close] = useState(false)
  const [migrated, upgrade] = useState(false)
  const [status, show] = useState('Start with two older tools.')
  return (
    <>
      <strong>Tool lending · model simulation</strong>
      <pre>
        7 · Drill · {done ? 'returned' : 'on loan'}
        {migrated ? ' · Bay desk' : ''}
        {'\n'}8 · Saw · available{migrated ? ' · Hill desk' : ''}
      </pre>
      <label>
        <input type="checkbox" checked={staff} onChange={() => role(!staff)} /> Bay staff
      </label>
      <div className="bench-buttons">
        <button
          type="button"
          onClick={() => {
            upgrade(true)
            show('Desk assigned. Both tools retained.')
          }}
        >
          Backfill desks
        </button>
        <button
          type="button"
          onClick={() => {
            if (!migrated) return show('Migrate the register first.')
            if (!staff) return show('Denied. No record changed.')
            if (done) return show('Already returned. No duplicate.')
            close(true)
            show('Return recorded. The saw remains available.')
          }}
        >
          Return drill
        </button>
      </div>
      <p role="status">{status}</p>
    </>
  )
}
export function Queue() {
  const [draft, type] = useState('4')
  const [pending, set] = useState<{ id: number; value: string }[]>([])
  const [confirmed, commit] = useState({ id: 0, value: '2' })
  const [msg, show] = useState('Send two different counts, then deliver the newest reply first.')
  const seq = useRef(0)
  function settle(last: boolean, ok: boolean) {
    const row = pending[last ? pending.length - 1 : 0]
    if (!row) return show('Send a count first.')
    set(pending.filter((r) => r.id !== row.id))
    if (row.id <= confirmed.id) return show('Stale reply ignored.')
    if (!ok) return show('Rejected. Your draft is still editable.')
    commit(row)
    show(`Confirmed revision ${row.id}`)
  }
  return (
    <>
      <strong>Stock correction · local API simulation</strong>
      <label>
        New count
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          value={draft}
          onChange={(e) => type(e.target.value)}
        />
      </label>
      <div className="bench-buttons">
        <button
          type="button"
          onClick={() => {
            if (!/^\d{1,4}$/.test(draft)) return show('Enter a whole count.')
            if (pending.some((r) => r.value === draft) || draft === confirmed.value)
              return show('Duplicate ignored.')
            set([...pending, { id: ++seq.current, value: draft }])
            show('Waiting for a reply.')
          }}
        >
          Send count
        </button>
        <button type="button" onClick={() => settle(true, true)}>
          Accept newest
        </button>
        <button type="button" onClick={() => settle(false, true)}>
          Accept oldest
        </button>
        <button type="button" onClick={() => settle(true, false)}>
          Reject newest
        </button>
      </div>
      <p role="status">
        {msg} · Confirmed count {confirmed.value} · Pending{' '}
        {pending.map((r) => r.value).join(', ') || 'none'}
      </p>
    </>
  )
}

const trips = [
  ['A', 'Bay', 4],
  ['B', 'Hill', 7],
  ['C', 'Bay', 0],
  ['D', 'Hill', 3],
] as const
function Notice({ route, minutes }: { route: string; minutes: number }) {
  return (
    <span>
      {route} · {minutes ? `${minutes} minutes late` : 'on time'}
    </span>
  )
}
export function Board() {
  const [history, set] = useState(['All'])
  const [rows, load] = useState([0, 1])
  const heading = useRef<HTMLHeadingElement>(null)
  const route = history[history.length - 1]
  function move(next: string[]) {
    set(next)
    requestAnimationFrame(() => heading.current?.focus())
  }
  const visible = rows.filter((i) => route === 'All' || trips[i][1] === route)
  return (
    <>
      <strong>Live React board · local history</strong>
      <div className="bench-buttons">
        {['All', 'Hill', 'Bay'].map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={route === r}
            onClick={() => route !== r && move([...history, r])}
          >
            {r}
          </button>
        ))}
        <button type="button" onClick={() => history.length > 1 && move(history.slice(0, -1))}>
          Board back
        </button>
      </div>
      <h2 ref={heading} tabIndex={-1}>
        /board/?route={route}
      </h2>
      <div role="status">
        {visible.length} visible · {rows.length === 4 ? 'Final page' : 'More available'}
      </div>
      {visible.map((i) => (
        <button key={trips[i][0]} type="button" onClick={() => move([...history, trips[i][1]])}>
          {trips[i][0]} <Notice route={trips[i][1]} minutes={trips[i][2]} />
        </button>
      ))}
      <button type="button" onClick={() => load([...new Set([...rows, 1, 2, 3])])}>
        {rows.length === 4 ? 'Replay second page' : 'Load more journeys'}
      </button>
    </>
  )
}

export function Gate() {
  const [build, select] = useState('server')
  const [result, set] = useState('')
  return (
    <>
      <strong>Cancellation · simulated pipeline</strong>
      <label>
        Candidate
        <select
          value={build}
          onChange={(e) => {
            select(e.target.value)
            set('')
          }}
        >
          <option value="server">Save lost on reload</option>
          <option value="ui">Badge stays active</option>
          <option value="fixed">Both repaired</option>
        </select>
      </label>
      <button
        type="button"
        onClick={() => {
          const stored = build !== 'server'
          const badge = stored && build !== 'ui'
          set(
            `Fresh read ${stored ? 'passed' : 'failed'} · Visible badge ${badge ? 'passed' : 'failed'} · Release ${stored && badge ? 'allowed' : 'blocked'}`,
          )
        }}
      >
        Run simulated checks
      </button>
      <p role="status">{result}</p>
    </>
  )
}
export function Festival() {
  const [lost, down] = useState(false)
  const [lag, wait] = useState(false)
  const [privateRow, personal] = useState(false)
  const [ttl, edit] = useState('15')
  const [result, show] = useState('')
  return (
    <>
      <strong>Festival model · 95 arrivals/s</strong>
      <p>
        Four workers handle 30 each per second. A public cache saves 12 requests per second for up to 30
        seconds. Replacements take five seconds.
      </p>
      {(['One worker offline', 'Replica is behind', 'Another visitor’s booking'] as const).map(
        (label, i) => (
          <label key={label}>
            <input
              type="checkbox"
              checked={[lost, lag, privateRow][i]}
              onChange={(e) => {
                ;[down, wait, personal][i](e.target.checked)
                show('')
              }}
            />
            {label}
          </label>
        ),
      )}
      <label>
        Cache lifetime in seconds
        <input
          value={ttl}
          inputMode="numeric"
          maxLength={3}
          onChange={(e) => {
            edit(e.target.value)
            show('')
          }}
        />
      </label>
      <button
        type="button"
        onClick={() => {
          const n = Number(ttl)
          if (!Number.isInteger(n) || n < 0 || !ttl) return show('Use a whole number of seconds.')
          const hit = n > 0 && n <= 30
          const q = Math.max(0, 95 - (hit ? 12 : 0) - (lost ? 90 : 120)) * 5
          show(
            `Public backlog ${q} · Cache ${hit ? 'valid' : 'bypassed'} · Booking ${privateRow ? 'denied' : lag ? 'read source' : 'confirmed'} · Private records never shared`,
          )
        }}
      >
        Run traffic trace
      </button>
      <p role="status">{result}</p>
    </>
  )
}
