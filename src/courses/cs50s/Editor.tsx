import { useState } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { type Actor, categories, hats, inputs, type Project, picture, scenes } from './blocks'
import { unpack } from './draft'
import { inventory } from './inventory'
import { drills, type Study, studies } from './model'
import Runner from './Runner'
import { starter } from './starters'
import './studio.css'

function Sources({ s }: { s: Study }) {
  return (
    <nav className="s-row" aria-label="Course references">
      {[
        [s.notes_url, 'Notes'],
        [s.transcript_url, 'Transcript'],
        [s.examples_url, 'Examples'],
        [s.studio_url, 'Official studio'],
        [s.project_url, 'Project ' + s.official_project],
        ['https://scratch.mit.edu/projects/editor/', 'Open Scratch'],
      ].map(
        ([url, label]) =>
          url && (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              {label}
            </a>
          ),
      )}
    </nav>
  )
}
const url = (svg: string) => 'data:image/svg+xml,' + encodeURIComponent(svg)
function Scene({ p, choose }: { p: Project; choose: (n: number) => void }) {
  return (
    <div className="s-scene" style={{ backgroundImage: 'url(' + url(picture(0, p.scene - 1)) + ')' }}>
      {p.actors.slice(1).map(
        (a, i) =>
          a.visible && (
            <button
              type="button"
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed sprite slot
              key={i + 1}
              aria-label={'Select ' + a.name}
              onClick={() => choose(i + 1)}
              style={{
                width: (64 * a.size) / 480 + '%',
                left: (240 + a.x) / 4.8 + '%',
                top: (180 - a.y) / 3.6 + '%',
                transform: 'translate(-50%, -50%) rotate(' + (a.direction - 90) + 'deg)',
              }}
            >
              <img alt="" src={url(picture(a.shape, 0))} />
            </button>
          ),
      )}
    </div>
  )
}
const wording: Record<string, string> = {
  flag: '⚑ When green flag clicked',
  click: 'When clicked',
  key: 'When key pressed',
  receive: 'When I receive',
  backdrop: 'When backdrop switches to',
  above: 'When timer exceeds',
  cloneStart: 'When I start as a clone',
  clone: 'Create clone of myself',
  delete: 'Delete this clone',
  point: 'Point in direction',
  turn: 'Turn clockwise',
  go: 'Go to x, y',
  glide: 'Glide to x, y, seconds',
  pointer: 'Go to mouse',
  facePointer: 'Point toward mouse',
  leftRight: 'Rotate left-right',
  dx: 'Change x by',
  dy: 'Change y by',
  x: 'Set x to',
  y: 'Set y to',
  size: 'Set size %',
  grow: 'Change size by',
  next: 'Next costume',
  scene: 'Switch backdrop',
  sound: 'Play chime until done',
  startSound: 'Start chime',
  speak: 'Say text, seconds',
  until: 'Repeat until',
  stop: 'Stop all',
  resetTimer: 'Reset timer',
  set: 'Set variable, value',
  change: 'Change variable, amount',
  define: 'Define name (count, outfit)',
  call: 'Call name, count, outfit',
  penDown: 'Pen down',
  penUp: 'Pen up',
}
const label = (op: string) => wording[op] ?? op.charAt(0).toUpperCase() + op.slice(1)
function Checklist({ p }: { p: Project }) {
  const project = Number(studies[(p.lesson ?? 1) - 1].official_project)
  const criteria = inventory(p, project)
  return (
    <details>
      <summary>
        {project === 9 ? 'Final project' : 'Project ' + project} inventory ·{' '}
        {criteria.filter(([, ok]) => ok).length} / {criteria.length}
      </summary>
      <p>
        Counts parts present, including detached blocks. Show each feature in a running project before
        submitting.
      </p>
      <ul>
        {criteria.map(([name, ok]) => (
          <li key={name}>
            {ok ? '✓ Found' : 'Missing'} · {name}
          </li>
        ))}
      </ul>
      <p>
        Download the .sb3 after running. Reopen a copy in Scratch, test a restart and check the 10 MB
        limit. Follow the official project page to submit separately.
      </p>
    </details>
  )
}
function Numeric({ value, edit }: { value: number; edit: (x: number) => void }) {
  const [draft, set] = useState(String(value))
  const text = Number(draft) === value ? draft : String(value)
  return (
    <input
      type="number"
      value={text}
      onChange={(e) => {
        set(e.target.value)
        edit(Number(e.target.value))
      }}
      onBlur={() => set(String(value))}
    />
  )
}
function Desk({ p, save }: { p: Project; save: (p: Project) => void }) {
  const [index, choose] = useState(1)
  const [op, pick] = useState('move')
  const [message, tell] = useState('')
  const [previous, remember] = useState<Project>()
  const selected = p.actors[index] ? index : 1
  const a = p.actors[selected]
  function commit(next: Project) {
    if (!unpack(JSON.stringify(next))) {
      tell(
        'Studio limit reached. Keep up to 20 actors, 200 blocks per actor and 20,000 characters in total.',
      )
      return
    }
    remember(p)
    tell('')
    save(next)
  }
  function update(patch: Partial<Actor>) {
    commit({
      ...p,
      actors: p.actors.map((actor, i) => (selected === i ? { ...actor, ...patch } : actor)),
    })
  }
  function reorder(i: number, j: number) {
    if (i === j || j < 0 || j >= a.blocks.length || !a.blocks[i]) return
    const blocks = a.blocks.slice()
    blocks.splice(j, 0, ...blocks.splice(i, 1))
    update({ blocks })
  }
  function add() {
    const extra: [string, string][] = [[op, inputs[op] ?? '']]
    if (['if', 'repeat', 'forever', 'until'].includes(op)) extra.push(['end', ''])
    update({ blocks: [...a.blocks, ...extra] })
  }
  let indent = 0
  return (
    <div className="s-work">
      <div className="s-row">
        <label>
          Project title{' '}
          <input
            value={p.title}
            maxLength={100}
            onChange={(e) => commit({ ...p, title: e.target.value })}
          />
        </label>
        <label>
          Backdrop{' '}
          <select value={p.scene} onChange={(e) => commit({ ...p, scene: Number(e.target.value) })}>
            {scenes.map((x, i) => (
              <option key={x} value={i + 1}>
                {i + 1} · {x}
              </option>
            ))}
          </select>
        </label>
        <button type="button" disabled={!previous} onClick={() => previous && commit(previous)}>
          Undo / redo
        </button>
      </div>
      <label>
        Director notes
        <textarea rows={3} value={p.notes} onChange={(e) => commit({ ...p, notes: e.target.value })} />
      </label>
      <div className="s-grid">
        <div>
          <h4>Starting scene</h4>
          <Scene p={p} choose={choose} />
          <div className="s-row">
            {p.actors.map((actor, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed sprite slot
              <button type="button" key={i} aria-pressed={selected === i} onClick={() => choose(i)}>
                {actor.name || 'Untitled'}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                const n = p.actors.length
                commit({
                  ...p,
                  actors: [
                    ...p.actors,
                    {
                      ...starter(1).actors[1],
                      name: 'Sprite ' + n,
                      shape: ((n - 1) % 3) + 1,
                      x: 0,
                      y: 0,
                      blocks: [],
                    },
                  ],
                })
                choose(n)
              }}
            >
              Add sprite
            </button>
          </div>
          {selected !== 0 && (
            <div className="s-row">
              <label>
                Name{' '}
                <input
                  value={a.name}
                  maxLength={32}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </label>
              <label>
                Art{' '}
                <select value={a.shape} onChange={(e) => update({ shape: Number(e.target.value) })}>
                  {['Kite', 'Boat', 'Star'].map((name, i) => (
                    <option key={name} value={i + 1}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              {(['x', 'y', 'direction', 'size'] as const).map((k) => (
                // biome-ignore lint/a11y/noLabelWithoutControl: Numeric renders a single number input
                <label key={k}>
                  {k} <Numeric value={a[k]} edit={(v) => update({ [k]: v })} />
                </label>
              ))}
              <label>
                <input
                  type="checkbox"
                  checked={a.visible}
                  onChange={(e) => update({ visible: e.target.checked })}
                />{' '}
                Visible
              </label>
              <button
                type="button"
                disabled={p.actors.length <= 2}
                onClick={() => {
                  commit({ ...p, actors: p.actors.filter((_, j) => j !== selected) })
                  choose(1)
                }}
              >
                Remove sprite
              </button>
            </div>
          )}
          <Runner project={p} />
        </div>
        <div>
          <h4>{a.name} · Scripts</h4>
          <div className="s-row">
            <label>
              Block{' '}
              <select value={op} onChange={(e) => pick(e.target.value)}>
                {Object.entries(categories).map(([group, items]) => (
                  <optgroup key={group} label={group}>
                    {items.split(' ').map((k) => (
                      <option key={k} value={k}>
                        {label(k)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <button type="button" onClick={add}>
              Add block
            </button>
          </div>
          <details>
            <summary>Block inputs and controls</summary>
            <p>
              Start each script with an event. Drag rows or use the arrows to put actions inside a loop,
              before end. Add else before end for a second branch. Run again after edits.
            </p>
            <p>
              Separate inputs with commas. Use key names like space or right arrow. Backdrops use 1–3 and
              costumes use 1–2. Define a name, then call it with values like pulse,4,2. Use count and
              outfit inside the definition.
            </p>
            <p>
              Try score, lives, speed, local (sprite-only), size, direction, x, y, mouseX, mouseY,
              distance, timer, round (rounded timer), answer, random(1,10), join(Hi,answer) or score + 1.
              Use spaces around operators. Conditions include edge, touch Boat, touch #167984, mouse, key
              space and score &gt; 2.
            </p>
          </details>
          <ol className="s-stack">
            {a.blocks.map(([k, v], i) => {
              if (k === 'end' || k === 'else') indent = Math.max(0, indent - 1)
              const depth = indent
              if (['if', 'else', 'repeat', 'forever', 'until'].includes(k)) indent++
              const category = Object.values(categories).findIndex((ls) => ls.split(' ').includes(k))
              return (
                <li
                  // biome-ignore lint/suspicious/noArrayIndexKey: controlled input retains focus at this position
                  key={i}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('application/x-studio', String(i))}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault()
                    const from = e.dataTransfer.getData('application/x-studio')
                    if (from) reorder(Number(from), i)
                  }}
                  style={{
                    marginInlineStart: Math.min(depth, 4) * 10,
                    borderColor: [
                      '#cf8a00',
                      '#4274d7',
                      '#8a52bd',
                      '#d86c0e',
                      '#178891',
                      '#bc4d27',
                      '#d24282',
                      '#13865c',
                    ][category],
                  }}
                  className={hats.includes(k) ? 's-hat' : ''}
                >
                  <div className="s-field">
                    {label(k)}{' '}
                    {Object.hasOwn(inputs, k) && (
                      <input
                        aria-label={label(k)}
                        maxLength={240}
                        value={v}
                        onChange={(e) =>
                          update({ blocks: a.blocks.map((b, j) => (j === i ? [k, e.target.value] : b)) })
                        }
                      />
                    )}
                  </div>
                  <span>
                    {[-1, 1, 0].map((d) => (
                      <button
                        key={d}
                        type="button"
                        disabled={i + d < 0 || i + d >= a.blocks.length}
                        aria-label={
                          (d === 0 ? 'Remove' : d < 0 ? 'Raise' : 'Lower') + ' block ' + (i + 1)
                        }
                        onClick={() =>
                          d ? reorder(i, i + d) : update({ blocks: a.blocks.filter((_, j) => i !== j) })
                        }
                      >
                        {d === 0 ? '×' : d < 0 ? '↑' : '↓'}
                      </button>
                    ))}
                  </span>
                </li>
              )
            })}
          </ol>
          {!a.blocks.length && <p>Add an event first, then an action.</p>}
        </div>
      </div>
      <p role="status">{message}</p>
      <Checklist p={p} />
      <div className="s-row">
        <a
          href={'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(p))}
          download="studio.json"
        >
          Save editable copy
        </a>
        <label>
          Open studio JSON{' '}
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              const project = file.size <= 80000 && unpack(await file.text())
              if (project) {
                commit(project)
                choose(1)
              } else tell('Choose a valid Studio JSON copy. Open .sb3 files in Scratch.')
            }}
          />
        </label>
      </div>
    </div>
  )
}
function Practice({ s }: { s: Study }) {
  const [p, save] = useState(
    () => ({ ...starter(Number(s.number)), lesson: Number(s.number) }) as Project,
  )
  return (
    <details>
      <summary>Try the blocks · {s.instrument}</summary>
      <p>
        <strong>{s.route}</strong> · {s.guide}
      </p>
      <p>
        {s.apply} · {s.check}
      </p>
      <p>
        This lesson is a scratchpad. Save a copy before leaving, or use the Studio for a persistent
        project.
      </p>
      <Desk p={p} save={save} />
    </details>
  )
}
export default function Editor({ exercise, answer, change, locked, completed }: EditorProps) {
  const [n, set] = useState(() => unpack(answer)?.lesson ?? 1)
  const [backup, keep] = useState('')
  const [revision, bump] = useState(0)
  const s = studies[n - 1]
  if (!exercise)
    return (
      <div className="s-studio">
        <p>
          {completed?.length ?? 0} / 80 lessons · Your current project saves locally. Save an editable
          copy before loading a different starter.
        </p>
        <div className="s-row s-toolbar">
          <label>
            Lesson starter{' '}
            <select value={n} onChange={(e) => set(Number(e.target.value))}>
              {studies.map((t) => (
                <option key={t.id} value={t.number}>
                  {t.number} · {t.title}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              keep(answer)
              change(JSON.stringify({ ...starter(n), lesson: n }))
              bump(revision + 1)
            }}
          >
            Load starter
          </button>
          <button type="button" onClick={() => keep(answer)}>
            Keep checkpoint
          </button>
          <button
            type="button"
            disabled={!backup}
            onClick={() => {
              change(backup)
              set(unpack(backup)?.lesson ?? 1)
              keep(answer)
              bump(revision + 1)
            }}
          >
            Swap with checkpoint
          </button>
          <small>Checkpoint lasts until you leave. Save a copy for later.</small>
        </div>
        <p>
          <strong>
            {s.practice} · {s.route}
          </strong>{' '}
          · {s.project_goal}
        </p>
        <p>
          {s.apply} · {s.check}
        </p>
        <Sources s={s} />
        <Desk key={revision} p={unpack(answer) ?? starter(1)} save={(p) => change(JSON.stringify(p))} />
      </div>
    )
  const card = drills.get(exercise)
  if (!card) return null
  const values: string[] = answer ? JSON.parse(answer) : card.groups.map(() => '')
  return (
    <div className="s-studio">
      <strong>
        {card.s.lab} · {card.s.number} / 80
      </strong>
      <p className="s-cue">{card.code}</p>
      {card.groups.map((group, j) => (
        <fieldset className="s-choice" key={card.labels[j]} disabled={locked}>
          <legend>{card.labels[j]}</legend>
          {group.map((item) => (
            <label key={item}>
              <input
                type="radio"
                name={exercise + j}
                checked={values[j] === item}
                onChange={() => change(JSON.stringify(values.map((v, k) => (j === k ? item : v))))}
              />
              {item}
            </label>
          ))}
        </fieldset>
      ))}
      <Practice key={exercise} s={card.s} />
      <Sources s={card.s} />
    </div>
  )
}
