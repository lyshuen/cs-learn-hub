import { draftLimit } from '../../engine/plugin'
import { studies } from './model'
export const names = ['clean', 'score', 'report']
export const files: Record<string, string> = {
  DESCRIPTION:
    'Package: harbour\nTitle: Replace With Your Package Title\nVersion: 0.1.0\nAuthors@R: person("First","Last",email="author@example.org",role=c("aut","cre"))\nDescription: TODO\nLicense: GPL-3\nEncoding: UTF-8\nSuggests: testthat\nVideo: TODO\n',
  NAMESPACE: names.map((x) => 'export(' + x + ')').join('\n') + '\n',
  'tests/testthat.R': 'library(testthat)\nlibrary(harbour)\ntest_check("harbour")\n',
  LICENSE: '',
}
for (const name of names) {
  files['R/' + name + '.R'] = name + ' <- function(x) {\n  stop("TODO")\n}\n'
  files['man/' + name + '.Rd'] = String.raw`\name{${name}}
\alias{${name}}
\title{TODO}
\description{TODO}
\usage{${name}(x)}
\arguments{\item{x}{TODO}}
\value{TODO}
\examples{
${name}(1:3)
}
`
  files['tests/testthat/test-' + name + '.R'] =
    'test_that("' + name + ' handles normal and boundary inputs", {\n  # TODO add expectations\n})\n'
}
export type Desk = {
  selected: string
  scripts: Record<string, string>
  files: Record<string, string>
  notes: Record<string, string>
}
export const blank: Desk = { selected: studies[0].id, scripts: {}, files: { ...files }, notes: {} }
const ids = studies.map((s) => s.id)
export function unpack(answer: string): Desk | undefined {
  if (answer.length > draftLimit) return
  try {
    const d = JSON.parse(answer)
    const dict = (obj: unknown, keys: string[]) =>
      !!obj &&
      typeof obj === 'object' &&
      !Array.isArray(obj) &&
      Object.entries(obj).every(([k, v]) => keys.includes(k) && typeof v === 'string')
    if (
      d &&
      Object.keys(d).sort().join() === 'files,notes,scripts,selected' &&
      ids.includes(d.selected) &&
      dict(d.scripts, ids) &&
      dict(d.notes, ids) &&
      dict(d.files, Object.keys(files)) &&
      Object.keys(d.files).length === Object.keys(files).length
    )
      return d
  } catch {
    return
  }
}
export const workshop = { starter: JSON.stringify(blank), valid: (v: string) => !!unpack(v) }
export function inspect(f: Desk['files']) {
  const done = (v: string) => !!v.trim() && !v.includes('TODO')
  return [
    [
      /^Description: .{100,}/m.test(f.DESCRIPTION),
      'Describe the original package in at least 100 characters.',
    ],
    [
      /^Video: https?:\/\/\S+/m.test(f.DESCRIPTION),
      'Supply a real video link and rehearse within 180 seconds.',
    ],
    [
      /^License: .+/m.test(f.DESCRIPTION) && (!/file LICENSE/.test(f.DESCRIPTION) || done(f.LICENSE)),
      'Declare a license and include its file when required.',
    ],
    [
      names.every((n) => done(f['R/' + n + '.R']) && f.NAMESPACE.includes('export(' + n + ')')),
      'Implement and export all three functions.',
    ],
    [
      names.every((n) => {
        const m = f['man/' + n + '.Rd']
        return (
          done(m) &&
          ['name', 'alias', 'usage', 'arguments', 'value', 'examples', 'description'].every((t) =>
            m.includes('\\' + t + '{'),
          ) &&
          m.includes('\\alias{' + n + '}')
        )
      }),
      'Document each function with usage and examples.',
    ],
    [
      names.every((n) => {
        const t = f['tests/testthat/test-' + n + '.R']
        return done(t) && /expect_\w+\(/.test(t)
      }),
      'Write expectations in three separate test files.',
    ],
  ] as const
}
