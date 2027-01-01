import { strToU8 } from 'fflate'
import { useState } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { type Book, blank, type Game, initial, unpack } from './draft'
import goals from './goals'
import { drills, type Study, snippet, studies, weeks } from './model'
import { download, Preview } from './preview'
import './studio.css'

function Links({ s }: { s: Study }) {
  return (
    <nav className="g-row" aria-label="Course materials">
      {[
        [s.week_url, 'Week'],
        [s.notes_url, 'Notes'],
        [s.slides_url, 'Slides ' + s.slide_pages],
        [s.transcript_url, 'Transcript'],
        [s.video_url, 'Lecture'],
        [s.project_url, 'Official brief'],
        ['https://love2d.org/', 'Get LÖVE'],
      ].map(
        ([url, t]) =>
          url && (
            <a key={t} href={url} target="_blank" rel="noreferrer">
              {t}
            </a>
          ),
      )}
    </nav>
  )
}
function Work({
  s,
  code,
  edit,
  g,
  update,
}: {
  s: Study
  code: string
  edit: (v: string) => void
  g: Game
  update: (v: Partial<Game>) => void
}) {
  return (
    <div className="g-work">
      <p>
        <strong>{s.title}</strong> · {s.stage} · {s.route}
      </p>
      <p>{s.guide}</p>
      <Preview s={s} g={g} update={update} code={code} edit={edit} />
      <section className="g-note">
        <strong>Challenge Arena</strong>
        <p>{s.apply}</p>
        <p>Check your run · {s.check}</p>
      </section>
    </div>
  )
}
function Scratchpad({ s }: { s: Study }) {
  const [open, setOpen] = useState(false)
  const [code, edit] = useState(snippet(s, s.bad))
  const [g, save] = useState(() => initial(Number(s.number) - 1))
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Experiment · {s.instrument}</summary>
      <p>Temporary practice. Save a file before changing steps or use My Arcade for local drafts.</p>
      {open && <Work s={s} g={g} code={code} edit={edit} update={(v) => save({ ...g, ...v })} />}
    </details>
  )
}
function Studio({ answer, change, completed }: EditorProps) {
  const d = unpack(answer) ?? blank
  const s = studies[d.lesson]
  const g = d.games[s.area] ?? initial(d.lesson)
  const code = d.scripts[s.id] ?? snippet(s, s.bad)
  const [message, tell] = useState('')
  const [revision, bump] = useState(0)
  function save(next: Book) {
    const text = JSON.stringify(next)
    if (!unpack(text)) {
      tell(
        'Draft limit reached. Save a backup and shorten your source or notes. The previous draft is unchanged.',
      )
      return
    }
    change(text)
    tell('')
  }
  const update = (v: Partial<Game>) => save({ ...d, games: { ...d.games, [s.area]: { ...g, ...v } } })
  const edit = (v: string) => save({ ...d, scripts: { ...d.scripts, [s.id]: v } })
  const checkpoint = { lesson: d.lesson, game: g, script: code }
  function restore() {
    const c = d.checkpoint
    if (!c) return
    const t = studies[c.lesson]
    save({
      ...d,
      lesson: c.lesson,
      games: { ...d.games, [t.area]: c.game },
      scripts: { ...d.scripts, [t.id]: c.script },
      checkpoint,
    })
    bump((v) => v + 1)
  }
  const chapter = weeks.findIndex((t) => t.area === s.area)
  return (
    <div className="g-studio">
      <div className="g-row">
        <strong>My Arcade</strong>
        <span>{completed?.length ?? 0} / 96 lessons complete</span>
      </div>
      <div className="g-tabs">
        {weeks.map((t) => (
          <button
            type="button"
            key={t.area}
            aria-pressed={t.area === s.area}
            onClick={() => save({ ...d, lesson: Number(t.number) - 1 })}
          >
            {t.practice}
          </button>
        ))}
      </div>
      <label>
        Lesson starter{' '}
        <select value={d.lesson} onChange={(e) => save({ ...d, lesson: Number(e.target.value) })}>
          {studies.map((t, i) => (
            <option key={t.id} value={i}>
              {t.number} · {t.title}
            </option>
          ))}
        </select>
      </label>
      <div className="g-row">
        <button type="button" onClick={() => save({ ...d, checkpoint })}>
          Keep checkpoint
        </button>
        <button type="button" disabled={!d.checkpoint} onClick={restore}>
          Swap checkpoint
        </button>
        <button type="button" onClick={() => download('my-arcade.json', strToU8(JSON.stringify(d)))}>
          Save backup
        </button>
      </div>
      <details>
        <summary>Local storage · {JSON.stringify(d).length} / 20,000 characters</summary>
        <p>
          One game per chapter and a separate Lua draft per lesson. A checkpoint holds a single lesson
          and its chapter game. Opening a backup replaces the whole arcade. Export first.
        </p>
        <label>
          Open arcade backup{' '}
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              const b = file.size <= 80000 && unpack(await file.text())
              if (b) {
                save(b)
                bump(revision + 1)
              } else tell('Invalid Arcade backup. No project was changed.')
            }}
          />
        </label>
      </details>
      {message && <p role="alert">{message}</p>}
      <Work key={s.id + revision} s={s} code={code} edit={edit} g={g} update={update} />
      <section className="g-work">
        <h3>{chapter === 8 ? 'Final project' : 'Project ' + chapter} · Rehearsal</h3>
        <label>
          Project title{' '}
          <input value={g.name} maxLength={75} onChange={(e) => update({ name: e.target.value })} />
        </label>
        <p>
          Check each item after seeing it work. These are your own records. Use the official brief and
          submit independent work separately.
        </p>
        {goals[chapter].map((t) => (
          <label className="g-goal" key={t.id}>
            <input
              type="checkbox"
              checked={g.proof.includes(t.id)}
              onChange={(e) =>
                update({
                  proof: e.target.checked ? [...g.proof, t.id] : g.proof.filter((id) => id !== t.id),
                })
              }
            />
            <span>
              <strong>
                {t.name} · {t.lessons}
              </strong>
              <br />
              {t.goal}
            </span>
          </label>
        ))}
        <label>
          Design notes and credits
          <textarea rows={5} value={g.notes} onChange={(e) => update({ notes: e.target.value })} />
        </label>
        <details>
          <summary>Submission rehearsal</summary>
          <p>
            Test a fresh copy locally in LÖVE 11.5. Verify the project branch and root files. Prepare a
            live gameplay video of up to five minutes with the required identity slide. Check the brief
            for access, timestamps and age limits, then complete Harvard’s form and verify the gradebook.
          </p>
        </details>
      </section>
      <Links s={s} />
    </div>
  )
}
export default function Editor(props: EditorProps) {
  const { exercise, answer, locked, change } = props
  if (!exercise) return <Studio {...props} />
  const card = drills.get(exercise)
  if (!card) return null
  const { s, groups, labels, code, i } = card
  const values: string[] = answer ? JSON.parse(answer) : groups.map(() => '')
  return (
    <div className="g-studio">
      <strong>
        {s.practice} · {s.number} / 96
      </strong>
      {i === 0 && <p>{s.question}</p>}
      {i < 3 || i === 5 ? (
        <pre className="g-code">{i === 1 && values[0] ? snippet(s, values[0]) : code}</pre>
      ) : (
        <p className="g-note">{code}</p>
      )}
      {groups.map((group, j) => (
        <fieldset key={labels[j]} disabled={locked} className="g-choice">
          <legend>{labels[j]}</legend>
          {group.map((t) => (
            <label key={t}>
              <input
                name={exercise + '-' + j}
                type="radio"
                checked={values[j] === t}
                onChange={() => change(JSON.stringify(values.map((v, k) => (j === k ? t : v))))}
              />
              {t}
            </label>
          ))}
        </fieldset>
      ))}
      <Scratchpad key={exercise} s={s} />
      <Links s={s} />
    </div>
  )
}
