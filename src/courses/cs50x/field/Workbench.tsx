import { strToU8, zipSync } from 'fflate'
import type { EditorProps } from '../../../engine/plugin'
import { runPython } from '../../../engine/python/client'
import { useJob } from '../../../engine/useJob'
import { limits, unpack, type Project } from './project'

const labels: Partial<Record<keyof Project, string>> = {
  title: 'Project name',
  user: 'Who will use this?',
  constraint: 'A real constraint',
  first: 'First example and expected result',
  second: 'Second example and expected result',
  exclude: 'Out of scope',
  design: 'Why Python? What state and reusable helper will you need?',
  code: 'project.py',
  input: 'Sample input · one value per line',
  tests: 'test_project.py',
  notes: 'Failure, fix and limits of your tests',
  instructions: 'Setup and usage instructions',
  walkthrough: 'Private walkthrough · aim for three minutes or less',
}
function download(p: Project) {
  const readme = [
    'Python 3.12 · Run python3 project.py',
    'Sample input is in input.txt. Tests use functions named test_… in test_project.py.',
    ...Object.entries(labels)
      .filter(([k]) => !['code', 'input', 'tests'].includes(k))
      .map(([k, label]) => `${label}\n${p[k as keyof Project]}`),
  ].join('\n\n')
  const contents: Record<string, string> = {
    'project.py': p.code,
    'input.txt': p.input,
    'README.txt': readme,
    'test_project.py': p.tests,
  }
  if (p.checkpoint)
    Object.assign(contents, { 'checkpoint.py': p.checkpoint, 'checkpoint-input.txt': p.example })
  const bytes = zipSync(Object.fromEntries(Object.entries(contents).map(([k, v]) => [k, strToU8(v)])))
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/zip' }))
  link.download = 'cs50x-project.zip'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
type Result = { text: string; save?: boolean }
export default function Workbench({ answer, change }: EditorProps) {
  const data = unpack(answer)
  const job = useJob<Result>(answer)
  if (!data) return <p role="alert">This project cannot be read. Restore a backup from My data.</p>
  const p = data
  const update = (parts: Partial<Project>) => change(JSON.stringify({ ...p, ...parts }))
  const control = (k: keyof Project, rows = 2) => (
    <label className="plugin-editor" key={k}>
      {labels[k]}
      <textarea
        spellCheck={false}
        autoCapitalize="off"
        maxLength={limits[k]}
        value={p[k]}
        rows={rows}
        onChange={(e) => update({ [k]: e.target.value })}
      />
    </label>
  )
  const run = (mode: 'sample' | 'tests' | 'compare') =>
    job.start(async (signal) => {
      const result = await runPython(p.code, signal, mode === 'tests' ? p.tests : '', p.input)
      const show = (r: typeof result) =>
        `${r.ok ? 'Finished' : 'Stopped'}\n${r.problem ?? r.output ?? ''}`
      if (mode !== 'compare') return { text: show(result), save: mode === 'sample' && result.ok }
      const previous = await runPython(p.checkpoint, signal, '', p.input)
      return { text: `Checkpoint\n${show(previous)}\n\nCurrent revision\n${show(result)}` }
    })
  return (
    <div className="fx-project">
      <p>
        Build a Python program in this browser. Use invented data. Your code stays on this device unless
        you share the download.
      </p>
      <details open>
        <summary>1　Plan the project</summary>
        <div className="fx-grid">
          {(['title', 'user', 'constraint', 'exclude', 'first', 'second'] as const).map((k) =>
            control(k),
          )}
        </div>
      </details>
      <section>
        <h2>2　Sketch the design</h2>
        {control('design', 3)}
      </section>
      <section>
        <h2>3　Build a working version</h2>
        <p>
          Read lines with input() and show the result with print(). For automated tests, keep input
          inside a main function called under <code>if __name__ == "__main__"</code>.
        </p>
        {control('code', 10)}
        {control('input', 3)}
        <div className="fx-pieces">
          <button type="button" disabled={!p.code.trim() || job.busy} onClick={() => run('sample')}>
            Run project
          </button>
          <button
            type="button"
            disabled={!job.result?.save || job.busy}
            onClick={() => update({ checkpoint: p.code, example: p.input })}
          >
            {p.checkpoint ? 'Replace checkpoint' : 'Save checkpoint'}
          </button>
        </div>
        {p.checkpoint && (
          <details>
            <summary>Saved checkpoint</summary>
            <pre>{`${p.checkpoint}\n\nSample input\n${p.example}`}</pre>
          </details>
        )}
      </section>
      <section>
        <h2>4　Check a revision</h2>
        <p>
          Use the same input on both versions. Try an edge case, then repeat your original working
          example.
        </p>
        <button
          type="button"
          disabled={!p.code.trim() || !p.checkpoint || job.busy}
          onClick={() => run('compare')}
        >
          Compare versions
        </button>
        <details>
          <summary>Write and run Python tests</summary>
          <p>
            Import your helper with <code>from project import helper</code>. Write functions named test_…
            with no parameters and use assert to check each example.
          </p>
          {control('tests', 6)}
          <button
            type="button"
            disabled={!p.tests.trim() || !p.code.trim() || job.busy}
            onClick={() => run('tests')}
          >
            Run tests
          </button>
        </details>
        <pre className="fx-output" role="status">
          {job.busy
            ? 'Running…'
            : (job.problem ?? job.result?.text ?? 'Run a sample to see the output.')}
        </pre>
        {control('notes', 3)}
      </section>
      <section>
        <h2>5　Share privately</h2>
        {control('instructions', 3)}
        {control('walkthrough', 4)}
        <p>
          Ask a second person to run the program and try an unplanned input. The ZIP includes your
          source, tests, notes, input and any saved checkpoint.
        </p>
        <button type="button" disabled={!p.code.trim()} onClick={() => download(p)}>
          Download project ZIP
        </button>
      </section>
    </div>
  )
}
