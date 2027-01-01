import { draftLimit } from '../../engine/plugin'
import { studies } from './model'
export type Game = {
  name: string
  speed: number
  gravity: number
  skin: number
  tiles: number[]
  notes: string
  source: string
  proof: string[]
}
export type Book = {
  lesson: number
  scripts: Record<string, string>
  games: Record<string, Game>
  checkpoint: null | { lesson: number; game: Game; script: string }
}
export function initial(i: number): Game {
  return {
    name: studies[i].practice,
    speed: 95,
    gravity: 320,
    skin: 0,
    tiles:
      studies[i].week === '3'
        ? [0, 2, 3, 9, 11, 14, 16, 18, 20, 21, 23]
        : studies[i].week === '5'
          ? [2, 10, 21, 13]
          : [16, 17, 18, 20, 21, 22, 23, 12, 6],
    notes: '',
    source: '',
    proof: [],
  }
}
export const blank: Book = { lesson: 0, scripts: {}, games: {}, checkpoint: null }
function index(i: number) {
  return Number.isInteger(i) && i >= 0 && i < studies.length
}
function keys(v: object, names: string) {
  return !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).sort().join() === names
}
function game(g: Game) {
  return (
    keys(g, 'gravity,name,notes,proof,skin,source,speed,tiles') &&
    typeof g.name === 'string' &&
    g.name.length <= 75 &&
    typeof g.notes === 'string' &&
    typeof g.source === 'string' &&
    [0, 1, 2].includes(g.skin) &&
    Number.isInteger(g.speed) &&
    g.speed >= 30 &&
    g.speed <= 240 &&
    Number.isInteger(g.gravity) &&
    g.gravity >= 100 &&
    g.gravity <= 720 &&
    Array.isArray(g.tiles) &&
    g.tiles.length <= 24 &&
    g.tiles.every((x) => Number.isInteger(x) && x >= 0 && x < 24) &&
    Array.isArray(g.proof) &&
    g.proof.every((x) => typeof x === 'string' && /^([PF][0-7]?)\.\d$/.test(x))
  )
}
export function unpack(v: string): Book | undefined {
  if (v.length > draftLimit) return
  try {
    const d: Book = JSON.parse(v)
    if (!keys(d, 'checkpoint,games,lesson,scripts') || !index(d.lesson)) return
    if (
      !d.scripts ||
      typeof d.scripts !== 'object' ||
      Array.isArray(d.scripts) ||
      !Object.entries(d.scripts).every(
        ([id, s]) => studies.some((t) => t.id === id) && typeof s === 'string' && s.length <= 6000,
      )
    )
      return
    if (
      !d.games ||
      typeof d.games !== 'object' ||
      Array.isArray(d.games) ||
      !Object.entries(d.games).every(([k, g]) => studies.some((t) => t.area === k) && game(g))
    )
      return
    const c = d.checkpoint
    if (
      c !== null &&
      (!keys(c, 'game,lesson,script') ||
        !index(c.lesson) ||
        !game(c.game) ||
        typeof c.script !== 'string' ||
        c.script.length > 6000)
    )
      return
    return d
  } catch {
    return
  }
}
export const workshop = { starter: JSON.stringify(blank), valid: (v: string) => !!unpack(v) }
