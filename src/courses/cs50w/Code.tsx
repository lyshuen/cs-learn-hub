import { useId, useState } from 'react'
import { codeLimit, type Lab } from './model'

type Props = {
  label: string
  value: string
  starter: string
  locked?: boolean
  lab?: Lab
  onChange: (code: string) => void
}
export function Code({ label, value, starter, locked, lab, onChange }: Props) {
  const [history, remember] = useState<string[]>([])
  const [future, redo] = useState<string[]>([])
  const id = useId()
  function change(code: string) {
    if (code === value || locked || code.length > codeLimit) return
    remember((items) => [...items.slice(-59), value])
    redo([])
    onChange(code)
  }
  function back() {
    if (!history.length || locked) return
    redo([...future, value])
    remember(history.slice(0, -1))
    onChange(history[history.length - 1])
  }
  function forward() {
    if (!future.length || locked) return
    remember([...history, value])
    redo(future.slice(0, -1))
    onChange(future[future.length - 1])
  }
  const commands =
    lab?.kind === 'git'
      ? lab.branch
        ? [
            'switch main',
            'switch sign',
            'switch early',
            'switch sale',
            'switch -c demo',
            'merge sign',
            'merge early',
            'merge sale',
          ]
        : [
            'add index.html',
            'add hours.txt',
            'add price.txt',
            'add .',
            'restore --staged price.txt',
            'commit -m "Update shop"',
            'revert HEAD',
          ]
      : []
  const lines = Math.max(6, Math.min(13, starter.split('\n').length + 2))
  return (
    <div className="ws ws-code">
      <div className="ws-row ws-code-title">
        <label htmlFor={id}>{label}</label>
        <span>{locked ? 'Checked' : `${value.length.toLocaleString('en')} / 4,000`}</span>
      </div>
      <textarea
        data-plugin-answer=""
        id={id}
        value={value}
        readOnly={locked}
        rows={lines}
        maxLength={codeLimit}
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        onChange={(e) => change(e.target.value)}
      />
      {!locked && (
        <>
          <div className="ws-row ws-history">
            <button type="button" disabled={!history.length} onClick={back}>
              Undo
            </button>
            <button type="button" disabled={!future.length} onClick={forward}>
              Redo
            </button>
            <button type="button" disabled={value === starter} onClick={() => change(starter)}>
              Reset file
            </button>
          </div>
          {commands.length > 0 && (
            <details>
              <summary>Insert a Git command</summary>
              <div className="ws-row">
                {commands.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => change(`${value.trim() ? `${value.trimEnd()}\n` : ''}git ${cmd}`)}
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  )
}
