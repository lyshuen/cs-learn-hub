import accounts from './accounts'
import data from './data'
import systems from './systems'
import software from './software'
import privacy from './privacy'
import project from './project'
export const weeks = [accounts, data, systems, software, privacy, project]
export const studies = weeks.flat()
export type Study = (typeof studies)[number]
