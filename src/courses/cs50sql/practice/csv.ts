import type { Grid } from '../../../engine/sql/runtime'
// A bounded local preview. Every field stays text until the learner converts it.
export function parseCsv(source: string): Grid {
  if (source.length > 8000 || source.includes('\0'))
    throw Error('Use a small text file of up to 8,000 characters.')
  const rows: string[][] = []
  let row: string[] = [],
    cell = '',
    quoted = false,
    ended = false
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch !== '"') cell += ch
      else if (text[i + 1] === '"') {
        cell += '"'
        i++
      } else {
        quoted = false
        ended = true
      }
    } else if (ch === ',' || ch === '\n') {
      row.push(cell)
      cell = ''
      ended = false
      if (ch === '\n') {
        rows.push(row)
        row = []
      }
    } else if (ended) throw Error('Expected a comma or line break after closing quotes.')
    else if (ch === '"') {
      if (cell) throw Error('Open quotes only at the start of a field.')
      quoted = true
    } else cell += ch
  }
  if (quoted) throw Error('Close the quoted field.')
  if (row.length || cell || ended) rows.push([...row, cell])
  const columns = rows.shift()
  if (
    !columns ||
    columns.length > 12 ||
    columns.some((c) => !c.trim()) ||
    new Set(columns).size !== columns.length
  )
    throw Error('Use a header with 1–12 distinct names.')
  if (!rows.length || rows.length > 100) throw Error('Include 1–100 data records.')
  const bad = rows.findIndex((r) => r.length !== columns.length)
  if (bad >= 0) throw Error(`Record ${bad + 1} does not match the header width.`)
  return { columns, rows }
}
