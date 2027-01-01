import { strToU8, zipSync } from 'fflate'
import type { EditorProps } from '../../../engine/plugin'
import { milestones, readPlan } from './plan'
import './studio.css'

const files = import.meta.glob<string>(
  [
    './kit/*.py',
    './kit/requirements.txt',
    './kit/README.md',
    './kit/harbour/*.py',
    './kit/harbour/migrations/*.py',
    './kit/harbour/templates/*.html',
  ],
  { query: '?raw', import: 'default', eager: true },
)
function save(name: string, blob: Blob) {
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.href = url
  link.download = name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}
function kit() {
  const archive = zipSync(
    Object.fromEntries(Object.entries(files).map(([path, source]) => [path.slice(6), strToU8(source)])),
  )
  save('harbour-desk.zip', new Blob([new Uint8Array(archive)], { type: 'application/zip' }))
}
export default function Workshop({ answer, change, locked }: EditorProps) {
  const values = readPlan(answer)
  if (!values) return null
  return (
    <div className="studio-bench">
      <h2>Harbour desk · local lab</h2>
      <p>
        Extract the ZIP and start with README.md. Run a Git conflict in disposable folders, migrate a
        Django database and test a return with two accounts. Requires Git, Python 3.12 and a connection
        to install dependencies.
      </p>
      <button type="button" onClick={kit}>
        Download Git and Django lab
      </button>
      <h2>Your own application</h2>
      <p>
        Choose a different problem. Keep source files locally. Use the{' '}
        <a href="#/cs50w/tools/portfolio">studio portfolio</a> to rehearse a browser interface. Record
        actual Django results separately. These notes are self-assessment and do not award credit.
      </p>
      <p>
        {values.filter((s) => s.trim()).length} of 6 milestones with notes · 1,500 characters each. Leave
        out credentials and personal data.
      </p>
      {milestones.map((label, i) => (
        <label key={label}>
          {i + 1}. {label}
          <textarea
            rows={4}
            maxLength={1500}
            value={values[i]}
            disabled={locked}
            onChange={(e) => {
              const next = values.slice()
              next[i] = e.target.value
              const draft = JSON.stringify(next)
              if (readPlan(draft)) change(draft)
            }}
          />
        </label>
      ))}
      <button
        type="button"
        onClick={() =>
          save(
            'project-notes.txt',
            new Blob([milestones.map((m, i) => `${m}\n${values[i]}`).join('\n\n')], {
              type: 'text/plain',
            }),
          )
        }
      >
        Download my notes
      </button>
    </div>
  )
}
