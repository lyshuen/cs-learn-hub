import { useEffect, useState } from 'react'
import { appRoute, design, viewName } from './files'
import type { Files } from './projects'
import { Preview } from '../../engine/web/Preview'
import type { Action } from '../../engine/web/preview/js'
import { trace, type TraceResult } from './trace'
import { useJob } from '../../engine/useJob'

export default function Trace({ slug, files }: { slug: string; files: Files }) {
  const route = appRoute(slug)
  const [method, chooseMethod] = useState('GET')
  const [path, choosePath] = useState(route)
  const [position, seek] = useState(0)
  const [playing, play] = useState(false)
  const [problem, report] = useState('')
  const {
    busy,
    problem: fault,
    result,
    stop,
    start,
  } = useJob<TraceResult>(JSON.stringify([files, method, path]))
  const last = (result?.steps.length ?? 1) - 1
  const current = result?.steps[position]
  useEffect(() => {
    if (!result || !playing) return
    if (position >= last) {
      play(false)
      return
    }
    const timer = window.setTimeout(() => seek(position + 1), 1450)
    return () => window.clearTimeout(timer)
  }, [result, playing, position, last])
  function jump(n: number) {
    play(false)
    seek(n)
  }
  function send({ id, inputs }: Action) {
    if (id !== 'send' || inputs?.field === undefined) {
      report('Keep the input id field and the button id send to connect your page.')
      return
    }
    stop()
    report('')
    seek(0)
    play(true)
    void start((signal) => trace(slug, files, { raw: inputs.field, path, method }, signal))
  }
  const done = !!result && position === last
  const message = done
    ? result.reply
    : busy
      ? 'Running…'
      : current
        ? 'Following the request…'
        : 'Try a search'
  return (
    <div className="ws-stack">
      <div className="ws-row ws-between">
        <strong>Request walkthrough</strong>
        <span className="ws-caption">Local simulation</span>
      </div>
      <div className="ws-row">
        <label>
          Method
          <select
            value={method}
            onChange={(e) => {
              stop()
              chooseMethod(e.target.value)
            }}
          >
            <option>GET</option>
            <option>POST</option>
          </select>
        </label>
        <label>
          Path
          <select
            value={path}
            onChange={(e) => {
              stop()
              choosePath(e.target.value)
            }}
          >
            <option>{route}</option>
            <option>/missing/</option>
          </select>
        </label>
      </div>
      <Preview
        {...design(slug, files)}
        onPress={send}
        points={[
          { id: 'reply', text: message, tag: 'output', hidden: false, disabled: false, value: '' },
        ]}
      />
      {(problem || fault) && (
        <p role="alert" className="ws-error">
          {problem || fault}
        </p>
      )}
      {busy && (
        <div className="ws-row">
          <span role="status">Running locally…</span>
          <button type="button" onClick={stop}>
            Stop
          </button>
        </div>
      )}
      {!busy && !result && (
        <p className="ws-caption">
          Use the search button in your preview to follow a request. Try a blank field or a missing
          route.
        </p>
      )}
      {result && current && (
        <>
          <fieldset aria-label="Request steps" className="ws-row ws-steps">
            {result.steps.map((s, i) => (
              <button type="button" key={s.name} aria-pressed={i === position} onClick={() => jump(i)}>
                {i + 1} · {s.name}
              </button>
            ))}
          </fieldset>
          <div role="status" className="ws-stack">
            <div className="ws-row ws-between">
              <strong>{current.name}</strong>
              {position >= last - 1 && <span className="ws-status">HTTP {result.status}</span>}
            </div>
            <p>{current.note}</p>
            <pre>{current.detail}</pre>
          </div>
          <div className="ws-row">
            <button type="button" disabled={position === 0} onClick={() => jump(position - 1)}>
              Previous step
            </button>
            <button
              type="button"
              className="ws-go"
              onClick={() => {
                if (done) seek(0)
                play(done || !playing)
              }}
            >
              {done ? 'Replay' : playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" disabled={done} onClick={() => jump(position + 1)}>
              Next step
            </button>
          </div>
        </>
      )}
      <details>
        <summary>Connect the files</summary>
        <p>
          Keep an input with id field, a button with id send and an output with id reply. The router
          calls {viewName(slug)}(raw) in view.py. Return an integer or text for :value, or None for a bad
          request. End data.sql with a semicolon. The last query returns rows as arrays. Return a message
          from describe(rows) in main.js. Use the first column as row[0].
        </p>
      </details>
    </div>
  )
}
