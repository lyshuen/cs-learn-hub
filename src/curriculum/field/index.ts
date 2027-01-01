import { labIndex } from '../lab'
import { signals } from './signals'
import { building } from './building'
import { arrays } from './arrays'
import { algorithms } from './algorithms'
import { memory } from './memory'
import { copies } from './buffer'
import { structures } from './structures'
import { python } from './python'
import { database } from './database'
import { intelligence } from './intelligence'
import { network } from './network'
import { flask } from './flask'
import { projects } from './projects'

const modules = {
  signals,
  building,
  arrays,
  algorithms,
  buffer: [copies],
  memory,
  structures,
  python,
  database,
  intelligence,
  network,
  flask,
  projects,
}
export const fields = Object.values(modules).flat()
export const sources = new Map(
  Object.entries(modules).flatMap(([name, units]) => units.map((u) => [u.id, `field/${name}`] as const)),
)
export const stations = labIndex(fields)
export function station(id: string) {
  const value = stations.get(id)
  if (!value) throw Error(`Unknown CS50x activity ${id}`)
  return value
}
