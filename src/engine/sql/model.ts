export const limit = 12000
export type Cell = string | number | null

export interface EvidenceTable {
  name: string
  fields: string[]
  rows: Cell[][]
}

export function table(name: string, fields: string[], rows: Cell[][]): EvidenceTable {
  return { name, fields, rows }
}

export interface FileData {
  tables: EvidenceTable[]
  // A second edition of the file catches answers that only fit the visible rows.
  change: string
  setup?: string
}

export interface Probe {
  sql: string
  reason: string
  rejects?: boolean
  // Inspect an intermediate state before the next action can mask a mistake.
  snapshot?: string
}

export interface Rules {
  ordered?: boolean
  names?: boolean
  repeat?: boolean
  // A no-op update can still acknowledge a reservation. Check rows matched per request.
  matchUpdates?: boolean
  // Accept other index names and equivalent strategies.
  workload?: { table: string; budget: number; queries: string[] }
  // For writes, inspect the resulting database instead of a returned answer.
  inspect?: string
  probes?: Probe[]
  // Sample actions let learners see a trigger or default operate before grading.
  demo?: string
  during?: string
  transaction?: 'COMMIT' | 'ROLLBACK'
  plan?: boolean
  // Optional sequence of SQL terms where the technique itself is the task.
  terms?: string[]
  bind?: [Cell, Cell]
}

export function lead(
  id: string,
  title: string,
  prompt: string,
  starter: string,
  answer: string,
  hint: string,
  guide: string,
  why: string,
  rules: Rules = {},
) {
  return { id, title, prompt, starter, answer, hint, guide, why, rules }
}
export type Lead = ReturnType<typeof lead>

// One interpretation per case. The query has to work before the learner's
// conclusion can be judged against the original evidence.
export interface Finding {
  question: string
  choices: Array<[label: string, reason: string]>
  answer: number
}
