import type { Desk } from './draft'
import { studies } from './model'
import { investigation, local, compare } from './practice'
export function bundle(d: Desk) {
  const tree: Record<string, string> = {}
  for (const [file, value] of Object.entries(d.files)) if (value.trim()) tree['harbour/' + file] = value
  for (const s of studies) {
    const v = d.scripts[s.id]
    if (v) tree['analysis/' + s.id + '.R'] = local(s, v)
    const entry = investigation(s)
    if (v) tree['checks/' + s.id + '.R'] = compare(s, v, entry?.expected) + '\n'
    if (entry) tree['data/' + s.id + '.csv'] = entry.csv + '\n'
  }
  tree['notebook.md'] = studies
    .map((s) => (d.notes[s.id] ? '## ' + s.title + '\n' + d.notes[s.id] : ''))
    .filter(Boolean)
    .join('\n\n')
  tree['report.Rmd'] =
    '---\ntitle: "City report"\noutput: html_document\n---\n\nDescribe the source and sampling limits.\n\n```{r}\nd <- read.csv("data/cs50r-explore.csv")\nbarplot(d$visits,names.arg=d$zone,ylab="Visits")\n```\n'
  tree['CHECK.md'] = `# Local package rehearsal
Review all code before running. Replace template metadata and TODOs, confirm the license, supply your own examples and video. Keep personal details out of shared drafts. Rename the template folder, exports, files, references and tests together if necessary.

The analysis folder contains saved notebook scripts. The checks folder pairs each with its small example comparison. Run these in a new empty project folder because some examples write local data files. Download any required packages first. Result checks do not assess the entire independent task.

Open RStudio at the unzipped root. Install devtools and testthat from CRAN if needed. In a clean session run each line separately.

    devtools::load_all("harbour")
    devtools::test("harbour")
    devtools::check("harbour")
    archive <- devtools::build("harbour")
    print(archive)

Restart R. Use the actual archive name and package name below.

    target <- tempfile()
    dir.create(target)
    .libPaths(c(target, .libPaths()))
    install.packages("harbour_0.1.0.tar.gz", repos=NULL, type="source", lib=target)
    library(harbour, lib.loc=target)
    packageVersion("harbour")
    example(clean, package="harbour")

Repeat with the other functions. Record warnings, errors, notes and fixes, then ask a peer to reproduce it. Keep the video within three minutes and check the official opening details, form, submission and gradebook at https://cs50.harvard.edu/r/project/. This rehearsal does not submit work.`
  return tree
}
export function download(name: string, blob: Blob) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export async function archive(d: Desk) {
  const { zipSync, strToU8 } = await import('fflate')
  const bytes = zipSync(Object.fromEntries(Object.entries(bundle(d)).map(([k, v]) => [k, strToU8(v)])))
  download('studio.zip', new Blob([new Uint8Array(bytes)], { type: 'application/zip' }))
}
