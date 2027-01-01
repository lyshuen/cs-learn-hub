import { useLayoutEffect, useRef, useState, type ComponentProps } from 'react'
import { Download, Play, Square, FlaskConical, Terminal } from 'lucide-react'
import { limits, type PythonDraft } from '../engine/python/draft'
import { diagnostic, filenames as names } from '../engine/python/diagnostic'
import { saveFile } from '../ui/studio/Console'
import { usePython } from './usePython'

const typing = { spellCheck: false, autoComplete: 'off', autoCorrect: 'off', autoCapitalize: 'none' }

function Field({ name, ...props }: ComponentProps<'textarea'> & { name: keyof typeof limits }) {
  const [paste, warn] = useState<{ previous: string; free: number }>()
  const limit = limits[name]
  const message =
    paste && paste.previous === props.value
      ? `Paste cancelled. This field fits ${limit} characters. You have room for ${paste.free} more.`
      : typeof props.value === 'string' && props.value.length === limit
        ? `You’ve reached the limit of ${limit} characters.`
        : ''
  return (
    <>
      <textarea
        {...props}
        maxLength={limit}
        onPaste={(event) => {
          const { value, selectionEnd, selectionStart } = event.currentTarget
          const free = limit - value.length + selectionEnd - selectionStart
          if (event.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n').length > free) {
            event.preventDefault()
            warn({ previous: value, free })
          } else warn(undefined)
        }}
        onChange={(event) => {
          warn(undefined)
          props.onChange?.(event)
        }}
      />
      {!props.hidden && message && (
        <p className="py-limit" role="alert">
          {message}
        </p>
      )}
    </>
  )
}

function revealLine(field: HTMLTextAreaElement, start: number, end: number) {
  field.focus({ preventScroll: true })
  field.setSelectionRange(start, end)
  // Selecting text alone can leave it offscreen. Measure the wrapped prefix at
  // the real editor width, including on phones and with enlarged text.
  if (field.scrollHeight > field.clientHeight) {
    const prefix = field.cloneNode(false) as HTMLTextAreaElement
    prefix.setAttribute('aria-hidden', 'true')
    prefix.tabIndex = -1
    prefix.value = `${field.value.slice(0, start)}x`
    Object.assign(prefix.style, {
      position: 'absolute',
      visibility: 'hidden',
      width: `${field.clientWidth}px`,
      height: '0',
      minHeight: '0',
      overflow: 'hidden',
    })
    field.after(prefix)
    const style = getComputedStyle(field)
    const middle =
      prefix.scrollHeight - parseFloat(style.paddingBottom) - parseFloat(style.lineHeight) / 2
    prefix.remove()
    field.scrollTop = middle - field.clientHeight / 2
  }
  field.scrollIntoView({ block: 'center', behavior: 'instant' })
}

function runStatus(job: ReturnType<typeof usePython>['job']) {
  if (!job) return 'Ready'
  if (job.state === 'loading') return 'Loading Python…'
  if (job.state === 'running') return 'Running…'
  if (job.state !== 'done' || job.result.problem) return 'Stopped'
  if (job.mode === 'tests') return job.result.ok ? 'Tests passed' : 'Check the tests'
  return job.result.ok ? 'Finished' : 'Check the program'
}

export function PythonEditor({
  draft,
  edited,
  canReset,
  warning,
  change,
}: {
  draft: PythonDraft
  edited: boolean
  canReset: boolean
  warning: boolean
  change: (draft?: PythonDraft) => void
}) {
  const { job, busy, run, stop } = usePython(draft)
  const [file, select] = useState<keyof typeof names>('code')
  const [pending, confirm] = useState<PythonDraft>()
  // Expire destructive actions if another tab replaces this draft in the meantime.
  const reset = pending === draft
  const cancel = useRef<HTMLButtonElement>(null)
  const resetButton = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    if (reset) cancel.current?.focus()
  }, [reset])
  const source = useRef<HTMLTextAreaElement>(null)
  const filename = names[file]
  const update = (field: keyof typeof limits, value: string) => {
    confirm(undefined)
    const edited = { ...draft, [field]: value }
    if (edited.plan && field !== 'notes') edited.plan = { ...edited.plan, check: undefined }
    change(edited)
  }
  const result = job?.state === 'done' ? job.result : undefined
  const output = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const panel = output.current
    if (panel) panel.scrollTop = result && !result.ok ? panel.scrollHeight : 0
  }, [result])
  const error = result && !result.ok && diagnostic(draft, result.output)
  const status = runStatus(job)
  return (
    <>
      <div className="py-desk">
        <section className="py-source" aria-label="Python editor">
          <div className="py-tabs">
            {(['code', 'tests'] as const).map((field) => (
              <button
                key={field}
                type="button"
                aria-pressed={file === field}
                onClick={() => select(field)}
              >
                {names[field]}
              </button>
            ))}
          </div>
          {(['code', 'tests'] as const).map((field) => (
            <Field
              key={field}
              name={field}
              hidden={field !== file}
              ref={field === file ? source : undefined}
              aria-label={names[field]}
              aria-describedby="py-cap"
              {...typing}
              rows={15}
              readOnly={busy}
              value={draft[field]}
              placeholder={field === 'code' ? 'print("Hello!")' : 'from project import …'}
              onChange={(e) => update(field, e.target.value)}
              onKeyDown={(event) => {
                if (
                  (event.ctrlKey || event.metaKey) &&
                  event.key === 'Enter' &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault()
                  if (!event.repeat) run(field === 'code' ? 'program' : 'tests')
                }
              }}
            />
          ))}
          <div className="py-file-actions">
            <button
              type="button"
              onClick={() => saveFile(draft[file], 'text/x-python;charset=utf-8', filename)}
            >
              <Download size={16} aria-hidden /> Download {filename}
            </button>
            <span id="py-cap">
              {draft[file].length} / {limits[file]}
            </span>
          </div>
        </section>
        <section className="py-console" aria-label="Run Python">
          <label htmlFor="py-stdin">Program input</label>
          <span id="py-stdin-tip">
            One line for each <code>input()</code> call
          </span>
          <Field
            name="input"
            id="py-stdin"
            {...typing}
            aria-describedby="py-stdin-tip"
            readOnly={busy}
            rows={2}
            placeholder="Optional"
            value={draft.input}
            onChange={(e) => update('input', e.target.value)}
          />
          <div className="actions">
            {busy ? (
              <button type="button" className="primary" onClick={stop}>
                <Square size={16} aria-hidden /> Stop
              </button>
            ) : (
              <button
                type="button"
                className="primary"
                aria-keyshortcuts={file === 'code' ? 'Control+Enter Meta+Enter' : undefined}
                onClick={() => run('program')}
              >
                <Play size={17} aria-hidden /> Run
              </button>
            )}
            <button
              type="button"
              className="secondary"
              disabled={busy}
              aria-keyshortcuts={file === 'tests' ? 'Control+Enter Meta+Enter' : undefined}
              onClick={() => run('tests')}
            >
              <FlaskConical size={17} aria-hidden /> Run tests
            </button>
          </div>
          <div className="py-output-label">
            <h2>
              <Terminal size={19} aria-hidden /> Output
            </h2>
            <span
              role="status"
              aria-atomic="true"
              className={result ? (result.ok ? 'py-success' : 'py-error') : ''}
            >
              {status}
            </span>
          </div>
          {result?.problem && (
            <p className="py-problem" role="alert">
              {result.problem}
            </p>
          )}
          {error && (
            <button
              type="button"
              className="py-jump"
              onClick={() => {
                select(error.file)
                requestAnimationFrame(() => {
                  const field = source.current
                  if (!field || field.value !== draft[error.file].replace(/\r\n?/g, '\n')) return
                  revealLine(field, error.start, error.end)
                })
              }}
            >
              Show line {error.line} in {names[error.file]}
            </button>
          )}
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keep long output scrollable by keyboard in all browsers. */}
          <section ref={output} className="py-output" aria-label="Python output" tabIndex={0}>
            {result
              ? result.output ||
                (result.problem
                  ? 'No output was collected.'
                  : 'No output. Try print() to display a value.')
              : job?.state === 'running' && job.output
                ? job.output
                : busy
                  ? 'You can stop the run at any time.'
                  : 'Run your program to see what it prints.'}
          </section>
          {result && !result.ok && result.output.includes('EOFError: EOF when reading a line') && (
            <p className="py-problem">
              Add one line to Program input for each call to input(), then run again.
            </p>
          )}
          <p className="py-runtime-info">The first run loads about 25 MB. Code runs in this browser.</p>
        </section>
      </div>
      <div className="py-save">
        <span>
          {edited
            ? warning
              ? 'Changes in this tab'
              : 'Edits saved on this device'
            : 'Edit either file to save your own copy.'}
        </span>
        {edited && canReset && !reset && (
          <button ref={resetButton} type="button" disabled={busy} onClick={() => confirm(draft)}>
            Reset this program
          </button>
        )}
        {edited && canReset && reset && (
          <>
            <span role="alert">
              Replace both files, input and notes with the original?
              {draft.plan && ' This also clears your project checklist.'}
            </span>
            <button
              ref={cancel}
              type="button"
              onClick={() => {
                confirm(undefined)
                requestAnimationFrame(() => resetButton.current?.focus())
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                confirm(undefined)
                change()
                source.current?.focus()
              }}
            >
              Replace my edits
            </button>
          </>
        )}
      </div>
      <details className="py-info">
        <summary>How to run and test your code</summary>
        <p>
          Run executes project.py. Run tests imports test_project.py and calls each function whose name
          starts with <code>test_</code>. Give it no arguments and use <code>assert</code> to check the
          result. Keep calls to <code>input()</code> inside a function and call it under{' '}
          <code>if __name__ == "__main__":</code> to avoid reading input during imports.
        </p>
        <p>
          CPython 3.12 runs in a separate worker. Each run gets a fresh folder, a 4-second time limit, 64
          MB of interpreter memory, 16 KB of output and up to 64 KB per scratch file. Only the bundled
          standard library is available. No network, system files, third-party packages or pytest.
        </p>
        <p>
          Use four spaces to indent. In the editor press Ctrl+Enter or Command+Enter to run the open
          file. Press Tab to leave the editor. Your edits are included in{' '}
          <a href="#/cs50p/data">My data</a>. Only run code you understand, and keep private information
          out of your files.
        </p>
      </details>
      <label className="py-notes" htmlFor="py-notes">
        Project notes
      </label>
      <Field
        id="py-notes"
        name="notes"
        rows={3}
        value={draft.notes}
        placeholder="Who is this for? What did you test or change?"
        onChange={(e) => update('notes', e.target.value)}
      />
    </>
  )
}
