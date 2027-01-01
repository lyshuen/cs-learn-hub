import { strToU8, zipSync } from 'fflate'
import { useEffect, useRef, useState } from 'react'
import template from './arcade.lua?raw'
import type { Game } from './draft'
import { type Study, snippet } from './model'
import { run } from './runtime'
export const tips = [
  'Move the receiver with Up and Down. Keep the signal in play and count contacts.',
  'Press Space for lift. Cross the opening without hitting a wall.',
  'Use Left and Right to catch a rebound. Clear the coloured tiles.',
  'Choose adjacent cells with arrows and Space or tap two cells. A line of three bright cells clears. Reset to refill.',
  'Use Right to advance. Jump with Up or Space, clear the ridge and reach the flag.',
  'Navigate with the arrows. Collect the gold beacon before visiting the pink exit. Edit walls if your path is blocked.',
  'Launch the payload. Space adds one mid-air impulse before first contact. Compare the arc at different gravity settings.',
  'Use Left and Right to select an action. Space pulses or recruits. Recruit at a quarter energy before it runs out.',
]
export function mode(s: Study) {
  return s.week === 'final' ? 4 : Number(s.week)
}
export function gameSource(s: Study, g: Game) {
  // Only validated numeric settings are compiled. Editable Lua is handled separately.
  return (
    'local mode,speed,gravity,skin,map=' +
    [mode(s), g.speed, g.gravity, g.skin].join(',') +
    ',{' +
    g.tiles.map((t) => '[' + Number(t) + ']=true').join(',') +
    '}\n' +
    template
  )
}
export function bundle(source: string) {
  return zipSync({ 'main.lua': strToU8(source) })
}
export function download(name: string, bytes: Uint8Array) {
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(bytes)], { type: 'application/octet-stream' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
const buttons: [number, string][] = [
  [32, 'Start / action'],
  [37, '←'],
  [38, '↑'],
  [40, '↓'],
  [39, '→'],
  [80, 'Pause'],
  [78, 'Step'],
  [72, 'Bounds'],
  [82, 'Reset'],
]
type Props = {
  s: Study
  g: Game
  code: string
  edit: (v: string) => void
  update: (v: Partial<Game>) => void
}
function Player({
  s,
  g,
  code,
  prior,
  compare,
}: {
  s: Study
  g: Game
  code: string
  prior: string[]
  compare: (log: string[]) => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const active = useRef<ReturnType<typeof run> | null>(null)
  const [status, say] = useState('')
  const [kind, set] = useState('')
  const [rows, record] = useState<string[]>([])
  const [ready, mark] = useState(false)
  useEffect(() => () => active.current?.stop(), [])
  function stop() {
    active.current?.stop()
    active.current = null
    set('')
    mark(false)
    say('Stopped.')
  }
  function play(lua: boolean) {
    stop()
    set(lua ? 'lua' : 'love')
    say('Loading runtime…')
    if (!lua) record([])
    if (!host.current) return
    active.current = run(
      lua
        ? code
        : bundle(
            (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'local still=true\n' : '') +
              gameSource(s, g),
          ),
      host.current,
      (v) => {
        if (v.startsWith('LÖVE 11.5.0 · ')) {
          mark(true)
          const sample = v.split(' · ')[1]
          if (sample !== 'Ready') record((a) => [...a.slice(-19), sample])
          say('LÖVE 11.5.0 · Running')
        } else say(v)
      },
      () => {
        set('')
        mark(false)
      },
    )
  }
  function tap(key: number) {
    const session = active.current
    if (key === 82) record([])
    session?.send(key, true)
    // Each virtual tap is discrete, including consecutive single-frame steps.
    session?.send(key, false)
  }
  const headings = ['Phase', 'Frame', 'X', 'Y', 'Score', 'Cues', mode(s) === 6 ? 'Hits' : 'Energy']
  return (
    <section className="g-player" aria-label="Run controls">
      <div className="g-row">
        <button type="button" className="g-primary" onClick={() => play(true)}>
          Run Lua
        </button>
        <button type="button" className="g-primary" onClick={() => play(false)}>
          Run LÖVE
        </button>
        <button type="button" disabled={!kind} onClick={stop}>
          Stop
        </button>
      </div>
      <output className="g-output">{status || 'Choose Lua for the editor or LÖVE for the game.'}</output>
      <div ref={host} />
      {ready && (
        <>
          <div className="g-row">
            {buttons.map(([key, title]) => (
              <button key={key} type="button" onClick={() => tap(key)}>
                {title}
              </button>
            ))}
          </div>
          <p>
            Space starts. P pauses, N advances one frame, H toggles bounds and R resets. Focus the game
            for keyboard or sound.
          </p>
        </>
      )}
      {!!rows.length && (
        <>
          <p>
            Latest frame ·{' '}
            {rows
              .at(-1)
              ?.split(' ')
              .map((v, i) => headings[i] + ' ' + v)
              .join(' / ')}
          </p>
          <details>
            <summary>State inspector · compare traces</summary>
            <button type="button" onClick={() => compare(rows)}>
              Keep trace
            </button>
            <p>
              Last 20 samples at six-frame intervals, plus paused steps. Keep a trace and reset to
              compare runs.
            </p>
            {[rows, prior].map(
              (log, i) =>
                log.length > 0 && (
                  <div className="g-table" key={i === 0 ? 'now' : 'previous'}>
                    <table>
                      <caption>{i ? 'Saved trace' : 'Current trace'}</caption>
                      <thead>
                        <tr>
                          {headings.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {log.map((line, index) => (
                          <tr key={line + String(index)}>
                            {line.split(' ').map((v, j) => (
                              <td key={headings[j]}>{v}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ),
            )}
          </details>
        </>
      )}
    </section>
  )
}
export function Preview({ s, g, code, edit, update }: Props) {
  const [prior, compare] = useState<string[]>([])
  const [seed, reseed] = useState(1)
  function generate() {
    let state = seed
    const tiles: number[] = []
    for (let n = 0; n < 24; n++) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      if (
        state < (scene === 5 ? 0.3 : 0.5) * 2 ** 32 &&
        (scene !== 5 || ![0, 1, 2, 3, 4, 12, 5, 6, 7].includes(n))
      )
        tiles.push(n)
    }
    update({ tiles })
  }
  const [i, select] = useState(0)
  const [fixed, repair] = useState(false)
  const [reveal, show] = useState(false)
  const row = s.examples[i] ?? s.examples[0]
  const scene = mode(s)
  const src = gameSource(s, g)
  const reset = (good: boolean) => {
    repair(good)
    edit(snippet(s, good ? s.key : s.bad, Number(row[0])))
  }
  return (
    <>
      <div className="g-columns">
        <section>
          <h4>Lua Playground</h4>
          <p>{s.try}</p>
          <div className="g-row">
            <label>
              Sample x{' '}
              <select
                value={i}
                onChange={(e) => {
                  select(Number(e.target.value))
                  show(false)
                }}
              >
                {s.examples.map(([v], k) => (
                  <option key={v} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" onClick={() => reset(false)}>
              Load bug
            </button>
            <button type="button" onClick={() => reset(true)}>
              Load repair
            </button>
          </div>
          <textarea
            className="g-code"
            aria-label="Lua code"
            rows={8}
            spellCheck={false}
            maxLength={6000}
            value={code}
            onChange={(e) => edit(e.target.value)}
          />
          <div className="g-row">
            <button type="button" onClick={() => show(!reveal)}>
              Compare recorded results
            </button>
            <button type="button" onClick={() => download(s.id + '.lua', strToU8(code))}>
              Save Lua
            </button>
          </div>
          {reveal && (
            <div className="g-note">
              Recorded example at x = {row[0]} · Before {row[1]} → After {row[2]}. {s.principle}{' '}
              {code !== snippet(s, fixed ? s.key : s.bad, Number(row[0]))
                ? 'Run Lua to check your own edits.'
                : ''}
            </div>
          )}
        </section>
        <section>
          <h4>
            {s.practice} · {s.instrument}
          </h4>
          <p>{tips[scene]}</p>
          <div className="g-art">
            <svg viewBox="0 0 400 148" role="img" aria-label="Design preview of the practice scene">
              <rect width="400" height="148" fill="#122343" />
              <circle cx="315" cy="55" r="32" fill="#ffca68" />
              <path d="M0 114L60 53 124 119 220 35 300 120 363 66 400 120V148H0" fill="#304978" />
              <path d="M0 119H400V148H0" fill="#205064" />
              {g.tiles.map((t) => (
                <rect
                  key={t}
                  x={(t % 8) * 49 + 5}
                  y={Math.floor(t / 8) * 23 + 64}
                  rx="3"
                  width="44"
                  height="12"
                  fill="#76a9cb"
                />
              ))}
              <path
                d={'M12 110 Q100 ' + (g.gravity / 4 - 120) + ' ' + (144 + g.speed) + ' 110'}
                fill="none"
                strokeDasharray="4 6"
                stroke="white"
                strokeWidth="2"
              />
              <g transform="translate(64,52)">
                <rect width="37" height="32" rx="7" fill={['#35edcc', '#ffad36', '#ff6989'][g.skin]} />
                <rect x="6" y="8" width="26" height="12" rx="3" fill="#172241" />
                <path d="M18 11v6m8-6v6" stroke="white" strokeWidth="3" />
              </g>
            </svg>
          </div>
          <div className="g-row">
            <label>
              Sprite{' '}
              <select value={g.skin} onChange={(e) => update({ skin: Number(e.target.value) })}>
                <option value="0">Mint</option>
                <option value="1">Amber</option>
                <option value="2">Rose</option>
              </select>
            </label>
            {[0, 1, 2, 6].includes(scene) && (
              <label>
                Speed {g.speed}
                <input
                  type="range"
                  min="30"
                  max="240"
                  value={g.speed}
                  onChange={(e) => update({ speed: Number(e.target.value) })}
                />
              </label>
            )}
            {[1, 4, 6].includes(scene) && (
              <label>
                Gravity {g.gravity}
                <input
                  type="range"
                  min="100"
                  max="720"
                  value={g.gravity}
                  onChange={(e) => update({ gravity: Number(e.target.value) })}
                />
              </label>
            )}
          </div>
          {[2, 3, 5].includes(scene) && (
            <details open>
              <summary>Level designer · 8 × 3</summary>
              <div className="g-row">
                <label>
                  Seed{' '}
                  <input
                    type="number"
                    min={0}
                    max={99999}
                    value={seed}
                    onChange={(e) =>
                      reseed(Math.min(99999, Math.max(0, Math.floor(Number(e.target.value)))))
                    }
                  />
                </label>
                <button type="button" onClick={generate}>
                  Generate layout
                </button>
              </div>
              <div className="g-map">
                {Array.from({ length: 24 }, (_, j) => j).map((j) => (
                  <button
                    key={'cell' + j}
                    type="button"
                    aria-label={'Tile ' + (j + 1)}
                    aria-pressed={g.tiles.includes(j)}
                    onClick={() =>
                      update({
                        tiles: g.tiles.includes(j) ? g.tiles.filter((t) => t !== j) : [...g.tiles, j],
                      })
                    }
                  >
                    {g.tiles.includes(j) ? '◆' : '·'}
                  </button>
                ))}
              </div>
            </details>
          )}
        </section>
      </div>
      <Player
        prior={prior}
        compare={compare}
        key={JSON.stringify([g.speed, g.gravity, g.skin, g.tiles, code])}
        s={s}
        g={g}
        code={code}
      />
      <p className="g-small">
        Run Lua executes the text above in a two-second Lua 5.4 worker. Run LÖVE plays the chapter scene
        with your settings. Editing code or scene controls stops playback. Both download engines from
        jsDelivr on demand. LÖVE needs WebGL.
      </p>
      <details>
        <summary>Game source and native export</summary>
        <p>
          Studio previews use a fixed scene. Save edited game source and open it locally in LÖVE 11.5.
          Loading a scene copy replaces the native editor contents.
        </p>
        <button type="button" onClick={() => update({ source: src })}>
          Copy scene into native editor
        </button>
        <textarea
          className="g-code"
          rows={12}
          aria-label="Native main.lua"
          placeholder="Write an original game here or copy the configured scene."
          spellCheck={false}
          value={g.source}
          onChange={(e) => update({ source: e.target.value })}
        />
        <div className="g-row">
          <button type="button" onClick={() => download('studio.love', bundle(src))}>
            Export scene .love
          </button>
          <button
            type="button"
            disabled={!g.source}
            onClick={() => download('my-game.love', bundle(g.source))}
          >
            Export my game
          </button>
          <button
            type="button"
            onClick={() =>
              download(
                'source.zip',
                zipSync({
                  'main.lua': strToU8(g.source || src),
                  'README.md': strToU8(g.name + '\n\n' + g.notes),
                }),
              )
            }
          >
            Source ZIP
          </button>
        </div>
      </details>
    </>
  )
}
