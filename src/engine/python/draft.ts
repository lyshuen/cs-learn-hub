export const stages = ['scope', 'design', 'build', 'revision', 'handoff'] as const
export type Stage = (typeof stages)[number]
export type ProjectPlan = Partial<Record<Stage | 'expected' | 'requirements', string>> & {
  reviewed?: Stage[]
  check?: { ok: boolean; message: string }
}

export function validPlan(data: unknown) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false
  const plan = data as ProjectPlan
  const check = plan.check
  return (
    (check === undefined ||
      (check &&
        typeof check.ok === 'boolean' &&
        typeof check.message === 'string' &&
        check.message.length <= 1200)) &&
    (plan.reviewed === undefined ||
      (Array.isArray(plan.reviewed) &&
        new Set(plan.reviewed).size === plan.reviewed.length &&
        plan.reviewed.every((k) => stages.includes(k)))) &&
    [...stages, 'expected', 'requirements'].every((k) => {
      const field = plan[k as Stage]
      return field === undefined || (typeof field === 'string' && field.length <= 1000)
    })
  )
}

export interface PythonDraft {
  code: string
  tests: string
  input: string
  notes: string
  plan?: ProjectPlan
}

export const limits = { code: 12000, tests: 6000, input: 1000, notes: 1000 }

export function validPythonDraft(value: unknown): value is PythonDraft {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  if ('plan' in value && value.plan !== undefined && !validPlan(value.plan)) return false
  return Object.entries(limits).every(([key, max]) => {
    const field = (value as Record<string, unknown>)[key]
    return typeof field === 'string' && field.length <= max
  })
}

export function validPythonEntry([key, value]: [string, unknown]) {
  return (
    /^(board|project|blank|p-[a-z0-9-]{1,98}\/[a-z][a-z0-9-]{0,99})$/.test(key) &&
    validPythonDraft(value)
  )
}
