import { useLayoutEffect, useRef, useState } from 'react'
import { Download, NotebookPen, Play, RotateCcw, Square } from 'lucide-react'
import type { EditorProps } from '../../engine/plugin'
import { decode, encode, findingFor } from './findings'
import { assignments, files, story } from './catalog'
import { Tables } from './CaseFile'
import { ResultTable } from '../../ui/ResultTable'
import { run } from '../../engine/sql/client'
import { limit, type FileData, type Lead } from './model'
import { emptyFile, notesLimit, pack, script, starter, unpack } from './notebook'
import type { Preview } from '../../engine/sql/runtime'
import './detective.css'

type WorkProps = EditorProps & { file: FileData; lead?: Lead; initial: string }

export function Console({ file, lead, answer, change, initial, locked }: WorkProps) {
  const [output, show] = useState<Preview>()
  const [busy, setBusy] = useState(false)
  const [undo, remember] = useState<string>()
  const active = useRef<AbortController | null>(null)
  // biome-ignore lint/correctness/useExhaustiveDependencies: restored or edited SQL invalidates the previous result
  useLayoutEffect(() => {
    setBusy(false)
    show(undefined)
    return () => {
      active.current?.abort()
      active.current = null
    }
  }, [answer, file, lead])
  async function execute() {
    if (active.current) {
      active.current.abort()
      active.current = null
      setBusy(false)
      show({ grids: [], message: 'Run stopped.' })
      return
    }
    const request = new AbortController()
    active.current = request
    setBusy(true)
    show(undefined)
    try {
      const result = await run({ file, sql: answer, lead }, request.signal)
      if (request === active.current) show(result)
    } catch {
      if (request === active.current)
        show({
          grids: [],
          problem: true,
          message:
            'The SQL engine could not load or the run took longer than four seconds. Retry or simplify your query.',
        })
    } finally {
      if (request === active.current) {
        active.current = null
        setBusy(false)
      }
    }
  }
  return (
    <div className="sql-console">
      <label className="plugin-editor">
        SQL editor
        <textarea
          data-plugin-answer=""
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={limit}
          rows={lead ? Math.max(3, Math.min(8, initial.split('\n').length + 1)) : 14}
          value={answer}
          readOnly={locked}
          onChange={(event) => {
            remember(undefined)
            change(event.target.value)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
              event.preventDefault()
              if (!busy) void execute()
            }
          }}
        />
      </label>
      <div className="sql-tools">
        <button type="button" className="secondary" onClick={execute}>
          {busy ? <Square size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          {busy ? 'Stop run' : 'Run SQL'}
        </button>
        {!locked && (
          <button
            className="bare"
            type="button"
            disabled={answer === initial && undo === undefined}
            onClick={() => {
              if (undo !== undefined) {
                change(undo)
                remember(undefined)
              } else {
                remember(answer)
                change(initial)
              }
            }}
          >
            <RotateCcw size={15} aria-hidden />
            {undo !== undefined ? 'Undo reset' : 'Reset SQL'}
          </button>
        )}
      </div>
      <div role="status" className="sql-status">
        {busy
          ? 'Running SQLite…'
          : output && <p className={output.problem ? 'sql-problem' : ''}>{output.message}</p>}
      </div>
      {output?.grids.map((grid, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: SQL output has a fixed order
        <ResultTable key={i} grid={grid} label={`Result ${i + 1}`} />
      ))}
      <details className="sql-limits">
        <summary>How runs work</summary>
        <p>
          Run SQL (Ctrl or ⌘ + Enter) tries your script on a fresh local copy. Only the text is saved.
          Each run allows 4 seconds, 24 statements, 12,000 characters and 100 rows per result. Use short
          values and up to 12 columns. Database settings and external files are unavailable.
        </p>
        {lead && (
          <p>
            Only {lead.id === 'practice' ? 'Check work' : 'Check evidence'} records an attempt. It checks
            the result on these records and a changed file. Keep columns in the requested order.
            Equivalent answers can work.
          </p>
        )}
      </details>
    </div>
  )
}

function download(sql: string) {
  const url = URL.createObjectURL(new Blob([sql], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'detective.sql'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Notebook({ answer, change, completed = [] }: EditorProps) {
  const draft = unpack(answer)
  const [pending, confirm] = useState<{ next: string; snapshot: string }>()
  const waiting = pending?.snapshot === answer ? pending.next : undefined
  if (!draft) return <p role="alert">This notebook could not be opened. Check the backup in My data.</p>
  const { id, sql, notes } = draft
  const file = files.find((f) => f.id === id)
  const switchFile = (next: string) => {
    change(pack(next, starter(next), notes))
    confirm(undefined)
  }
  return (
    <div className="sql-notebook">
      <p>
        The 16 Tide Atlas clues stay here. To design your own database, open the{' '}
        <a href="#/cs50sql/tools/casebook">Case database</a>.
      </p>
      <details className="sql-board">
        <summary>
          <NotebookPen size={19} aria-hidden />
          Collected clues ({story.filter((f) => completed.includes(f.id)).length} of {story.length})
        </summary>
        <ol>
          {story.map((f) => (
            <li key={f.id}>
              <a href={`#/learn/${f.id}`}>{f.lesson.title}</a>
              <p>{completed.includes(f.id) ? f.lesson.clue : f.lesson.question}</p>
            </li>
          ))}
        </ol>
      </details>
      <details className="sql-notes">
        <summary>My investigation notes</summary>
        <label className="plugin-editor">
          What do you know, and what still needs proof?
          <textarea
            rows={5}
            maxLength={notesLimit}
            value={notes}
            onChange={(event) => change(pack(id, sql, event.target.value))}
          />
        </label>
        <p>
          Notes stay with this notebook across practice files. Your My data backup includes them. SQL
          downloads leave them out.
        </p>
      </details>
      <label>
        Practice file
        <select
          value={waiting ?? id}
          onChange={(event) => {
            const next = event.currentTarget.value
            if (next === id) confirm(undefined)
            else if (sql === starter(id)) switchFile(next)
            else confirm({ next, snapshot: answer })
          }}
        >
          <option value="new">My own case</option>
          {files.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label} · {f.lesson.title}
            </option>
          ))}
        </select>
      </label>
      {waiting && (
        <div className="note notice">
          <p>Opening another file replaces your saved script. Download it first to keep a copy.</p>
          <div className="sql-tools">
            <button type="button" className="secondary" onClick={() => switchFile(waiting)}>
              Replace script
            </button>
            <button type="button" className="bare" onClick={() => confirm(undefined)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {file ? (
        <Tables key={id} file={file.lesson.file} />
      ) : (
        <details open>
          <summary>Design your own mystery</summary>
          <p>
            Invent a missing object and two possible locations. Write your question as a SQL comment
            starting with --. Replace the example with your own tables, link them with keys and add a
            clue that could be misleading.
          </p>
          <p>
            Run a query that solves your case. Change one clue and predict how the answer will change.
            Explain the evidence and one limitation in a comment. Save a copy as a .sql file.
          </p>
        </details>
      )}
      <Console
        key={id}
        answer={sql}
        change={(value) => {
          confirm(undefined)
          change(pack(id, value, notes))
        }}
        locked={false}
        initial={starter(id)}
        file={file?.lesson.file ?? emptyFile}
      />
      <button
        type="button"
        className="secondary"
        onClick={() => download(script(file?.lesson.file, sql))}
      >
        <Download size={17} aria-hidden />
        Download SQL
      </button>
    </div>
  )
}

export default function Editor(props: EditorProps) {
  if (!props.exercise) return <Notebook {...props} />
  const assignment = assignments.get(props.exercise)
  if (!assignment) return null
  const finding = findingFor(props.exercise)
  const draft = decode(finding, props.answer)
  if (!draft) return null
  return (
    <>
      <Console
        {...props}
        file={assignment.lesson.file}
        lead={assignment.lead}
        initial={assignment.lead.starter}
        answer={draft.sql}
        change={(sql) => props.change(encode(finding, sql, draft.choice))}
      />
      {finding && (
        <fieldset className="sql-conclusion" disabled={props.locked}>
          <legend>{finding.question}</legend>
          {finding.choices.map(([option], i) => (
            <label key={option}>
              <input
                type="radio"
                name="finding"
                checked={draft.choice === i}
                onChange={() => props.change(encode(finding, draft.sql, i))}
              />
              {option}
            </label>
          ))}
        </fieldset>
      )}
    </>
  )
}
