import { resolve, templates } from './django'
import { gitState } from './git'
import type { ModelLab } from './model'

export type ModelResult = ReturnType<typeof gitState>

function pipeline(jobs: string[], source: string, failed: string, branch: string) {
  const plan = new Map<string, { onlyMain: boolean; needs: string[] }>()
  for (const line of source
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)) {
    const match = line.match(/^(\w+)(@main)?(?:\s*:\s*(.*))?$/)
    if (!match || !jobs.includes(match[1])) throw Error('Use one listed job per line. Try build: test.')
    const [, name, condition, list] = match
    if (plan.has(name)) throw Error(`List ${name} just once.`)
    const needs = list ? list.split(/\s+/) : []
    if (needs.some((n) => !jobs.includes(n)) || needs.length !== new Set(needs).size)
      throw Error('List each required job once, separated by spaces.')
    plan.set(name, { onlyMain: !!condition, needs: needs.sort() })
  }
  const missing = jobs.filter((n) => !plan.has(n))
  if (missing.length) throw Error(`Include these jobs · ${missing.join(', ')}`)
  const job = (name: string) => {
    const entry = plan.get(name)
    if (!entry) throw Error('Missing job.')
    return entry
  }
  const active = new Set<string>()
  const result = (name: string): string => {
    if (active.has(name)) throw Error('A job depends on itself. Break the loop.')
    const { onlyMain, needs } = job(name)
    active.add(name)
    const before = needs.map(result)
    active.delete(name)
    if (onlyMain && branch !== 'main') return 'Skipped'
    if (before.some((s) => s !== 'Passed')) return 'Blocked'
    return name === failed ? 'Failed' : 'Passed'
  }
  const rows = jobs.map((name) => {
    const { onlyMain, needs } = job(name)
    return [name, needs.join(' + ') || '—', onlyMain ? 'main' : 'Both', result(name)]
  })
  return {
    title: 'CI simulation',
    rows,
    columns: ['Job', 'Needs', 'Branch', 'Result'],
    extra: [],
    problem: '',
    state: JSON.stringify(jobs.map((name) => plan.get(name))),
  }
}

function scale(lab: Extract<ModelLab, { kind: 'scale' }>, source: string) {
  const lines = source
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  const workers = Number(lines.find((l) => l.startsWith('workers'))?.match(/^workers\s*=\s*(\d+)$/)?.[1])
  const cache = lines.find((l) => l.startsWith('cache'))?.match(/^cache\s*=\s*(on|off)$/)?.[1]
  if (lines.length !== 2 || !workers || workers > 12 || !cache)
    throw Error('Set workers to 1 through 12 and cache to on or off. Use a line for each setting.')
  const cached = cache === 'on' ? (lab.demand * lab.hits) / 100 : 0
  const incoming = lab.demand - cached,
    slots = workers * lab.capacity
  const cost = workers * 3 + (cache === 'on' ? 2 : 0)
  const spare = slots - incoming
  const ok = spare >= lab.target && cost <= lab.cost && (!lab.fresh || cache === 'off')
  return {
    title: 'Capacity simulation',
    columns: ['Per second', 'Requests'],
    problem: '',
    state: String(ok),
    rows: [
      ['Visitors', String(lab.demand)],
      ['Served by cache', String(cached)],
      ['Reaching workers', String(incoming)],
      ['Capacity', String(slots)],
      ['Spare slots', String(spare)],
    ],
    extra: [
      `Budget · ${cost} of ${lab.cost} coins`,
      `Reserve · ${spare} of ${lab.target} required slots`,
      ...(lab.fresh && cache === 'on' ? ['Fresh data required. Turn off the shared cache.'] : []),
    ],
  }
}

export function simulate(lab: ModelLab, source: string, failed = '', branch = 'main'): ModelResult {
  try {
    if (lab.kind === 'git') return gitState(lab.branch, source)
    if (lab.kind === 'pipeline') return pipeline(lab.jobs, source, failed, branch)
    if (lab.kind === 'scale') return scale(lab, source)
    const route = lab.kind === 'route'
    const rows = route ? resolve(source, lab.paths) : templates(source, lab.contexts)
    return {
      title: route ? 'Django routing model' : 'Django template model',
      problem: '',
      rows,
      columns: route ? ['Request', 'View', 'Arguments'] : ['Context', 'Rendered text'],
      state: JSON.stringify(rows),
      extra: [],
    }
  } catch (e) {
    return {
      title: 'Simulation paused',
      problem: (e as Error).message,
      rows: [],
      columns: [],
      state: '',
      extra: [],
    }
  }
}
