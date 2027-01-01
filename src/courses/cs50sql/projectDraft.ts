export const fields = {
  design: ['DESIGN.md', 3200],
  diagram: ['diagram.txt', 1000],
  schema: ['schema.sql', 3500],
  data: ['sample.sql', 2500],
  queries: ['queries.sql', 2100],
  change: ['changed.sql', 1000],
  prediction: ['prediction.txt', 600],
  reject1: ['invalid-1.sql', 600],
  reject2: ['invalid-2.sql', 600],
} as const
export type Field = keyof typeof fields
export const keys = Object.keys(fields) as Field[]
export const rubric = [
  'Scope names a reader, a useful decision and an exclusion.',
  'The diagram and text describe keys, cardinality and optional links.',
  'The walkthrough explains the two results, a trade-off and a limitation.',
  'The question, model and invented data are my own work.',
]
export type Draft = Record<Field, string> & { reviewed: number[]; version: 1 }
export const empty: Draft = {
  design: '',
  diagram: '',
  schema: '',
  data: '',
  queries: '',
  change: '',
  prediction: '',
  reject1: '',
  reject2: '',
  reviewed: [],
  version: 1,
}
export function readDraft(s: string): Draft | undefined {
  if (s.length > 20000) return
  try {
    const x = JSON.parse(s)
    if (
      x?.version !== 1 ||
      Object.keys(x).length !== keys.length + 2 ||
      !Array.isArray(x.reviewed) ||
      new Set(x.reviewed).size !== x.reviewed.length ||
      !x.reviewed.every(
        (n: unknown) => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < rubric.length,
      )
    )
      return
    for (const key of keys)
      if (typeof x[key] !== 'string' || x[key].length > fields[key][1] || x[key].includes('\0')) return
    return x
  } catch {
    return
  }
}
export const casebook = { starter: JSON.stringify(empty), valid: (s: string) => !!readDraft(s) }
