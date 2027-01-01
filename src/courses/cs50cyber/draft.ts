import { draftLimit } from '../../engine/plugin'
import { studies } from './catalog'
import { instrument, observe } from './boards'
export const fields = [
  'Incident and course connection',
  'Incident date',
  'Planned submission date',
  'CVE identifier',
  'Primary source URL',
  'Second source URL',
  'Timeline and uncertainty',
  'Control and failure',
  'Impact and affected groups',
  'Safeguards, owners and tests',
  'Storyboard and citations',
  'Rehearsal minutes',
  'Peer feedback and revision',
] as const
export const blank = {
  version: 1,
  selected: studies[0].id,
  states: {} as Record<string, number>,
  notes: {} as Record<string, string[]>,
  report: fields.map(() => ''),
  tab: 0,
}
export type Desk = typeof blank
export const prompts = ['Evidence and source', 'Decision and reason', 'Uncertainty and follow-up check']
export function unpack(s: string): Desk | undefined {
  if (s.length > draftLimit) return
  try {
    const d = JSON.parse(s)
    if (
      !d ||
      Object.keys(d).sort().join() !== Object.keys(blank).sort().join() ||
      d.version !== 1 ||
      !studies.some((x) => x.id === d.selected) ||
      ![0, 1, 2, 3].includes(d.tab)
    )
      return
    const valid = (a: unknown, n: number, max: number) =>
      Array.isArray(a) && a.length === n && a.every((t) => typeof t === 'string' && t.length <= max)
    if (!valid(d.report, fields.length, 640)) return
    for (const [obj, isNotes] of [
      [d.notes, true],
      [d.states, false],
    ] as const) {
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return
      for (const [id, v] of Object.entries(obj)) {
        if (!studies.some((x) => x.id === id)) return
        if (
          isNotes
            ? !valid(v, 3, 420)
            : !(typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 7)
        )
          return
      }
    }
    return d
  } catch {
    return
  }
}
export const sandbox = { starter: JSON.stringify(blank), valid: (s: string) => !!unpack(s) }
export function checks(r: string[]) {
  const date = (s: string) =>
    /^\d{4}-\d\d-\d\d$/.test(s) &&
    Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  const now = r[2],
    then = r[1],
    modern = now >= '2027-01-01'
  const limit = Number(now.slice(0, 4)) - (modern ? 1 : 2) + now.slice(4)
  const url = (s: string) => {
    try {
      const u = new URL(s)
      return u.protocol === 'https:' && !u.username && !u.password
    } catch {
      return false
    }
  }
  return [
    [
      date(now) && date(then) && then <= now && then > limit,
      'Incident date inside the applicable submission window',
    ],
    [(!modern && !r[3] && date(now)) || /^CVE-\d{4}-\d{4,}$/i.test(r[3]), 'CVE format for that window'],
    [url(r[4]) && url(r[5]) && r[4] !== r[5], 'Two distinct HTTPS citations'],
    [Number(r[11]) >= 7 && Number(r[11]) <= 10, 'Rehearsal between 7 and 10 minutes'],
    [[0, 6, 7, 8, 9, 10, 12].every((i) => r[i].trim().length > 0), 'All briefing notes filled'],
  ] as const
}
export function exportText(d: Desk) {
  const quote = (s: string) =>
    s
      .split(/\r\n?|\n/)
      .map((line) => '    ' + line)
      .join('\n')
  return [
    '# Cyber Defense Lab · Private practice report',
    ...fields.map((f, i) => '## ' + f + '\n\n' + quote(d.report[i])),
    '## Evidence notebook',
    ...studies
      .filter((s) => d.notes[s.id] || d.states[s.id] !== undefined)
      .map((s) => {
        const b = instrument(s.id),
          n = d.states[s.id] ?? 0
        return [
          '### ' + s.title,
          s.id + ' · v1',
          b.name,
          ...b.labels.map((l, i) => l + ' · ' + (n & (1 << i) ? 'yes' : 'no')),
          ...observe(b, n),
          ...prompts.map((p, i) => '\n' + p + '\n\n' + quote(d.notes[s.id]?.[i] ?? '')),
        ].join('\n\n')
      }),
  ].join('\n\n')
}
