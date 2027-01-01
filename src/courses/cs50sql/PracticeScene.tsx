import type { SceneProps } from '../../engine/plugin'
import { EvidenceTools } from './EvidenceTools'
import { Tables } from './CaseFile'
import { drills } from './practice'
import './detective.css'
export default function PracticeScene({ exercise }: SceneProps) {
  const trial = drills.get(exercise)
  if (!trial) return null
  const { sheet, lead } = trial
  return (
    <section className="sql-file sql-extension" aria-label="Case file">
      <div className="sql-folder">SQL Detective · Practice</div>
      <h2>Evidence desk</h2>
      <p>{sheet.note}</p>
      <EvidenceTools sheet={sheet} />
      {lead?.rules.bind && (
        <p>
          Supplied <code>:value</code> = <code>{lead.rules.bind[0]}</code>
        </p>
      )}
      {sheet.file && <Tables file={sheet.file} />}
      {lead?.rules.demo && (
        <details className="sql-demo">
          <summary>Sample edits for Run SQL</summary>
          <pre>{lead.rules.demo}</pre>
        </details>
      )}
    </section>
  )
}
