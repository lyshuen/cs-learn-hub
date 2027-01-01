import { useEffect, useRef, useState } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { drills, studies, script, type Study } from './model'
import { unpack, inspect, type Desk } from './draft'
import { archive, download } from './portfolio'
import { investigation, compare, handoff, local } from './practice'
import { run, type Output } from './runtime'
import { Instrument } from './Instruments'
import './studio.css'

function Sources({ s }: { s: Study }) {
  return (
    <nav aria-label="Harvard references" className="r-tools">
      {[
        [s.notes_url, 'Official notes'],
        [s.short_url, 'Short'],
        [s.project_url, s.official_project],
        ...s.problem_urls.split(' | ').map((url, i) => [url, s.problem_names.split(' | ')[i]]),
      ].map(
        ([url, name]) =>
          url && (
            <a href={url} key={url + '-' + name} target="_blank" rel="noreferrer">
              {name}
            </a>
          ),
      )}
    </nav>
  )
}
function Table({ rows }: { rows: string[][] }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard access to the scrollable preview
    <section className="r-table" aria-label="Table preview" tabIndex={0}>
      <table>
        <caption>Data preview · {rows.length - 1} rows shown</caption>
        <thead>
          <tr>
            {rows[0].map((x, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed coordinates in a read-only snapshot
              <th scope="col" key={i}>
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((r, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed coordinates in a read-only snapshot
            <tr key={i}>
              {r.map((c, j) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed coordinates in a read-only snapshot
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
function Plot({ blob }: { blob: Blob }) {
  const [src, set] = useState('')
  useEffect(() => {
    const url = URL.createObjectURL(blob)
    set(url)
    return () => URL.revokeObjectURL(url)
  }, [blob])
  return src ? (
    <figure>
      <img src={src} alt="Plot generated from the current R script" />
      <figcaption>
        <a download="visualization.png" href={src}>
          Save PNG
        </a>{' '}
        · Use the data preview to describe the marks and units.
      </figcaption>
    </figure>
  ) : null
}
function Console({
  s,
  code,
  edit,
  mission = false,
  packageRun = false,
}: {
  s: Study
  code: string
  edit: (v: string) => void
  mission?: boolean
  packageRun?: boolean
}) {
  const job = useRef<(() => void) | null>(null)
  const [out, show] = useState<Output>()
  const [busy, set] = useState(false)
  const entry = mission ? investigation(s) : undefined
  useEffect(() => () => job.current?.(), [])
  function start(check: boolean) {
    set(true)
    show({ message: 'Starting webR 0.6.1…' })
    job.current = run(check ? compare(s, code, entry?.expected) : code, s.pkg, (o) => {
      show(o)
      if (!o.pending) set(false)
    })
  }
  function update(next: string) {
    show(undefined)
    edit(next)
  }
  return (
    <div className="r-console">
      {entry && (
        <>
          <p>{entry.task}</p>
          <Table rows={entry.csv.split('\n').map((r) => r.split(','))} />
        </>
      )}
      <label>
        {packageRun ? 'Package rehearsal script' : 'R script'}
        <textarea
          className="r-code"
          spellCheck={false}
          value={code}
          readOnly={packageRun}
          maxLength={10000}
          disabled={busy}
          onChange={(e) => update(e.target.value)}
          rows={Math.min(14, Math.max(5, code.split('\n').length + 1))}
        />
      </label>
      <div className="r-tools">
        {busy ? (
          <button
            type="button"
            onClick={() => {
              job.current?.()
              set(false)
              show({ message: 'Stopped. Script preserved and session cleared.' })
            }}
          >
            Stop R
          </button>
        ) : (
          <>
            <button type="button" onClick={() => start(false)}>
              Run R
            </button>
            {!packageRun && (
              <button type="button" onClick={() => start(true)}>
                Test result
              </button>
            )}
          </>
        )}
        <button
          type="button"
          onClick={() =>
            download(
              packageRun ? 'rehearsal.R' : s.id + '.R',
              new Blob([packageRun ? code : local(s, code)], { type: 'text/plain' }),
            )
          }
        >
          Download .R
        </button>
      </div>
      <small>
        Fresh session · about 14 MB on first run{s.pkg ? ' plus ' + s.pkg + ' and dependencies' : ''}.
        Uses jsDelivr and the webR package repository. Use synthetic data only.{' '}
        {packageRun
          ? 'This runs the visible source and tests. Verify the installed package in RStudio.'
          : 'Test result compares the final value on this example.'}
      </small>
      <div role="status">{out && <pre>{out.message}</pre>}</div>
      {out?.rows?.length ? <Table rows={out.rows} /> : null}
      {out?.image && <Plot blob={out.image} />}
      <details>
        <summary>RStudio handoff</summary>
        <p>
          {packageRun
            ? 'Export the package and follow CHECK.md to test it in a separate RStudio session.'
            : handoff(s)}
        </p>
        <p>Browser files are temporary. Save your script and plots before leaving.</p>
      </details>
    </div>
  )
}

function Portfolio({ d, save }: { d: Desk; save: (v: Partial<Desk>) => void }) {
  const [file, select] = useState('DESCRIPTION')
  const [seconds, time] = useState('')
  return (
    <section>
      <h2>Research portfolio</h2>
      <p>
        Build an original package. This editable scaffold uses clean, score and report. Adapt the
        interface locally if you need different filenames. Keep personal details private.
      </p>
      <label>
        Package file
        <select value={file} onChange={(e) => select(e.target.value)}>
          {Object.keys(d.files).map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </label>
      <label>
        {file} contents
        <textarea
          className="r-code"
          rows={10}
          spellCheck={false}
          value={d.files[file]}
          onChange={(e) => save({ files: { ...d.files, [file]: e.target.value } })}
        />
      </label>
      <details>
        <summary>Rehearse all three functions and tests</summary>
        <p>Review these files before running. Only base R and testthat are prepared here.</p>
        <Console
          key={JSON.stringify(d.files)}
          packageRun
          s={studies[68]}
          code={[
            'library(testthat)',
            ...Object.entries(d.files)
              .filter(([k]) => k.startsWith('R/'))
              .map(([, v]) => v),
            ...Object.entries(d.files)
              .filter(([k]) => k.startsWith('tests/testthat/'))
              .map(([, v]) => v),
          ].join('\n')}
          edit={() => {}}
        />
      </details>
      <h3>Structure checks</h3>
      <ul>
        {inspect(d.files).map(([ok, label]) => (
          <li key={label}>
            {ok ? 'Found' : 'Review'} · {label}
          </li>
        ))}
      </ul>
      <label>
        Rehearsal duration in seconds
        <input type="number" min={1} value={seconds} onChange={(e) => time(e.target.value)} />
      </label>
      {seconds && (
        <p>
          {Number(seconds) > 0 && Number(seconds) <= 180
            ? 'Within the three-minute limit.'
            : 'Aim for 1 to 180 seconds.'}
        </p>
      )}
      <p>
        Include your introduction, the user problem, all three functions, tests and limitations.
        Structure checks cannot confirm that your code works. Export and follow CHECK.md for a native
        build, fresh installation and peer review.
      </p>
      <a href="https://cs50.harvard.edu/r/project/" target="_blank" rel="noreferrer">
        Check official submission requirements
      </a>
    </section>
  )
}

function Studio({ answer, change, completed = [] }: EditorProps) {
  const [portfolio, toggle] = useState(false)
  const [notice, warn] = useState('')
  const d = unpack(answer)
  if (!d) return null
  const s = studies.find((x) => x.id === d.selected)!
  function save(patch: Partial<Desk>) {
    const next = JSON.stringify({ ...d, ...patch })
    if (!unpack(next)) {
      warn('Draft full. Export a ZIP and shorten an entry before adding more.')
      return
    }
    warn('')
    change(next)
  }
  const entry = investigation(s)
  return (
    <div className="r-studio">
      <header>
        <strong>Harbour Research Institute</strong> · {completed.length} of 88 lessons complete
      </header>
      <div className="r-tools">
        <button type="button" aria-pressed={!portfolio} onClick={() => toggle(false)}>
          Notebook
        </button>
        <button type="button" aria-pressed={portfolio} onClick={() => toggle(true)}>
          Package files
        </button>
        <button type="button" onClick={() => archive(d)}>
          Export ZIP
        </button>
      </div>
      <small>
        {answer.length.toLocaleString()} / 20,000 draft characters · ZIP includes scripts, data, notes,
        package and local instructions.
      </small>
      <div role="alert">{notice}</div>
      {portfolio ? (
        <Portfolio d={d} save={save} />
      ) : (
        <>
          <label>
            Lesson or investigation
            <select value={s.id} onChange={(e) => save({ selected: e.target.value })}>
              {studies.map((x) => (
                <option value={x.id} key={x.id}>
                  {x.number}. {x.title}
                </option>
              ))}
            </select>
          </label>
          <h2>
            {s.project || s.lab} · {s.assessment}
          </h2>
          <p>
            {s.question} {s.principle}
          </p>
          <p>
            <strong>Independent work</strong> · {s.apply}.
          </p>
          {Number(s.number) >= 77 && <p>{handoff(s)}</p>}
          <details>
            <summary>Worked example</summary>
            <pre>{script(s)}</pre>
            <p>{s.result}</p>
          </details>
          <Instrument s={s} key={'model-' + s.id} />
          <Console
            key={s.id}
            mission
            s={s}
            code={d.scripts[s.id] ?? entry?.code ?? script(s, s.bad)}
            edit={(v) => save({ scripts: { ...d.scripts, [s.id]: v } })}
          />
          <label>
            Finding, evidence and limitation
            <textarea
              rows={4}
              value={d.notes[s.id] ?? ''}
              onChange={(e) => save({ notes: { ...d.notes, [s.id]: e.target.value } })}
            />
          </label>
          <Sources s={s} />
        </>
      )}
    </div>
  )
}
function Practice({ s, initial, replacement }: { s: Study; initial: string; replacement?: string }) {
  const [code, edit] = useState(initial)
  const [revision, bump] = useState(0)
  return (
    <details>
      <summary>Experiment in R · {s.assessment}</summary>
      <p>
        Temporary scratchpad. Use the Studio notebook for saved work. Lesson checks assess the choices
        above.
      </p>
      {replacement && (
        <div className="r-tools">
          <button
            type="button"
            onClick={() => {
              edit(script(s, replacement))
              bump((v) => v + 1)
            }}
          >
            Load selected code
          </button>
        </div>
      )}
      <Console key={revision} s={s} code={code} edit={edit} />
    </details>
  )
}
export default function Editor(props: EditorProps) {
  const { exercise, answer, locked, change } = props
  if (!exercise) return <Studio {...props} />
  const card = drills.get(exercise)
  if (!card) return null
  const { s, groups, labels, code, i } = card
  const values: string[] = answer ? JSON.parse(answer) : groups.map(() => '')
  return (
    <div className="r-studio">
      <header>
        {s.lab} · {s.number} / 88
      </header>
      {code && <pre>{i === 1 && values[0] ? script(s, values[0]) : code}</pre>}
      {groups.map((group, j) => (
        <fieldset key={labels[j]} className="r-choice" disabled={locked}>
          <legend>{labels[j]}</legend>
          {group.map((item) => (
            <label key={item}>
              <input
                type="radio"
                name={exercise + '-' + j}
                checked={values[j] === item}
                onChange={() => change(JSON.stringify(values.map((v, k) => (k === j ? item : v))))}
              />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {i < 3 && (
        <>
          <details>
            <summary>{s.instrument} · field guide</summary>
            <p>{[s.try, s.guide, s.apply][i]}.</p>
            <p>{s.principle}</p>
            <Sources s={s} />
          </details>
          <Instrument s={s} key={'model-' + s.id} />
          <Practice
            replacement={i === 1 || i === 2 ? values[0] : undefined}
            key={exercise}
            initial={i === 1 ? script(s, s.bad) : code}
            s={s}
          />
        </>
      )}
    </div>
  )
}
