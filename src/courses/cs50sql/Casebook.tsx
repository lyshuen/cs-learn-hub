import { useState } from 'react'
import { FolderOpen, Download } from 'lucide-react'
import type { EditorProps } from '../../engine/plugin'
import { run } from '../../engine/sql/client'
import { useJob } from '../../engine/useJob'
import { ResultTable } from '../../ui/ResultTable'
import { emptyFile } from './notebook'
import { Links } from './EvidenceTools'
import { type Draft, type Field, fields, empty, readDraft, rubric } from './projectDraft'
import { sample, importCase, exportCase } from './projectFiles'
import { rebuild, type Report } from './rebuild'
import './detective.css'
import './casebook.css'

const chapters = ['Scope', 'Diagram', 'Schema', 'Operations', 'Compare', 'Handover']
function download(d: Draft) {
  const link = document.createElement('a')
  link.download = 'case-database.zip'
  link.href = URL.createObjectURL(new Blob([new Uint8Array(exportCase(d))], { type: 'application/zip' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
function Results({ result }: { result: Report }) {
  return (
    <div className="case-results">
      {result.links && (
        <>
          <h3>Declared links</h3>
          <ResultTable grid={result.links} label="Declared foreign keys" />
        </>
      )}
      {(['original', 'changed'] as const).map(
        (kind) =>
          result[kind] && (
            <div key={kind}>
              <h3>{kind === 'original' ? 'Original file' : 'Changed file'}</h3>
              {result[kind].map((grid, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: statement order identifies each report
                <ResultTable key={i} grid={grid} label={`${kind} report ${i + 1}`} />
              ))}
            </div>
          ),
      )}
      {result.checks.length > 0 && (
        <ul>
          {result.checks.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
export default function Casebook({ answer, change }: EditorProps) {
  const [chapter, select] = useState(0)
  const [pending, offer] = useState<{ label: string; draft: Draft }>()
  const [notice, say] = useState('')
  const d = readDraft(answer) ?? empty
  const { reviewed, ...work } = d
  const job = useJob<Report>(JSON.stringify(work))
  function save(draft: Draft) {
    offer(undefined)
    const next = JSON.stringify(draft)
    if (!readDraft(next)) {
      say('Shorten this entry. The saved project can hold 20,000 characters including formatting.')
      return
    }
    say('')
    change(next)
  }
  function propose(label: string, draft: Draft) {
    say('')
    offer({ label, draft })
  }
  async function upload(file: File) {
    offer(undefined)
    try {
      if (file.size > 96000) throw Error()
      propose('imported project', importCase(new Uint8Array(await file.arrayBuffer())))
    } catch {
      say('Choose a complete, uncompressed Case database ZIP up to 96 KB. Your draft is unchanged.')
    }
  }
  function field(k: Field, label: string, rows = 6) {
    const [name, max] = fields[k]
    return (
      <label className="case-field">
        <strong>{name}</strong>
        <span>{label}</span>
        <textarea
          aria-label={name}
          spellCheck={!name.endsWith('.sql')}
          rows={rows}
          maxLength={max}
          value={d[k]}
          onChange={(e) => save({ ...d, [k]: e.target.value, reviewed: [] })}
        />
        <small>
          {d[k].length} / {max}
        </small>
      </label>
    )
  }
  function test(mode: Parameters<typeof rebuild>[2]) {
    job.start((signal) =>
      rebuild(d, (sql, report) => run({ file: emptyFile, sql, report }, signal), mode),
    )
  }
  return (
    <div className="casebook">
      <header>
        <strong>
          <FolderOpen aria-hidden size={21} /> Original investigation
        </strong>
        <p>
          Work with invented records. Each run starts with an empty SQLite file on this device. Your{' '}
          <a href="#/cs50sql/tools/desk">Detective notebook</a> stays separate.
        </p>
        <div className="sql-tools">
          <button type="button" className="secondary" onClick={() => propose('radio example', sample)}>
            Try radio example
          </button>
          <button type="button" className="secondary" onClick={() => propose('empty project', empty)}>
            Start empty
          </button>
        </div>
      </header>
      <fieldset className="case-steps" aria-label="Project milestones">
        {chapters.map((name, i) => (
          <button type="button" key={name} aria-pressed={chapter === i} onClick={() => select(i)}>
            {i + 1} · {name}
          </button>
        ))}
      </fieldset>
      <section className="case-card">
        <h2>{chapters[chapter]}</h2>
        {chapter === 0 &&
          field(
            'design',
            'Who will use your database? Name their decision and a question outside the scope. Add your entities, key choices, trade-offs and limitations as you go.',
            10,
          )}
        {chapter === 1 && (
          <>
            {field(
              'diagram',
              'Write one parent-to-many link per line, such as radios.id → slips.radio. Use -> or → and add (optional) to a nullable child key. Describe other relationships in plain text.',
              4,
            )}
            {d.diagram.trim() && <Links lines={d.diagram.trim().split('\n')} />}
            <p>
              Include a text description in DESIGN.md. Check both directions against the declared keys
              below.
            </p>
          </>
        )}
        {chapter === 2 && (
          <>
            {field(
              'schema',
              'Create related tables with primary and foreign keys. Use -- comments to explain constraints. Add an index or view where it helps.',
              9,
            )}
            <p>
              After adding a valid pair in Operations, test two rules. Each insert runs against a
              separate copy of the original data.
            </p>
            {field('reject1', 'Try a missing parent.', 3)}
            {field('reject2', 'Break a different rule, such as a duplicate key.', 3)}
          </>
        )}
        {chapter === 3 && (
          <>
            {field(
              'data',
              'Insert a linked pair and more invented records. Include a correction and show how to retain or remove old records.',
              7,
            )}
            {field(
              'queries',
              'Write a read-only report. Add a -- comment describing the decision. Give rows a stable order for comparison.',
              6,
            )}
          </>
        )}
        {chapter === 4 && (
          <>
            {field('change', 'Change a clue on a fresh copy before the same report runs.', 4)}
            {field(
              'prediction',
              'Which rows should differ and why? Record your prediction before checking.',
              3,
            )}
            <p>
              Compare your prediction with both reports. Add evidence for a view or index to DESIGN.md.
              Try EXPLAIN QUERY PLAN on a report before and after indexing.
            </p>
          </>
        )}
        {chapter === 5 && (
          <>
            {field(
              'design',
              'Give a short walkthrough. Explain the change, a design trade-off and one conclusion your data cannot support. Reopen your exported ZIP and rebuild both files.',
              8,
            )}
            <fieldset>
              <legend>
                Human review · {reviewed.length} of {rubric.length}
              </legend>
              <p>
                Ask a reader to check the evidence or review it yourself. Editing any file clears these
                marks. Running SQL never awards them.
              </p>
              {rubric.map((item, i) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    checked={reviewed.includes(i)}
                    onChange={(e) =>
                      save({
                        ...d,
                        reviewed: e.target.checked ? [...reviewed, i] : reviewed.filter((x) => x !== i),
                      })
                    }
                  />
                  {item}
                </label>
              ))}
            </fieldset>
            <p>
              A private walkthrough of up to three minutes is optional here. The{' '}
              <a href="https://cs50.harvard.edu/sql/project/">official Harvard project</a> has its own
              video, submission and credit requirements.
            </p>
          </>
        )}
      </section>
      <section className="case-card">
        <h2>Rebuild from empty</h2>
        <p>
          Read imported SQL before running. Each file set allows 24 statements, 12,000 SQL characters and
          100 rows per result.
        </p>
        <div className="sql-tools">
          {job.busy ? (
            <button type="button" className="secondary" onClick={job.stop}>
              Stop
            </button>
          ) : (
            <>
              <button type="button" className="secondary" onClick={() => test('inspect')}>
                Inspect schema
              </button>
              <button type="button" className="secondary" onClick={() => test('report')}>
                Run report
              </button>
              <button type="button" className="primary" onClick={() => test('check')}>
                Check both files
              </button>
            </>
          )}
        </div>
        <div role="status">{job.busy ? 'Rebuilding…' : (job.problem ?? job.result?.message)}</div>
        {!job.busy && job.result && <Results result={job.result} />}
      </section>
      <section className="case-card">
        <h2>Project files</h2>
        <p>
          The ZIP contains your work and rebuild instructions. Your private review stays in the My data
          backup. Opening a ZIP never runs the SQL.
        </p>
        <div className="sql-tools">
          <button type="button" className="secondary" onClick={() => download(d)}>
            <Download size={18} aria-hidden />
            Download project ZIP
          </button>
          <label>
            Open project ZIP
            <input
              type="file"
              accept=".zip,application/zip"
              onChange={(e) => {
                const file = e.target.files?.[0]
                e.target.value = ''
                if (file) upload(file)
              }}
            />
          </label>
        </div>
        <div role="status">{notice}</div>
      </section>
      {pending && (
        <dialog
          onCancel={() => offer(undefined)}
          aria-label="Replace project"
          ref={(el) => {
            if (el && !el.open) el.showModal()
          }}
        >
          <strong>Replace this project with the {pending.label}?</strong>
          <p>This replaces all files and clears the private review. Cancel to save a ZIP first.</p>
          <div className="sql-tools">
            <button type="button" className="secondary" onClick={() => offer(undefined)}>
              Cancel
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => {
                job.stop()
                save(pending.draft)
                select(0)
              }}
            >
              Use {pending.label}
            </button>
          </div>
        </dialog>
      )}
    </div>
  )
}
