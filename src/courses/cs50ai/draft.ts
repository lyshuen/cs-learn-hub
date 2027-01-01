import { draftLimit } from '../../engine/plugin'
import { studies, projects } from './catalog'
export const blank = {
  lab: studies[0].id,
  seed: 7,
  project: projects[0].build.id,
  code: 'values = [5, 7]\nprint(sum(values))',
  prediction: '',
  result: '',
  reflection: '',
  notes: {} as Record<string, string>,
}
export function unpack(answer: string): typeof blank | undefined {
  if (answer.length > draftLimit) return
  try {
    const o = JSON.parse(answer)
    if (!o || typeof o !== 'object' || Object.keys(o).length !== Object.keys(blank).length) return
    if (
      !studies.some((s) => s.id === o.lab) ||
      !projects.some((p) => p.build.id === o.project) ||
      !Number.isInteger(o.seed) ||
      o.seed < 0 ||
      o.seed > 999
    )
      return
    if (
      ![o.code, o.prediction, o.result, o.reflection].every((v) => typeof v === 'string') ||
      o.code.length > 7000 ||
      [o.prediction, o.result, o.reflection].some((s) => s.length > 600)
    )
      return
    if (
      !o.notes ||
      typeof o.notes !== 'object' ||
      Array.isArray(o.notes) ||
      !Object.entries(o.notes).every(
        ([key, n]) =>
          projects.some((p) => p.build.id === key) && typeof n === 'string' && n.length <= 600,
      )
    )
      return
    return o
  } catch {
    return
  }
}
export const sandbox = { starter: JSON.stringify(blank), valid: (s: string) => !!unpack(s) }
