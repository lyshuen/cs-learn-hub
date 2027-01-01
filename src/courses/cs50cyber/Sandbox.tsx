import { useState } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { studies, weeks } from './catalog'
import { Monitor } from './Scene'
import { checks, unpack, fields, exportText, prompts, type Desk } from './draft'
import { packet } from './cases'
import './city.css'
const tabs = ['Dashboard', 'Incident inbox', 'Evidence notebook', 'Report builder']
export default function Sandbox({ answer, change, completed = [] }: EditorProps) {
  const [notice, setNotice] = useState('')
  const d = unpack(answer)
  if (!d) return null
  const s = studies.find((x) => x.id === d.selected) ?? studies[0]
  const pairs = weeks.slice(0, 5).map((w) => w.slice(-2))
  const count = pairs.filter((p) => p.every((t) => completed.includes(t.id))).length
  function save(diff: Partial<Desk>) {
    const next = JSON.stringify({ ...d, ...diff })
    if (!unpack(next)) {
      setNotice('Notebook full. Export the report and shorten an entry.')
      return
    }
    setNotice('')
    change(next)
  }
  const state = d.states[s.id] ?? 0
  const notes = d.notes[s.id] ?? ['', '', '']
  const pick = (
    <label>
      Investigation or lesson
      <select value={s.id} onChange={(e) => save({ selected: e.target.value })}>
        {studies.map((x, i) => (
          <option value={x.id} key={x.id}>
            {i + 1}. {x.title}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <div className="cy-city">
      <p>
        Fictional harbour records · Saved on this device. Never enter real credentials, personal
        identifiers or confidential records.
      </p>
      <strong>Case journal · {count} of 5 investigations completed</strong>
      <div className="cy-actions">
        {tabs.map((name, i) => (
          <button type="button" key={name} aria-pressed={i === d.tab} onClick={() => save({ tab: i })}>
            {name}
          </button>
        ))}
      </div>
      <h2>{tabs[d.tab]}</h2>
      {d.tab === 0 && (
        <>
          {pick}
          <p className="cy-badge">{s.lab}</p>
          <details>
            <summary>City status · four service checks</summary>
            <p>
              Open a service to change its conditions. These indicators describe the current simulation
              only.
            </p>
            <div className="cy-grid">
              {(
                [
                  [
                    'Availability',
                    'outage',
                    (v: number) => (v & 1 && !(v & 2) ? 'Queue growing' : 'Capacity adequate'),
                  ],
                  [
                    'Confidentiality',
                    'vault',
                    (v: number) => (v === 1 ? 'Disk barrier active' : 'Review laptop exposure'),
                  ],
                  [
                    'Integrity',
                    'signatures',
                    (v: number) => (v === 7 ? 'Provenance checks pass' : 'Awaiting verification'),
                  ],
                  [
                    'Access',
                    'reopen',
                    (v: number) => (v === 5 ? 'Limited sales ready' : 'Review booking access'),
                  ],
                ] as const
              ).map(([label, id, status]) => (
                <div key={id} className="cy-metric">
                  <strong>{label}</strong>
                  <p>{status(d.states['cs50cyber-' + id] ?? 0)}</p>
                  <button type="button" onClick={() => save({ selected: 'cs50cyber-' + id })}>
                    Inspect {label.toLowerCase()}
                  </button>
                </div>
              ))}
            </div>
          </details>
          <p>
            {s.try}. {s.guide}.
          </p>
          <Monitor
            key={s.id}
            id={s.id}
            state={state}
            save={(v) => save({ states: { ...d.states, [s.id]: v } })}
          />
          <div className="cy-actions">
            <button type="button" onClick={() => save({ tab: 2 })}>
              Record decision
            </button>
          </div>
          <a href={'#/learn/' + s.id}>Open lesson</a>
        </>
      )}
      {d.tab === 1 &&
        pairs.map(([a, b]) => (
          <div className="cy-card" key={a.id}>
            <h3>{a.project}</h3>
            {[a, b].map((t) => (
              <div key={t.id}>
                <div className="cy-trace">
                  {packet(t.id).map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
                <p>
                  <b>{t.stage}</b> · {t.apply}.
                </p>
                <a href={'#/learn/' + t.id}>
                  {completed.includes(t.id) ? 'Revisit' : 'Open'} {t.title}
                </a>
                <button type="button" onClick={() => save({ selected: t.id, tab: 2 })}>
                  Notes · {t.stage} {t.project}
                </button>
              </div>
            ))}
            <a href={a.project_url}>Harvard assignment · {a.lab}</a>
          </div>
        ))}
      {d.tab === 2 && (
        <>
          {pick}
          <p>{s.apply}.</p>
          {packet(s.id) && (
            <div className="cy-trace">
              {packet(s.id).map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          )}
          <p>{s.principle}</p>
          {prompts.map((p, i) => (
            <label key={p}>
              {p}
              <textarea
                maxLength={420}
                value={notes[i]}
                onChange={(e) =>
                  save({
                    notes: { ...d.notes, [s.id]: notes.map((v, j) => (i === j ? e.target.value : v)) },
                  })
                }
              />
            </label>
          ))}
          <button
            type="button"
            disabled={!d.notes[s.id]}
            onClick={() => {
              const next = { ...d.notes }
              delete next[s.id]
              save({ notes: next })
            }}
          >
            Clear this entry
          </button>
          {studies
            .filter((t) => d.notes[t.id])
            .map((t) => (
              <p key={t.id}>
                <button type="button" onClick={() => save({ selected: t.id })}>
                  {t.title}
                </button>
              </p>
            ))}
        </>
      )}
      {d.tab === 3 && (
        <>
          <p>
            Explain a publicly documented incident. From January 2027 Harvard requires an incident less
            than 12 months old with an associated CVE. Earlier guidance used 24 months. Recheck the
            official brief for your submission date.
          </p>
          <a href="https://cs50.harvard.edu/cybersecurity/project/">Official final project</a>
          <details>
            <summary>Six project milestones</summary>
            {weeks[5].map((t) => (
              <p key={t.id}>
                <a href={'#/learn/' + t.id}>{t.title}</a> {t.apply}.
              </p>
            ))}
          </details>
          {fields.map((label, i) => (
            <label key={label} htmlFor={'cy-field-' + i}>
              {label}
              {[1, 2, 3, 4, 5, 11].includes(i) ? (
                <input
                  id={'cy-field-' + i}
                  type={i === 1 || i === 2 ? 'date' : 'text'}
                  value={d.report[i]}
                  maxLength={640}
                  onChange={(e) =>
                    save({ report: d.report.map((v, j) => (i === j ? e.target.value : v)) })
                  }
                />
              ) : (
                <textarea
                  id={'cy-field-' + i}
                  maxLength={640}
                  value={d.report[i]}
                  onChange={(e) =>
                    save({ report: d.report.map((v, j) => (i === j ? e.target.value : v)) })
                  }
                />
              )}
            </label>
          ))}
          <div className="cy-trace">
            {checks(d.report).map(([pass, label]) => (
              <div key={label}>
                <b>{pass ? 'OK' : 'Review'}</b>
                {label}
              </div>
            ))}
          </div>
          <p>
            These are local format checks. Ask a reviewer to confirm eligibility, source quality and
            technical accuracy. Only Harvard grades official submissions.
          </p>
          <details>
            <summary>Recording checklist</summary>
            <p>
              Use a narrated English presentation of 7–10 minutes. In your own editor add your name, edX
              and GitHub usernames, recording date, incident month and year and applicable CVE to slide
              one. Say them aloud. Explain why the topic matters and how it connects to the course.
              Conclude with practical recommendations.
            </p>
            <p>
              For official submission use a regular unlisted YouTube video, recorded and uploaded within
              one month of submission. Follow the current project form separately.
            </p>
          </details>
        </>
      )}
      <p role="status">{notice}</p>
      <button
        type="button"
        className="cy-primary"
        onClick={() => {
          const link = document.createElement('a')
          const url = URL.createObjectURL(
            new Blob([exportText(d)], { type: 'text/markdown;charset=utf-8' }),
          )
          link.href = url
          link.download = 'city-briefing.md'
          link.click()
          setTimeout(() => URL.revokeObjectURL(url), 10000)
        }}
      >
        Export private report
      </button>
      <p>
        Use My data for a restorable backup. The report contains your notes and saved simulation
        settings.
      </p>
    </div>
  )
}
