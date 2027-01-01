import { useState } from 'react'

function Encoding() {
  const [text, set] = useState('Aé')
  const bytes = [...new TextEncoder().encode(text)]
  return (
    <>
      <label>
        Try a short label
        <input maxLength={10} value={text} onChange={(e) => set(e.target.value)} />
      </label>
      <output>
        {[...text].length} code points · {bytes.length} bytes
        <br />
        {bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')}
      </output>
    </>
  )
}
function Address() {
  const [width, set] = useState(2)
  const [index, pick] = useState(1)
  const base = 32
  return (
    <>
      <label>
        Sample element width
        <select value={width} onChange={(e) => set(Number(e.target.value))}>
          {[1, 2, 4, 8].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'byte' : 'bytes'}
            </option>
          ))}
        </select>
      </label>
      <div className="fx-pieces">
        {[0, 1, 2, 3].map((i) => (
          <button type="button" key={i} aria-pressed={i === index} onClick={() => pick(i)}>
            a[{i}]
          </button>
        ))}
      </div>
      <output>
        Base 32 + {index} × {width} = {base + index * width}
        <br />
        Bytes in this element
        <br />
        {Array.from({ length: width }, (_, i) => base + index * width + i).join(' · ')}
      </output>
    </>
  )
}
function Lifetime() {
  const [fails, set] = useState('Neither')
  const [step, advance] = useState(0)
  const lines =
    fails === 'A'
      ? ['Start with no blocks', 'A failed · return an error']
      : [
          'Start with no blocks',
          'A allocated · one live block',
          ...(fails === 'B'
            ? ['B failed · A is still live', 'Free A · return an error']
            : [
                'B allocated · two live blocks',
                'Free scratch A · B is still live',
                'Return B · the caller owns B',
                'Caller frees B · no live blocks',
              ]),
        ]
  return (
    <>
      <label>
        Simulate allocation failure
        <select
          value={fails}
          onChange={(e) => {
            set(e.target.value)
            advance(0)
          }}
        >
          {['Neither', 'A', 'B'].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <output>{lines[step]}</output>
      <button type="button" onClick={() => advance((step + 1) % lines.length)}>
        {step === lines.length - 1 ? 'Replay trace' : 'Next instruction'}
      </button>
    </>
  )
}
function Prefix() {
  const [word, set] = useState('ca')
  const [saved, save] = useState(['car', 'care', 'cat'])
  const value = word.trim().toLowerCase()
  const matches = saved.filter((w) => w.startsWith(value))
  return (
    <>
      <label>
        Test a prefix
        <input value={word} maxLength={8} onChange={(e) => set(e.target.value)} />
      </label>
      <output>
        Stored · {saved.join(', ')}
        <br />
        {saved.includes(value) ? 'Word ends here' : matches.length ? 'Path only' : 'Missing path'}
        <br />
        Matches · {matches.join(', ') || 'none'}
      </output>
      <button
        type="button"
        disabled={!value || saved.includes(value) || saved.length >= 8}
        onClick={() => save([...saved, value])}
      >
        Mark as a word
      </button>
      <button type="button" onClick={() => save(['car', 'care', 'cat'])}>
        Reset words
      </button>
    </>
  )
}
function Frames() {
  const [step, set] = useState(0)
  const frames = [
    ['main · n = 3'],
    ['main · n = 3', 'double_it · x = 3'],
    ['main · n = 3', 'double_it · x = 6'],
    ['main · n = 3, result = 6'],
  ]
  return (
    <>
      <pre>{'int double_it(int x) {\n  x *= 2;\n  return x;\n}'}</pre>
      <output>{frames[step].join('\n↑\n')}</output>
      <button type="button" onClick={() => set((step + 1) % frames.length)}>
        {['Call double_it(n)', 'Multiply local x', 'Return to main', 'Reset frames'][step]}
      </button>
    </>
  )
}
function Crates() {
  const [n, set] = useState(17)
  return (
    <>
      <label>
        Try {n} items at capacity 8
        <input type="range" min={0} max={32} value={n} onChange={(e) => set(Number(e.target.value))} />
      </label>
      <output>
        {n} / 8 → {Math.floor(n / 8)} full crates
        <br />
        {n} % 8 → {n % 8} loose items
      </output>
    </>
  )
}
const experiments: Record<string, () => React.JSX.Element> = {
  encoding: Encoding,
  offsets: Address,
  allocation: Lifetime,
  prefix: Prefix,
  frames: Frames,
  crate: Crates,
}
export function Experiment({ name }: { name: string }) {
  const Model = experiments[name]
  return Model ? (
    <details className="fx-experiment">
      <summary>Try a separate example</summary>
      <div>
        <Model />
      </div>
    </details>
  ) : null
}
