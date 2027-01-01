import { lazy, Suspense, useState } from 'react'
import type { SceneProps } from '../../../engine/plugin'
import { fields, station } from '../../../curriculum/field'
import type { Work } from '../../../curriculum/field/model'
import { linkNames } from '../../../curriculum/field/buffer'
import { runPython } from '../../../engine/python/client'
import { run } from '../../../engine/sql/client'
import { useJob } from '../../../engine/useJob'
import { Experiment } from './Experiment'
import './field.css'
const Web = lazy(() => import('./Web'))
function strip(word: string) {
  return (
    <div className="fx-strip">
      {[...word, '\\0'].map((v, i) => (
        <code key={String(i) + v}>
          {v}
          <small>{i}</small>
        </code>
      ))}
    </div>
  )
}
function BufferView({ work, answer }: { work: Extract<Work, { kind: 'buffer' }>; answer: string }) {
  const { word, index, letter } = work
  const [mode, n] = answer.split('\n')
  const [edit, set] = useState(false)
  const safe = !!mode && Number(n) > word.length
  const changed = edit && safe ? word.slice(0, index) + letter + word.slice(index + 1) : word
  const shared = mode === linkNames[0]
  return (
    <>
      <p>{shared ? 'A and B → block 1' : 'A → block 1'}</p>
      {strip(shared ? changed : word)}
      {!shared && <p>{mode ? 'B → block 2' : 'Choose where B points.'}</p>}
      {mode && !safe ? (
        <p>Waiting for space to store the text and its final zero.</p>
      ) : (
        mode && !shared && strip(changed)
      )}
      <button type="button" disabled={!safe} onClick={() => set(!edit)}>
        {edit ? 'Rewind edit' : `Set B[${index}] to ${letter}`}
      </button>
      <p aria-live="polite">
        {safe && edit
          ? `A reads ${shared ? changed : word}. B reads ${changed}.`
          : 'Predict the two labels, then try the edit.'}
      </p>
    </>
  )
}
function Light() {
  const [channels, update] = useState([255, 128, 0])
  return (
    <>
      <div className="fx-swatch" style={{ background: `rgb(${channels.join(',')})` }} />
      {['Red', 'Green', 'Blue'].map((v, i) => (
        <label key={v}>
          {v} · {channels[i]}
          <input
            type="range"
            min="0"
            max="255"
            value={channels[i]}
            onChange={(e) => update(channels.map((a, n) => (n === i ? Number(e.target.value) : a)))}
          />
        </label>
      ))}
    </>
  )
}
function Pass() {
  const [row, set] = useState([4, 2, 5, 1, 3])
  return (
    <>
      <div className="fx-strip">
        {row.map((v) => (
          <code key={v}>{v}</code>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          const copy = [...row]
          for (let i = 1; i < copy.length; i++)
            if (copy[i] < copy[i - 1]) [copy[i - 1], copy[i]] = [copy[i], copy[i - 1]]
          set(copy)
        }}
      >
        Try one bubble pass
      </button>{' '}
      <button type="button" onClick={() => set([4, 2, 5, 1, 3])}>
        Reset sample
      </button>
    </>
  )
}
function Meter({ context }: { context: boolean }) {
  const [n, set] = useState(2)
  return (
    <>
      <label>
        {context ? 'A’s share of 10' : 'Weight w'} · {n}
        <input
          type="range"
          min={context ? 0 : -2}
          max={context ? 10 : 5}
          value={n}
          onChange={(e) => set(Number(e.target.value))}
        />
      </label>
      {context ? (
        <>
          <div className="fx-bar">
            <span style={{ width: `${n * 10}%` }} />
          </div>
          <p>
            A · {n}　B · {10 - n}
          </p>
        </>
      ) : (
        <p>
          At x = 3, y = 1 and bias = 0<br />3 × {n} + 1 = {3 * n + 1} ·{' '}
          {3 * n + 1 >= 5 ? 'Fire' : 'Quiet'} at threshold 5
        </p>
      )}
    </>
  )
}
function Runner({ exercise, answer }: SceneProps) {
  const { work, exercise: task } = station(exercise)
  const job = useJob<string>(answer)
  const launch = async (signal: AbortSignal) => {
    if (work.kind === 'python') {
      const result = await runPython(answer, signal, work.tests)
      return result.problem ?? result.output
    }
    if (work.kind === 'sql' && task.live) {
      const response = await run(
        { ...(task.live.request(answer) as Parameters<typeof run>[0]), check: false },
        signal,
      )
      return [
        response.message,
        ...response.grids.flatMap((g) => [
          g.columns.join(' · '),
          ...g.rows.map((r) => r.map((c) => c ?? 'NULL').join(' · ')),
        ]),
      ].join('\n')
    }
    return ''
  }
  return (
    <>
      {work.kind === 'sql' ? (
        work.file.tables.map((t) => (
          <details key={t.name} open>
            <summary>{t.name}</summary>
            <pre>
              {t.fields.map((f) => f.split(' ')[0]).join(' · ')}
              {'\n'}
              {t.rows.map((r) => r.map((v) => v ?? 'NULL').join(' · ')).join('\n')}
            </pre>
          </details>
        ))
      ) : (
        <pre>{task.instructions || (work.kind === 'python' && work.tests)}</pre>
      )}
      <button type="button" disabled={job.busy} onClick={() => job.start(launch)}>
        {job.busy ? 'Running…' : work.kind === 'sql' ? 'Run on fresh rows' : 'Run samples'}
      </button>
      <pre role="status" aria-label="Run output" tabIndex={job.result || job.problem ? 0 : undefined}>
        {job.problem ?? job.result}
      </pre>
    </>
  )
}
export default function Scene(props: SceneProps) {
  const { exercise, answer } = props
  const trial = station(exercise)
  const { work } = trial
  const lab = fields.find((l) => l.trials.includes(trial))
  if (!lab) throw Error('Missing activity')
  const name = lab.id.slice(6)
  const kind = work.kind
  return (
    <div className="fx-scene">
      <small>
        {lab.area === 'project' ? 'Project studio' : lab.area === 'ai' ? 'AI lab' : `Week ${lab.area}`}
        {' · '}
        {kind === 'python'
          ? 'Local Python'
          : kind === 'sql'
            ? 'SQLite'
            : kind === 'web'
              ? 'Browser preview'
              : lab.area === '9'
                ? 'Flask model'
                : ['1', '2', '4'].includes(lab.area)
                  ? 'C model · no compiler'
                  : 'Experiment'}
      </small>
      <h2>{lab.question}</h2>
      <p>{lab.principle}</p>
      {kind === 'steps' && (
        <ol aria-label="Your sequence" aria-live="polite">
          {(answer ? answer.split('\n') : ['Your first step will appear here.']).map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {kind === 'buffer' && <BufferView work={work} answer={answer} />}
      {kind === 'panel' && (
        <div className="fx-display">
          {work.fields.map((f, i) => (
            <div key={f.name}>
              <small>{f.name}</small>
              <strong>{answer.split('\n')[i] || '–'}</strong>
            </div>
          ))}
        </div>
      )}
      <Experiment name={name} />
      {name === 'channels' && <Light />}
      {name === 'passes' && <Pass />}
      {(name === 'weights' || name === 'context') && <Meter context={name === 'context'} />}
      {kind === 'web' && (
        <Suspense fallback={<p>Preparing preview…</p>}>
          <Web lab={work.lab} answer={answer} />
        </Suspense>
      )}
      {(kind === 'python' || kind === 'sql') && <Runner {...props} />}
      {lab.area === 'project' && <a href="#/cs50x/tools/field">Open Project workbench</a>}
    </div>
  )
}
