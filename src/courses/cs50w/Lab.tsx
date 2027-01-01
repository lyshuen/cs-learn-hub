import { useState } from 'react'
import type { Grid, Preview as QueryResult } from '../../engine/sql/runtime'
import { run } from '../../engine/sql/client'
import { runJS } from '../../engine/web/preview/client'
import { runPython, checks } from './python'
import { simulate } from './simulation'
import { pageFor, requestJS } from './grade'
import type { ModelLab, PythonLab, ScriptLab, TestLab, SqlLab, Ticket } from './model'
import { Preview, ScriptPreview } from '../../engine/web/Preview'
import { useJob } from '../../engine/useJob'

import { ResultTable } from '../../ui/ResultTable'
function Table(props: { grid: Grid; label: string }) {
  return <ResultTable className="ws-scroll" {...props} />
}
function Simulation({ lab, answer }: { lab: ModelLab; answer: string }) {
  const [failed, fail] = useState('')
  const [branch, choose] = useState('main')
  const info = simulate(lab, answer, failed, branch)
  return (
    <div className="ws-stack">
      <strong>{info.title}</strong>
      {lab.kind === 'pipeline' && (
        <div className="ws-row">
          <label>
            Branch
            <select value={branch} onChange={(e) => choose(e.target.value)}>
              <option>main</option>
              <option>feature</option>
            </select>
          </label>
          <label>
            Fail a job
            <select value={failed} onChange={(e) => fail(e.target.value)}>
              <option value="">None</option>
              {lab.jobs.map((j) => (
                <option key={j}>{j}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      {info.problem && (
        <p role="status" className="ws-error">
          {info.problem}
        </p>
      )}
      {info.rows.length > 0 && <Table grid={info} label="Simulation results" />}
      {info.extra.length > 0 && (
        <div className="ws-caption">
          {info.extra.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
    </div>
  )
}

function SQL({ lab, t, answer }: { lab: SqlLab; t: Ticket; answer: string }) {
  const [index, select] = useState(0)
  const job = useJob<QueryResult>(JSON.stringify([index, answer]))
  const { bind } = lab.rules
  function execute() {
    const rules = { ...lab.rules }
    if (bind && index === 1) rules.bind = [bind[1], bind[0]]
    void job.start((signal) => run({ file: lab.file, sql: answer, lead: { ...t, rules } }, signal))
  }
  const fault = job.problem || (job.result?.problem && job.result.message)
  return (
    <div className="ws-stack">
      {lab.file.tables.map((tab) => (
        <details key={tab.name} open={lab.file.tables.length === 1}>
          <summary>
            {tab.name} · {tab.rows.length} rows
          </summary>
          <Table
            grid={{ columns: tab.fields.map((f) => f.split(' ')[0]), rows: tab.rows }}
            label={tab.name}
          />
          <pre>{tab.fields.join('\n')}</pre>
        </details>
      ))}
      <div className="ws-row">
        {bind && (
          <label>
            Bind :value
            <select value={index} onChange={(e) => select(Number(e.target.value))}>
              {bind.map((n, i) => (
                <option key={String(n)} value={i}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        )}
        <button className="ws-go" type="button" onClick={job.busy ? job.stop : execute}>
          {job.busy ? 'Stop' : 'Run SQL'}
        </button>
      </div>
      <p className={fault ? 'ws-error' : 'ws-caption'} role="status">
        {fault ||
          (job.busy ? 'Running…' : (job.result?.message ?? 'Each run starts with a fresh database.'))}
      </p>
      {job.result?.grids.map((grid, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: each query is identified by its position in the script
        <Table key={i} grid={grid} label={`Query result ${i + 1}`} />
      ))}
    </div>
  )
}

function Samples({ lab, answer }: { lab: PythonLab | TestLab | ScriptLab; answer: string }) {
  const job = useJob<{ output: string; problem?: string }>(answer)
  const calls =
    lab.kind === 'test'
      ? []
      : lab.cases.map(
          ([args]) =>
            `${lab.fn}(${Array.isArray(args) ? args.map((a) => JSON.stringify(a)).join(', ') : args})`,
        )
  async function runSamples(signal: AbortSignal) {
    if (lab.kind === 'js') {
      const { values, problem } = await runJS(requestJS(lab, answer), signal)
      return { output: values?.map((v, i) => `${calls[i]} → ${v}`).join('\n') ?? '', problem }
    }
    if (lab.kind === 'test') return runPython(answer, signal, checks(lab))
    const sample = calls.map(
      (call) =>
        `try:\n    print(${JSON.stringify(`${call} → `)}, repr(${call}), sep="")\nexcept Exception as error:\n    print(${JSON.stringify(`${call} → `)}, type(error).__name__, str(error))`,
    )
    return runPython(`${answer}\n${sample.join('\n')}`, signal)
  }
  const fault = job.problem || job.result?.problem
  return (
    <div className="ws-stack">
      {lab.kind === 'test' ? (
        <details>
          <summary>Functions under test</summary>
          <pre>
            Correct · {lab.good}
            {'\n'}
            {lab.bad.map((fn, i) => `Fault ${i + 1} · ${fn}`).join('\n')}
          </pre>
        </details>
      ) : (
        <details>
          <summary>Sample calls</summary>
          <pre>{calls.join('\n')}</pre>
        </details>
      )}
      <div className="ws-row">
        <button
          className="ws-go"
          type="button"
          onClick={job.busy ? job.stop : () => job.start(runSamples)}
        >
          {job.busy ? 'Stop' : lab.kind === 'test' ? 'Run tests' : 'Run samples'}
        </button>
      </div>
      {fault && (
        <p role="alert" className="ws-error">
          {fault}
        </p>
      )}
      <pre role="status">
        {job.busy
          ? 'Running…'
          : job.result?.output || 'Run to inspect the output. This doesn’t count as an attempt.'}
      </pre>
    </div>
  )
}

export function Lab({ t, answer }: { t: Ticket; answer: string }) {
  const { lab } = t
  switch (lab.kind) {
    case 'html':
    case 'css':
      return <Preview {...pageFor(lab, answer)} />
    case 'dom':
      return <ScriptPreview page={lab} code={answer} />
    case 'sql':
      return <SQL lab={lab} t={t} answer={answer} />
    case 'js':
    case 'test':
    case 'python':
      return <Samples lab={lab} answer={answer} />
    default:
      return <Simulation lab={lab} answer={answer} />
  }
}
