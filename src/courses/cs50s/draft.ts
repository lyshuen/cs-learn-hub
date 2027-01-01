import { draftLimit } from '../../engine/plugin'
import { ops, type Project } from './blocks'
import { starter } from './starters'
export function unpack(v: string): Project | undefined {
  if (v.length > draftLimit) return
  try {
    const p: Project = JSON.parse(v)
    const str = (x: unknown) => typeof x === 'string'
    const range = (x: number) => Number.isInteger(x) && x >= 1 && x <= 3
    if (
      (p.lesson !== undefined && (!Number.isInteger(p.lesson) || p.lesson < 1 || p.lesson > 80)) ||
      Object.keys(p)
        .filter((k) => k !== 'lesson')
        .sort()
        .join() !== 'actors,notes,scene,title' ||
      !str(p.title) ||
      !str(p.notes) ||
      !range(p.scene) ||
      !Array.isArray(p.actors) ||
      p.actors.length < 2 ||
      p.actors.length > 20 ||
      p.actors[0].name !== 'Stage'
    )
      return
    for (const a of p.actors) {
      if (
        Object.keys(a).sort().join() !== 'blocks,direction,name,shape,size,visible,x,y' ||
        !str(a.name) ||
        !range(a.shape) ||
        typeof a.visible !== 'boolean' ||
        ![a.x, a.y, a.direction, a.size].every((n) => Number.isFinite(n) && Math.abs(n) <= 10000) ||
        !Array.isArray(a.blocks) ||
        a.blocks.length > 200 ||
        !a.blocks.every(
          (b) =>
            Array.isArray(b) && b.length === 2 && ops.includes(b[0]) && str(b[1]) && b[1].length <= 240,
        )
      )
        return
    }
    return p
  } catch {
    return
  }
}
export const workshop = { starter: JSON.stringify(starter(1)), valid: (v: string) => !!unpack(v) }
