import settings from './course.json' with { type: 'json' }
import { pythonUnits } from '../../curriculum/cs50p'
import type { CourseContent } from '../../curriculum/courseTypes'

const python = [
  ['Functions & variables', 'Functions, Variables'],
  ['Conditionals'],
  ['Loops'],
  ['Exceptions'],
  ['Libraries'],
  ['Unit tests', 'Unit Tests'],
  ['File I/O'],
  ['Regular expressions', 'Regular Expressions'],
  ['Object-oriented programming', 'Object-Oriented Programming'],
  ['Scope, tools & iteration', 'Et Cetera'],
  ['Final project', 'Final Project'],
].map(([title, official = title], week) => ({
  id: week === 10 ? 'p-project' : `p${week}`,
  title,
  official,
  url: settings.source + (week === 10 ? 'project/' : `weeks/${week}/`),
  label: week === 10 ? 'Independent project' : `Week ${week}`,
}))

export default {
  areas: python,
  units: pythonUnits.map((unit) => ({ ...unit, keywords: `Python ${unit.keywords}` })),
} satisfies CourseContent
