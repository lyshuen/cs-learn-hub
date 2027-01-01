import { stages, type PythonDraft, type ProjectPlan } from '../engine/python/draft'
import { checkProject, projectFiles, stageLabels } from '../engine/python/project'
import { useJob } from '../engine/useJob'

export function ProjectPlanPanel({
  draft,
  change,
}: {
  draft: PythonDraft
  change: (d: PythonDraft) => void
}) {
  const plan = draft.plan ?? {}
  const reviewed = plan.reviewed ?? []
  const job = useJob<boolean>(JSON.stringify(draft))
  const update = (patch: ProjectPlan) => change({ ...draft, plan: { ...plan, ...patch } })
  function check() {
    job.start(async (signal) => {
      const result = await checkProject(draft, signal)
      signal.throwIfAborted()
      update({ check: result })
      return true
    })
  }
  const download = () => {
    const link = document.createElement('a')
    link.download = 'python-project.zip'
    link.href = URL.createObjectURL(
      new Blob([new Uint8Array(projectFiles(draft))], { type: 'application/zip' }),
    )
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
  const field = (key: keyof typeof stageLabels | 'requirements' | 'expected', label: string) => (
    <label>
      {label}
      <textarea
        rows={3}
        maxLength={1000}
        value={plan[key] ?? ''}
        onChange={(e) =>
          update({ [key]: e.target.value, ...(key === 'expected' ? { check: undefined } : {}) })
        }
      />
    </label>
  )
  return (
    <details className="py-project-brief pp-plan">
      <summary>Project checklist · {reviewed.length} of 5 reviewed</summary>
      <p>
        Use invented examples. Keep your planning notes here between visits. The checklist belongs to
        your own project and is separate from lesson progress.
      </p>
      <h2>Self-review</h2>
      {stages.map((key, i) => (
        <fieldset key={key}>
          <legend>
            {i + 1} · {['Scope', 'Design', 'Build', 'Test and revise', 'Hand over'][i]}
          </legend>
          {field(key, stageLabels[key])}
          <label className="pp-tick">
            <input
              type="checkbox"
              checked={reviewed.includes(key)}
              onChange={(e) =>
                update({
                  reviewed: e.target.checked ? [...reviewed, key] : reviewed.filter((k) => k !== key),
                })
              }
            />
            {
              [
                'I can explain who benefits.',
                'I can explain each helper.',
                'I tried both inputs.',
                'I reran earlier tests.',
                'Someone else could reproduce my example.',
              ][i]
            }
          </label>
          <a href={`#/learn/p-capstone-${['scope', 'design', 'build', 'revise', 'handoff'][i]}`}>
            Practise this step
          </a>
        </fieldset>
      ))}
      <h2>Local checks</h2>
      {field('expected', 'Expected output for the current Program input, including any prompts')}
      <p>
        Check the output and run your tests. Give at least three helpers a matching test each, such as
        test_total for total. You decide whether the tests cover important mistakes.
      </p>
      <button type="button" className="secondary" onClick={job.busy ? job.stop : check}>
        {job.busy ? 'Stop project check' : 'Check my project'}
      </button>
      <p role="status">
        {job.busy
          ? 'Checking…'
          : (job.problem ??
            (plan.check
              ? (plan.check.ok ? 'Passed. ' : 'Try again. ') + plan.check.message
              : 'No local check for this revision yet.'))}
      </p>
      <h2>Outside the Hub</h2>
      {field(
        'requirements',
        'External dependencies, one package per line. Leave blank for standard library only.',
      )}
      <p>
        The ZIP includes both Python files, Program input, expected output, handover instructions and
        requirements. Your other notes and self-review stay out of it. Read the files before sharing.
      </p>
      <button type="button" className="secondary" onClick={download}>
        Download handover ZIP
      </button>
      <p>
        In a separate environment, run python -m pytest and demonstrate an unseen input. For formal
        submission, check the official requirements for a detailed README and a video of up to three
        minutes. The Hub collects no recordings and cannot award Harvard credit.
      </p>
    </details>
  )
}
