import { useState } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { Runner } from './Editor'
import { unpack } from './draft'
import { studies, projects } from './catalog'
import { Instrument } from './Instruments'
import { briefFor } from './projects'
import { download } from './download'
import './lab.css'
export default function Sandbox({ answer, change, completed = [], solutions }: EditorProps) {
  const [message, say] = useState('')
  const [session, reset] = useState(0)
  const d = unpack(answer)
  if (!d) return null
  const study = studies.find((s) => s.id === d.lab) ?? studies[0]
  const project = projects.find((p) => p.build.id === d.project) ?? projects[0]
  const brief = briefFor(d.project)
  const solution = solutions?.get(`${study.id}-apply`)
  function save(next: Partial<NonNullable<typeof d>>) {
    const data = JSON.stringify({ ...d, ...next })
    if (!unpack(data)) return say('Draft is full. Export your notes and shorten an entry.')
    say('')
    change(data)
  }
  const total = projects.filter(
    (p) => completed.includes(p.build.id) && completed.includes(p.test.id),
  ).length
  return (
    <div className="ai-log">
      <p>
        Explore the seven labs and run small Python programs in this browser. Save a prediction before
        running. Your notes and code stay on this device. Use My data for a backup.
      </p>
      <details>
        <summary>Ready for AI Lab?</summary>
        <p>
          Can you count words with a dictionary, remove duplicates with a set, trace a recursive call,
          define a class and test a function? Try these below. Review{' '}
          <a href="#/cs50p/explore">Python</a> or <a href="#/explore">CS50x</a> if you need practice.
        </p>
      </details>
      <label>
        Experiment
        <select value={d.lab} onChange={(e) => save({ lab: e.target.value })}>
          {studies.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>
      </label>
      <div className="ai-panel">
        <strong>
          {study.lab} · {study.question}
        </strong>
        <p>{study.principle}</p>
        <details>
          <summary>Independent experiment · {study.title}</summary>
          <p>
            Use the controls below for a small example. For the full task, sketch a case or use Python.
            Record a prediction, a result and a counterexample.
          </p>
          <ol>
            <li>{study.experiment}</li>
            <li>{study.reasoning}</li>
            <li>{study.apply}</li>
          </ol>
          <p>Download local labs for the complete workbook. These investigations are self-assessed.</p>
        </details>
        <label>
          Sampling and optimization seed
          <input
            type="number"
            min="0"
            max="999"
            value={d.seed}
            onChange={(e) => save({ seed: Number(e.target.value) })}
          />
        </label>
        <Instrument key={`${study.id}-${session}`} study={study} seed={d.seed} />
        <button type="button" onClick={() => reset(session + 1)}>
          Reset experiment
        </button>
        <a href={`#/learn/${study.id}`}>Open this lesson</a>
      </div>
      <label>
        Prediction and input settings
        <textarea
          maxLength={600}
          value={d.prediction}
          onChange={(e) => save({ prediction: e.target.value })}
        />
      </label>
      {study.program && (
        <details>
          <summary>Use the exercise in your scratchpad</summary>
          <p>{study.program.prompt}</p>
          <button
            type="button"
            className="secondary"
            onClick={() => save({ code: `${d.code}\n${solution || study.program?.starter}\n` })}
          >
            Append {solution ? 'my solution' : 'starter'}
          </button>
        </details>
      )}
      <label>
        Python scratchpad
        <textarea
          data-plugin-answer=""
          className="ai-source"
          rows={9}
          autoCapitalize="off"
          spellCheck={false}
          maxLength={7000}
          value={d.code}
          onChange={(e) => save({ code: e.target.value })}
        />
      </label>
      <Runner code={d.code} />
      <label>
        Observed result
        <textarea maxLength={600} value={d.result} onChange={(e) => save({ result: e.target.value })} />
      </label>
      <label>
        What failed or surprised you?
        <textarea
          maxLength={600}
          value={d.reflection}
          onChange={(e) => save({ reflection: e.target.value })}
        />
      </label>
      <h2>Project journal · {total} of 12 pairs completed</h2>
      <label>
        Project
        <select value={d.project} onChange={(e) => save({ project: e.target.value })}>
          {projects.map((p) => (
            <option key={p.build.id} value={p.build.id}>
              {p.build.project}
            </option>
          ))}
        </select>
      </label>
      {[project.build, project.test].map((s) => (
        <div className="ai-project" key={s.id}>
          <a href={`#/learn/${s.id}`}>
            {s.stage} · {s.title}
          </a>{' '}
          · {completed.includes(s.id) ? 'Lesson complete' : 'Open'}
          <p>{s.apply}.</p>
        </div>
      ))}
      <div className="ai-code">
        <h3>Project check · {project.build.project}</h3>
        <p>{brief.task}</p>
        <details>
          <summary>See project tests</summary>
          <pre>{brief.tests}</pre>
        </details>
        <button
          type="button"
          className="secondary"
          onClick={() => save({ code: d.code + '\n' + brief.starter + '\n' })}
        >
          Append project starter
        </button>
        <label>
          Shared Python scratchpad
          <textarea
            value={d.code}
            rows={10}
            maxLength={7000}
            spellCheck={false}
            autoCapitalize="off"
            onChange={(e) => save({ code: e.target.value })}
          />
        </label>
        <Runner key={d.project} tests={brief.tests} code={d.code} />
        <p>
          All projects use one scratchpad. Export your work before clearing it. These checks cover the
          functions above. Test the full build independently.
        </p>
      </div>
      <label>
        Independent evidence for {project.build.project}
        <textarea
          key={d.project}
          value={d.notes[d.project] ?? ''}
          rows={4}
          maxLength={600}
          onChange={(e) => save({ notes: { ...d.notes, [d.project]: e.target.value } })}
        />
      </label>
      {message && <p role="alert">{message}</p>}
      <p>
        Record your test input, actual outcome and one limitation. Completing both browser challenges
        counts a pair. Local runs and independent work are self-reported. Harvard’s{' '}
        <a href={project.build.project_url}>{project.build.official_project} brief</a> has separate
        rules.
      </p>
      <h2>Local Python lab</h2>
      <p>
        For larger models, download the examples and start with README.md. Use Python 3.12 and an
        internet connection for dependencies. This ZIP excludes your personal work.
      </p>
      <button type="button" className="primary" onClick={() => download()}>
        Download local labs
      </button>
      <button type="button" className="secondary" onClick={() => download(d)}>
        Export my research log
      </button>
    </div>
  )
}
