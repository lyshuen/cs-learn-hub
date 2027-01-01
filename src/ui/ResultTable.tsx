import type { Grid } from '../engine/sql/runtime'

export function ResultTable({
  grid,
  label,
  className = 'sql-scroll',
}: {
  grid: Grid
  label: string
  className?: string
}) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to scroll wide results
    <section className={className} tabIndex={0} aria-label={label}>
      <table>
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {grid.columns.map((column, i) => (
              // SQL output may contain duplicate columns and duplicate rows.
              // biome-ignore lint/suspicious/noArrayIndexKey: the position is part of the result
              <th key={i} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((row, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the position is part of the result
            <tr key={i}>
              {row.map((value, j) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the position is part of the result
                <td key={j}>
                  {value === null ? <em>NULL</em> : value === '' ? <em>Empty text</em> : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!grid.rows.length && <p>No rows</p>}
    </section>
  )
}
