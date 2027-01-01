import type { EditorProps } from '../../engine/plugin'
import { drills } from './catalog'
import { usePython } from '../../app/usePython'
import './lab.css'
export function Runner({ code, tests = '' }: { code: string; tests?: string }) {
  const { job, busy, run, stop } = usePython({ code, tests, input: '', notes: '' })
  return (
    <div className="ai-run">
      <button
        className="secondary"
        type="button"
        onClick={() => (busy ? stop() : run(tests ? 'tests' : 'program'))}
      >
        {busy ? 'Stop' : tests ? 'Run tests' : 'Run program'}
      </button>
      <pre role="status">
        {job?.state === 'done'
          ? (job.result.problem ??
            (job.result.output ||
              (tests
                ? job.result.ok
                  ? 'Tests passed'
                  : 'Check your assertions'
                : 'Finished without printed output.')))
          : busy
            ? 'Running…'
            : job?.state === 'failed'
              ? 'Stopped. Your draft is safe.'
              : ''}
      </pre>
    </div>
  )
}
export default function Editor({ exercise, answer, change, locked }: EditorProps) {
  const item = drills.get(exercise ?? '')
  if (!item) return null
  if (item.options)
    return (
      <fieldset className="ai-choice" disabled={locked}>
        <legend>Your prediction</legend>
        {item.options.map((opt) => (
          <label key={opt}>
            <input type="radio" name="ai-choice" checked={answer === opt} onChange={() => change(opt)} />
            {opt}
          </label>
        ))}
      </fieldset>
    )
  if (item.code)
    return (
      <div className="ai-code">
        <label>
          Python function
          <textarea
            data-plugin-answer=""
            rows={9}
            value={answer}
            spellCheck={false}
            autoCapitalize="off"
            readOnly={locked}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <details>
          <summary>Inspect the test cases</summary>
          <pre>{item.study.program?.tests}</pre>
        </details>
        {!locked && <Runner code={answer} tests={item.study.program?.tests} />}
      </div>
    )
  return (
    <label className="ai-answer">
      {Number.isFinite(Number(item.exercise.example))
        ? 'Number (use decimals for fractions)'
        : 'Short answer'}
      <input
        data-plugin-answer=""
        autoComplete="off"
        spellCheck={false}
        maxLength={160}
        value={answer}
        readOnly={locked}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  )
}
