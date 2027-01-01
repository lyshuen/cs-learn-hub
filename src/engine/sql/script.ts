import type { Cell, FileData } from './model'

// Only the authored fixture is serialized. A download can run in a fresh SQLite database.
function literal(value: Cell) {
  if (value === null) return 'NULL'
  return typeof value === 'number' ? String(value) : `'${value.replaceAll("'", "''")}'`
}
export function script(file: FileData | undefined, sql: string) {
  if (!file) return sql
  const setup = file.tables.map(({ name, fields, rows }) =>
    [
      `CREATE TABLE ${name} (${fields.join(', ')});`,
      ...rows.map((row) => `INSERT INTO ${name} VALUES (${row.map(literal).join(', ')});`),
    ].join('\n'),
  )
  return [...setup, ...(file.setup ? [file.setup] : []), sql].join('\n\n')
}
