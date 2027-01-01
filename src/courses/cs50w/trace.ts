import { run } from '../../engine/sql/client'
import { lead, type Cell } from '../../engine/sql/model'
import { runJS } from '../../engine/web/preview/client'
import { runPython } from './python'
import { appRoute, viewName } from './files'
import type { Files } from './projects'

export type RequestInput = { raw: string; method: string; path: string }
export type TraceStep = { name: string; note: string; detail: string }
export type TraceResult = { steps: TraceStep[]; status: number; reply: string }

export function viewSource(slug: string, code: string) {
  // The field is passed as standard input. Only the fixed function name and
  // the project's own Python source belong in the program.
  return `${code}
_result = ${viewName(slug)}(input())
if type(_result) is int and abs(_result) <= 9007199254740991:
    print("\\n@value", _result)
elif type(_result) is str and len(_result) <= 200:
    print("\\n@text", _result.encode("utf-8").hex())
elif _result is None:
    print("\\n@invalid")
else:
    print("\\n@type")`
}

export function viewValue(output: string): Cell | undefined {
  const last = output.trimEnd().split('\n').at(-1) ?? ''
  if (last === '@invalid') return null
  if (/^@value -?\d+$/.test(last)) {
    const value = Number(last.slice(7))
    if (Number.isSafeInteger(value)) return value
  }
  if (/^@text(?: [0-9a-f]{2}(?:[0-9a-f]{2})*)?$/.test(last)) {
    const bytes = last.slice(6).match(/../g) ?? []
    if (bytes.length <= 800)
      return new TextDecoder().decode(new Uint8Array(bytes.map((b) => parseInt(b, 16))))
  }
}

export async function trace(
  slug: string,
  files: Files,
  input: RequestInput,
  signal: AbortSignal,
): Promise<TraceResult> {
  const steps: TraceStep[] = []
  const step = (name: string, note: string, detail: string) => steps.push({ name, note, detail })
  const finish = (status: number, reply: string, payload = reply) => {
    step('Response', 'The server returns a status and a body.', `HTTP ${status}\n${payload}`)
    step('Updated page', 'The page writes the result to #reply as text.', reply)
    return { steps, status, reply }
  }
  const { raw, method, path } = input
  const route = appRoute(slug)
  step(
    'Browser',
    'The browser turns the field into a query parameter.',
    `${method} ${path}?value=${encodeURIComponent(raw)}`,
  )
  step(
    'Server',
    'The local router compares the path and method.',
    `Expected GET ${route}\nReceived ${method} ${path}`,
  )
  if (path !== route) return finish(404, 'Page not found. Check the path.')
  if (method !== 'GET') return finish(405, 'Use GET for this search.')
  const python = await runPython(viewSource(slug, files['view.py']), signal, '', `${raw}\n`)
  const value = python.ok ? viewValue(python.output) : undefined
  const call = `${viewName(slug)}(${JSON.stringify(raw)})`
  step(
    'Python',
    'The view validates the field before it reaches SQLite.',
    call +
      ' → ' +
      (value === undefined
        ? python.problem || python.output.trim().slice(-500) || 'No value returned'
        : value === null
          ? 'None'
          : JSON.stringify(value)),
  )
  if (value === undefined)
    return finish(500, 'Check view.py. Return a short string, an integer or None.')
  if (value === null) return finish(400, 'Check the value and try again.')
  const bound = lead('trace', '', '', '', '', '', '', '', { bind: [value, value] })
  const result = await run(
    {
      file: { tables: [], change: '' },
      sql: `${files['data.sql']}\n${files['query.sql']}`,
      lead: bound,
    },
    signal,
  )
  const grid = result.grids.at(-1)
  step(
    'Database',
    'SQLite binds :value and runs the query on a fresh copy of your data.',
    `:value = ${JSON.stringify(value)}\n${files['query.sql']}\n${result.problem ? result.message : grid ? JSON.stringify(grid.rows) : 'No result table.'}`,
  )
  if (result.problem || !grid) return finish(500, `Check data.sql and query.sql. ${result.message}`)
  const js = await runJS(
    { code: files['main.js'], fn: 'describe', calls: [[[grid.rows], null]] },
    signal,
  )
  let reply: unknown
  try {
    reply = JSON.parse(js.values?.[0] ?? 'null')
  } catch {
    reply = undefined
  }
  const ok = typeof reply === 'string' && !!reply.trim() && reply.length <= 1600
  const done = finish(
    200,
    typeof reply === 'string' && ok
      ? reply
      : `Check describe(rows) in main.js. ${js.problem || 'Return a short message.'}`,
    JSON.stringify(grid.rows),
  )
  if (!ok)
    steps[steps.length - 1].note = 'The server succeeded, but the page could not display the result.'
  return done
}
