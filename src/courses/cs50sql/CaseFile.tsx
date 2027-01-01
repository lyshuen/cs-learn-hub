import { useState } from 'react'
import { FolderOpen, Table2 } from 'lucide-react'
import { assignments } from './catalog'
import type { FileData } from './model'
import { ResultTable } from '../../ui/ResultTable'
import './detective.css'

export function Tables({ file }: { file: FileData }) {
  const [selected, select] = useState(0)
  const current = file.tables[selected]
  const columns = current.fields.map((field) => field.split(' ')[0])
  return (
    <div className="sql-tables">
      <fieldset aria-label="Evidence tables" className="sql-files">
        {file.tables.map(({ name }, i) =>
          file.tables.length > 1 ? (
            <button type="button" key={name} onClick={() => select(i)} aria-pressed={selected === i}>
              <Table2 size={15} aria-hidden />
              {name}
            </button>
          ) : (
            <strong key={name}>
              <Table2 size={16} aria-hidden />
              {name}
            </strong>
          ),
        )}
      </fieldset>
      <ResultTable grid={{ columns, rows: current.rows }} label={`${current.name} records`} />
      <details>
        <summary>Table structure</summary>
        <pre>
          {file.tables
            .map((t) => `CREATE TABLE ${t.name} (\n  ${t.fields.join(',\n  ')}\n);`)
            .join('\n\n')}
          {file.setup && `\n${file.setup}`}
        </pre>
      </details>
    </div>
  )
}

export default function CaseFile({ exercise }: { exercise: string }) {
  const assignment = assignments.get(exercise)
  if (!assignment) return null
  const { chapter, label, lesson, lead } = assignment
  return (
    <section className="sql-file" aria-label="Case file">
      <div className="sql-folder">
        <FolderOpen size={22} aria-hidden />
        {label}
      </div>
      <h2>{chapter.title}</h2>
      <p>{lesson.note}</p>
      {lead.rules.bind && (
        <p className="sql-bound">
          Supplied <code>:value</code> = <code>{lead.rules.bind[0]}</code>
        </p>
      )}
      <Tables file={lesson.file} />
      {lead.rules.demo && (
        <details className="sql-demo">
          <summary>Sample edits for Run SQL</summary>
          <p>
            When your script returns no rows of its own, the desk tries these edits and shows the result.
          </p>
          <pre>{lead.rules.demo.replaceAll('; ', ';\n')}</pre>
        </details>
      )}
    </section>
  )
}
