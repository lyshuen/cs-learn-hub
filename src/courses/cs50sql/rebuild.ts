import type { Draft } from './projectDraft'
import type { Preview, Grid } from '../../engine/sql/runtime'
export type Report = {
  ok: boolean
  message: string
  original?: Grid[]
  changed?: Grid[]
  links?: Grid
  checks: string[]
}
type Runner = (sql: string, report?: string) => Promise<Preview>
const join = (...parts: string[]) => parts.map((text) => `${text.trimEnd()}\n;`).join('\n')
const relationships = `SELECT s.name AS child,k."from" AS field,k."table" AS parent,k."to" AS target,k.id AS link
 FROM sqlite_schema s JOIN pragma_foreign_key_list(s.name) k WHERE s.type='table' ORDER BY 1,2;`
// Each call is a fresh, bounded SQLite workspace. User text never becomes the
// trusted FileData definition, including on a local import or backup restore.
export async function rebuild(
  d: Draft,
  run: Runner,
  mode: 'inspect' | 'report' | 'check',
): Promise<Report> {
  const out: Report = { ok: false, message: '', checks: [] }
  function fail(message: string) {
    return { ...out, message }
  }
  if (!d.schema.trim()) return fail('Write a schema first. Start with CREATE TABLE.')
  const structure = await run(d.schema, relationships)
  if (structure.problem) return fail(`Schema · ${structure.message}`)
  out.links = structure.grids.at(-1)
  if (mode === 'inspect')
    return {
      ...out,
      ok: true,
      message: 'Schema ran. Compare the declared foreign keys with your diagram.',
    }
  if (!d.data.trim() || !d.queries.trim()) return fail('Add sample data and a report query first.')
  const base = join(d.schema, d.data)
  const report = async (change: string) => run(join(base, change), d.queries)
  const a = await report('')
  if (a.problem) return fail(`Original file · ${a.message}`)
  out.original = a.grids
  if (!out.original.length) return fail('Finish queries.sql with a report that returns columns.')
  if (mode === 'report') return { ...out, ok: true, message: 'Original report rebuilt from empty.' }
  if (!d.change.trim() || !d.prediction.trim())
    return fail('Predict the new result and supply a change before comparing.')
  const b = await report(d.change)
  if (b.problem) return fail(`Changed file · ${b.message}`)
  out.changed = b.grids
  if (!out.links?.rows.length)
    return fail('Declare at least one foreign key. Compare its ends with your diagram.')
  // With foreign keys enabled, a fully populated child key proves a real link.
  // Group composite keys so that a partially NULL one does not count.
  const quote = (name: unknown) => `"${String(name).replaceAll('"', '""')}"`
  const groups = new Map<string, string[]>()
  for (const [child, field, , , id] of out.links.rows) {
    const key = JSON.stringify([child, id])
    const group = groups.get(key) ?? []
    group.push(`${quote(field)} IS NOT NULL`)
    groups.set(key, group)
  }
  const tests = [...groups].map(
    ([key, terms]) => `EXISTS(SELECT 1 FROM ${quote(JSON.parse(key)[0])} WHERE ${terms.join(' AND ')})`,
  )
  const sides = await run(
    base,
    'SELECT NOT EXISTS(SELECT 1 FROM pragma_foreign_key_check) AND (' +
      tests.join(' OR ') +
      ') AS linked;',
  )
  if (sides.problem || sides.grids[0]?.rows[0]?.[0] !== 1)
    return fail(`Add a valid linked pair to your sample data. ${sides.problem ? sides.message : ''}`)
  out.checks.push('Both databases rebuilt. The original contains a valid linked pair.')
  if (!d.reject1.trim() || !d.reject2.trim() || d.reject1.trim() === d.reject2.trim())
    return fail('Write two different invalid inserts.')
  for (const [i, sql] of [d.reject1, d.reject2].entries()) {
    const attempt = await run(join(base, sql))
    if (!attempt.problem) return fail(`Invalid record ${i + 1} was accepted. Recheck the rule.`)
    if (!/constraint failed|cannot store .* value in .* column/i.test(attempt.message))
      return fail(`Invalid record ${i + 1} needs a constraint failure. ${attempt.message}`)
    out.checks.push(`Record ${i + 1} rejected · ${attempt.message}`)
  }
  if (JSON.stringify(a.grids) === JSON.stringify(b.grids))
    return fail('The report stayed the same. Choose a clue that affects the result.')
  if (![d.schema, d.queries].every((t) => /--\s*\S|\/\*\s*\S/.test(t)))
    return fail('Annotate both schema.sql and queries.sql with comments explaining a choice.')
  return {
    ...out,
    ok: true,
    message:
      'Rebuild checks passed. Compare your prediction to both tables and complete the separate human review.',
  }
}
