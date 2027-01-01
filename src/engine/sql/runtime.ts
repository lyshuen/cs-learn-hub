import type { Database, SqlJsStatic, SqlValue } from 'sql.js'
import type { Feedback } from '../types'
import type { Finding } from './model'
import { type Cell, type FileData, type Lead, limit, type Rules } from './model'

export interface Grid {
  columns: string[]
  rows: Cell[][]
}

export interface Preview {
  grids: Grid[]
  message: string
  problem?: boolean
}

export interface Request {
  file: FileData
  sql: string
  /** Optional read-only report to run after a local project's setup, in the same database. */
  report?: string
  lead?: Lead
  check?: boolean
  finding?: Finding
  choice?: number
}

function open(SQL: SqlJsStatic, file: FileData, variant: boolean) {
  const db = new SQL.Database()
  try {
    db.run(`PRAGMA hard_heap_limit=33554432;
      PRAGMA max_page_count=512;
      PRAGMA temp_store=MEMORY;
      PRAGMA trusted_schema=OFF;
      PRAGMA foreign_keys=ON;`)
    for (const { name, fields, rows } of file.tables) {
      db.run(`CREATE TABLE ${name} (${fields.join(', ')});`)
      for (const row of rows) db.run(`INSERT INTO ${name} VALUES(${row.map(() => '?').join(',')})`, row)
    }
    if (file.setup) db.run(file.setup)
    if (variant) db.run(file.change)
    return db
  } catch (error) {
    db.close()
    throw error
  }
}

function cell(value: SqlValue): Cell {
  if (value instanceof Uint8Array) throw new Error('Use hex() to display binary values.')
  if (typeof value === 'string' && value.length > 1000)
    throw new Error('Keep each value under 1,001 characters.')
  if (
    typeof value === 'number' &&
    (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)
  )
    throw new Error('Cast large numbers to TEXT to display them exactly.')
  return value
}

// Only used to distinguish techniques in the lesson. SQLite parses the actual statements.
function words(sql: string): string[] {
  return (
    sql
      .replace(/--[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|'(?:[^']|'')*'|"(?:[^"]|"")*"|\[[^\]]*\]|`[^`]*`/g, ' ')
      .toUpperCase()
      .match(/[A-Z_][A-Z_0-9]*/g) ?? []
  )
}

function execute(db: Database, sql: string, bind?: Cell, beforeEnd?: string) {
  if (sql.length > limit || sql.includes('\0'))
    throw new Error('Use up to 12,000 characters of SQL without null bytes.')
  // Keep administrative operations out of this disposable, worker-local database.
  if (words(sql).some((w) => ['PRAGMA', 'ATTACH', 'DETACH', 'VACUUM', 'LOAD_EXTENSION'].includes(w)))
    throw new Error(
      'Use ordinary SQL here. Database settings, file operations and extensions are unavailable.',
    )
  let pending: Grid | undefined
  let count = 0
  let size = 0
  const grids: Grid[] = []
  const statements: string[] = []
  const updates: number[] = []
  for (const statement of db.iterateStatements(sql)) {
    if (++count > 24) throw new Error('Run up to 24 statements at a time.')
    const terms = words(statement.getSQL())
    statements.push(terms.join(' '))
    if (beforeEnd && ['COMMIT', 'ROLLBACK', 'END'].includes(terms[0] ?? ''))
      pending = execute(db, beforeEnd).grids[0]
    if (bind !== undefined) statement.bind({ ':value': bind })
    const columns = statement.getColumnNames()
    if (columns.length > 12 || columns.some((c) => c.length > 100))
      throw new Error('Select up to 12 columns with short names. Try AS for a shorter label.')
    const rows: Cell[][] = []
    while (statement.step()) {
      if (rows.length === 100) throw new Error('Over 100 rows. Narrow the search with WHERE or LIMIT.')
      const row = statement.get().map(cell)
      size += JSON.stringify(row).length
      if (size > 32000) throw new Error('The results are too large. Select fewer rows or columns.')
      rows.push(row)
    }
    if (terms[0] === 'UPDATE' || (terms[0] === 'WITH' && terms.includes('UPDATE')))
      updates.push(db.getRowsModified())
    if (columns.length) grids.push({ columns, rows })
  }
  if (!count) throw new Error('Write a SQL statement first. Try SELECT * FROM followed by a table name.')
  return { grids, statements, pending, updates }
}

function message(error: unknown) {
  const detail = error instanceof Error ? error.message.slice(0, 250) : 'Check your SQL.'
  if (/no such (table|column)/i.test(detail))
    return `${detail}. Check the names in the case file. Put text values in single quotes.`
  if (/syntax error|incomplete input/i.test(detail))
    return `${detail}. Check commas, quotes and the order of your clauses.`
  if (/readonly/i.test(detail)) return 'This lead needs a query. Try edits in the notebook.'
  return detail
}

export function preview(SQL: SqlJsStatic, { file, sql, lead, report }: Request): Preview {
  const db = open(SQL, file, false)
  try {
    const setup = execute(db, sql, lead?.rules.bind?.[0])
    if (report !== undefined) {
      if (sql.length + report.length > limit)
        throw Error('Keep setup and report within 12,000 characters.')
      db.run('PRAGMA query_only=ON')
    }
    const { grids, statements } = report === undefined ? setup : execute(db, report)
    if (report !== undefined && setup.statements.length + statements.length > 24)
      throw Error('Run up to 24 statements at a time.')
    if (lead?.rules.matchUpdates && setup.updates.length)
      grids.push({ columns: ['Request', 'Rows matched'], rows: setup.updates.map((n, i) => [i + 1, n]) })
    const { inspect, demo, workload } = lead?.rules ?? {}
    let prefix = ''
    if ((!grids.length || lead?.rules.matchUpdates) && inspect) {
      try {
        if (workload)
          for (const query of workload.queries)
            grids.push(...execute(db, `EXPLAIN QUERY PLAN ${query}`).grids)
        if (demo) {
          execute(db, demo)
          prefix = 'After the sample edits · '
        }
        grids.push(...execute(db, inspect).grids)
      } catch (error) {
        return {
          grids,
          problem: true,
          message: `While inspecting the result of your script, SQLite reported ${message(error)}`,
        }
      }
    }
    return {
      grids,
      message: grids.length
        ? prefix +
          grids.map((g) => `${g.rows.length} ${g.rows.length === 1 ? 'row' : 'rows'}`).join(' · ')
        : `${statements.length} ${statements.length === 1 ? 'statement' : 'statements'} ran. Add SELECT to see the result.`,
    }
  } catch (error) {
    return { grids: [], message: message(error), problem: true }
  } finally {
    db.close()
  }
}

function checkTechnique(statements: string[], rules: Rules) {
  if (!rules.inspect && statements.length !== 1)
    throw new Error('Send one result query. Run exploratory statements separately.')
  const tokens = statements.join(' ; ').split(' ')
  if (!rules.inspect && !tokens.includes('FROM'))
    throw new Error('Read the case tables so your answer can follow changed records.')
  if (rules.transaction) {
    const actions = statements.map((s) => s.split(' ')[0]).filter((s) => s !== 'SELECT')
    if (
      actions[0] !== 'BEGIN' ||
      actions.length < 3 ||
      actions.slice(1, -1).some((s) => s !== 'UPDATE') ||
      (actions.at(-1) !== rules.transaction &&
        !(rules.transaction === 'COMMIT' && actions.at(-1) === 'END'))
    )
      throw new Error(`Group all your UPDATE statements between BEGIN and ${rules.transaction}.`)
  }
  let start = 0
  for (const term of rules.terms ?? []) {
    const next = tokens.indexOf(term, start)
    if (next < 0) throw new Error(`Use ${term} for this lead. Check the case note for the technique.`)
    start = next + 1
  }
  if (rules.ordered && !statements.some((s) => /\bORDER BY\b/.test(s)))
    throw new Error('The rows need a reliable order. Use ORDER BY even if they look sorted today.')
}

function result(SQL: SqlJsStatic, file: FileData, lead: Lead, sql: string, variant: boolean) {
  const db = open(SQL, file, variant)
  const { rules } = lead
  try {
    if (!rules.inspect) db.run('PRAGMA query_only=ON')
    const { grids, statements, pending, updates } = execute(
      db,
      sql,
      rules.bind?.[variant ? 1 : 0],
      rules.during ?? (rules.transaction ? rules.inspect : undefined),
    )
    checkTechnique(statements, rules)
    const snapshots: Grid[] = []
    if (rules.repeat && rules.inspect) {
      snapshots.push(...execute(db, rules.inspect).grids)
      updates.push(...execute(db, sql).updates)
    }
    if (rules.workload) {
      const { table, budget, queries } = rules.workload
      const count = db.exec(
        "SELECT COUNT(*) FROM sqlite_schema WHERE type='index' AND sql IS NOT NULL",
      )[0].values[0][0]
      if (Number(count) > budget) throw Error(`Use at most ${budget} explicit indexes.`)
      for (const query of queries) {
        const plan = execute(db, `EXPLAIN QUERY PLAN ${query}`).grids[0]
        const steps = plan.rows.map((row) => String(row[3]))
        if (
          !steps.some((step) => step.startsWith(`SEARCH ${table} USING `) && /INDEX/i.test(step)) ||
          steps.some((step) => step.includes('TEMP B-TREE FOR ORDER BY'))
        )
          throw Error(
            'Look for an indexed search with no separate sort. Check the equality keys before the ordering key.',
          )
      }
    }
    for (const probe of rules.probes ?? []) {
      let rejected = false
      try {
        db.run(probe.sql)
      } catch (error) {
        if (
          !/constraint failed|cannot store .* value in .* column|not null|not unique/i.test(
            message(error),
          )
        )
          throw new Error(probe.reason)
        rejected = true
      }
      if (rejected !== !!probe.rejects) throw new Error(probe.reason)
      if (probe.snapshot) snapshots.push(...execute(db, probe.snapshot).grids)
    }
    // A schema change can preserve the rows but lose a column type, or vice versa.
    const results = rules.inspect ? execute(db, rules.inspect).grids : grids
    results.unshift(...snapshots)
    if (!results.length) throw new Error('Return a table of results for this lead.')
    // EXPLAIN on two unrelated queries can produce the same plan. Check the underlying query too.
    let query: Grid | undefined
    if (rules.plan) {
      const prefix = /^\s*EXPLAIN\s+QUERY\s+PLAN\s+/i
      if (!prefix.test(sql)) throw new Error('Start your SELECT with EXPLAIN QUERY PLAN.')
      query = execute(db, sql.replace(prefix, '')).grids[0]
    }
    return { results, pending, query, updates }
  } finally {
    db.close()
  }
}

function difference(expected: Grid, actual: Grid, ordered = false) {
  if (actual.columns.length !== expected.columns.length)
    return `Expected ${expected.columns.length} columns but found ${actual.columns.length}. Check what you selected.`
  if (actual.rows.length !== expected.rows.length) {
    const advice =
      actual.rows.length > expected.rows.length
        ? 'Check for repeated matches or rows that pass only part of the filter.'
        : 'Trace a missing row through the filters and links. Check whether a missing value excluded it.'
    return `Found ${actual.rows.length} rows. The evidence needs ${expected.rows.length}. ${advice}`
  }
  const a = actual.rows.map((r) => JSON.stringify(r))
  const b = expected.rows.map((r) => JSON.stringify(r))
  if (
    ordered &&
    a.some((row, i) => row !== b[i]) &&
    JSON.stringify([...a].sort()) === JSON.stringify([...b].sort())
  )
    return 'Right records, different order. Check the sort direction and how ties break.'
  const remaining = [...b]
  for (const [i, row] of a.entries()) {
    const match = remaining.indexOf(row)
    if (match === -1)
      return `Row ${i + 1} does not match the evidence. Check the values, duplicates and column order.`
    remaining.splice(match, 1)
  }
}

export function grade(SQL: SqlJsStatic, file: FileData, lead: Lead, sql: string): Feedback {
  for (const variant of [false, true]) {
    // A broken reference case is an infrastructure failure, never a learner mistake.
    const expected = result(SQL, file, lead, lead.answer, variant)
    let issue: string | undefined
    try {
      const actual = result(SQL, file, lead, sql, variant)
      if (expected.pending && (!actual.pending || difference(expected.pending, actual.pending)))
        issue =
          'The values differ just before the transaction ends. Check which rows change and by how much.'
      else if (
        lead.rules.matchUpdates &&
        JSON.stringify(expected.updates) !== JSON.stringify(actual.updates)
      )
        issue =
          'Check how many rows each UPDATE matches. A full trip must match zero rows, even if the new value would be unchanged.'
      else if (expected.query && (!actual.query || difference(expected.query, actual.query)))
        issue = 'This plan describes a different query. Keep the original SELECT and its conditions.'
      else if (actual.results.length !== expected.results.length)
        issue = 'Check the number of result tables.'
      else {
        for (const [i, grid] of expected.results.entries()) {
          issue =
            lead.rules.names &&
            JSON.stringify(grid.columns) !== JSON.stringify(actual.results[i].columns)
              ? 'Check column names and their order. Use AS to label computed values.'
              : difference(grid, actual.results[i], lead.rules.ordered)
          if (issue) {
            if (expected.results.length > 1) issue = `Result ${i + 1} · ${issue}`
            break
          }
        }
      }
    } catch (error) {
      issue = message(error)
    }
    if (issue)
      return {
        ok: false,
        message: variant
          ? `The visible file matches, but the rule fails on changed records. ${issue} ${lead.hint}`
          : `${issue} ${lead.hint}`,
      }
  }
  return { ok: true, message: lead.why }
}

export function submit(SQL: SqlJsStatic, request: Request): Feedback {
  const { lead, file, sql, finding, choice } = request
  if (!lead) throw new Error('Missing SQL assignment')
  const feedback = grade(SQL, file, lead, sql)
  if (feedback.ok && finding && choice !== finding.answer) {
    const reason = choice === undefined ? undefined : finding.choices[choice]?.[1]
    return {
      ok: false,
      message: `Your SQL works. ${reason ?? 'Choose a conclusion from the case evidence to finish.'}`,
    }
  }
  return feedback
}
