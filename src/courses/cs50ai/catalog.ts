import search from './search'
import knowledge from './knowledge'
import uncertainty from './uncertainty'
import optimization from './optimization'
import learning from './learning'
import neural from './neural-networks'
import language from './language'
import { lab, type Study, type Experiment } from './model'
import { labIndex } from '../../curriculum/lab'
export const weeks: Study[][] = [
  search,
  knowledge,
  uncertainty,
  optimization,
  learning,
  neural,
  language,
]
export const studies = weeks.flat()
export const labs = studies.map(lab)
export const drills = labIndex<Experiment>(labs)
export const projects = studies
  .filter((s) => s.stage === 'Build')
  .map((s) => {
    const test = studies.find((t) => t.stage === 'Test' && t.project === s.project)
    if (!test) throw Error(s.id)
    return { build: s, test }
  })
