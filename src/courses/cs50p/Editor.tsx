import { splitRepair } from '../../curriculum/cs50p/practice/faults'
import type { EditorProps } from '../../engine/plugin'
import { useJob } from '../../engine/useJob'
import { runPython } from '../../engine/python/client'
import { limits } from '../../engine/python/draft'
import { codingTask } from '../../curriculum/cs50p/practice'
import './practice.css'

export default function Editor({ exercise, answer, locked, change }: EditorProps) {
  const trial = codingTask(exercise ?? '')
  const [cause, body] = trial.diagnosis ? (splitRepair(answer) ?? ['', '']) : ['', answer]
  const tests = !!trial.problem.suite
  const job = useJob<string>(answer)
  const run = () =>
    job.start(async (signal) => {
      const draft = trial.draft(answer)
      const r = await runPython(draft.code, signal, trial.problem.preview ?? draft.tests)
      return [r.output, r.problem].filter(Boolean).join('\n') || 'No output.'
    })
  return (
    <div className="pp-editor">
      {trial.diagnosis && (
        <>
          <details>
            <summary>Original draft</summary>
            <pre className="pp-original">{trial.problem.broken}</pre>
          </details>
          <fieldset className="pp-reasons" disabled={locked}>
            <legend>What goes wrong in the original?</legend>
            {trial.diagnosis.choices.map((v) => (
              <label key={v}>
                <input
                  type="radio"
                  data-diagnosis=""
                  name="diagnosis"
                  value={v}
                  checked={cause === v}
                  onChange={() => change(JSON.stringify([v, body]))}
                />
                {v}
              </label>
            ))}
          </fieldset>
        </>
      )}
      <label className="plugin-editor">
        {tests ? 'test_project.py' : 'project.py'}
        <textarea
          data-plugin-answer=""
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          readOnly={locked}
          rows={9}
          maxLength={tests ? limits.tests : limits.code}
          value={body}
          onChange={(e) =>
            change(trial.diagnosis ? JSON.stringify([cause, e.target.value]) : e.target.value)
          }
        />
      </label>
      <div className="pp-run">
        <button
          type="button"
          className="secondary"
          disabled={!body.trim()}
          onClick={job.busy ? job.stop : run}
        >
          {job.busy ? 'Stop run' : tests ? 'Try a working version' : 'Run examples'}
        </button>
        <small>Practice runs leave progress unchanged.</small>
      </div>
      {(job.busy || job.problem || job.result) && (
        <pre
          className="pp-output"
          role="status"
          aria-label="Practice output"
          tabIndex={job.result || job.problem ? 0 : undefined}
        >
          {job.busy ? 'Running Python…' : (job.problem ?? job.result)}
        </pre>
      )}
    </div>
  )
}
