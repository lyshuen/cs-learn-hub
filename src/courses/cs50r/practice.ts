import { script, type Study } from './model'
export const cases: Record<string, [string, string, string]> = {
  manifest: [
    'seat,min\nA1,14\nA2,9\nB1,11\nB2,12',
    'Return count, total minutes, minimum and maximum in a numeric vector. Sketch the 2 by 2 grid in your notes.',
    'c(4,46,9,14)',
  ],
  recount: [
    'seat,status,a,b\n01,1,4,6\n02,2,2,3\n03,9,NA,6',
    'Scores a and b are out of 4 and 6. Save the augmented table with unknown status 9 marked missing, reload and return the missing counts for status, a and b.',
    'c(1,1,0)',
  ],
  station: [
    'id,temp,rain\nNorth,13,4\nBay,15,1\nHill,9,0\nPier,11,3',
    'Return station names in input order for temperatures at least 10 and rain below 4. Explain which you prefer.',
    'c("Bay","Pier")',
  ],
  forecast: [
    'id,band,rate\nBay,peak,.45\nBay,off,.22\nBay,peak,.55\nHill,off,.4',
    'Return rounded percentages in order Bay peak, Bay off, Hill peak, Hill off. Use NA for missing bands.',
    'c(50,22,NA,40)',
  ],
  assistant: [
    'year,n,a,b\n2023,100,2,4\n2025,121,5,3',
    'Assume ten percent annual compound growth. Return the 2026 forecast rounded to a whole person, then the two row means of a and b.',
    'c(133,3,4)',
  ],
  replicate: [
    'year,site\n2025,Bay\n2023,Hill\n2024,Bay',
    'Return the year missing Bay, then the size of a seeded batch of seven valid A or B labels. Assert membership before returning.',
    'c(2023,7)',
  ],
  market: [
    'branch,dept,returns\nEast, Books,3\nWest,BOOKS,2\nEast,Toys,4\nWest,toys,0',
    'Normalize department names, save a clean snapshot and return department totals in decreasing order then East and West maximum returns.',
    'c(5,4,4,2)',
  ],
  audit: [
    'title,year,seller\nLake,2020,A+B\nRiver,2020,B\nSky,2021,A',
    'Return earliest release year, number of earliest titles, titles sold by B and total seller-title pairs. Split on a literal plus.',
    'c(2020,2,2,4)',
  ],
  city: [
    'note\nPark park!\nBay park\nBay\nHill',
    'Count lower-case tokens after removing punctuation. Plot counts and return the three words in descending frequency, alphabetical for ties.',
    'c("park","bay","hill")',
  ],
  explore: [
    'zone,visits\nNorth,18\nSouth,25\nWest,7',
    'Create and print a labelled bar chart. Return the maximum and total visits. Record one limitation and export the plot.',
    'c(25,50)',
  ],
  calculator: [
    'text\n""\nA\ncafé\nA-B',
    'Write four separate character-count expectations, including the blank string. Return the four lengths. Repeat with a currency formatter.',
    'c(0,1,4,3)',
  ],
  independent: [
    'items\n4\n5\n6',
    'A supplied candidate uses items > 5 for a discount starting at five. Use frozen tests on both implementations. Return the corrected logical vector.',
    'c(FALSE,TRUE,TRUE)',
  ],
}
export function investigation(s: Study) {
  const entry = cases[s.id.slice(6)]
  if (!entry) return
  const [csv, task, expected] = entry
  const columns = s.number === '16' ? ', colClasses=c("character","numeric","numeric","numeric")' : ''
  const code =
    (s.pkg ? 'library(' + s.pkg + ')\n' : '') +
    'd <- read.csv(text = ' +
    JSON.stringify(csv) +
    ', blank.lines.skip=FALSE' +
    columns +
    ')\n# Write your analysis below. Return the requested vector last.\n'
  return { csv, task, expected, code }
}
export function compare(s: Study, code: string, expected = script(s)) {
  return `.actual <- local({
${code}
})
.reference <- local({
${expected}
})
if (inherits(.reference, "ggplot")) {
  stopifnot(inherits(.actual, "ggplot"))
  print(.actual)
  marks <- function(p) lapply(ggplot2::ggplot_build(p)$data, as.data.frame)
  same <- isTRUE(all.equal(marks(.actual), marks(.reference))) &&
    identical(ggplot2::get_labs(.actual), ggplot2::get_labs(.reference)) &&
    identical(class(.actual$coordinates), class(.reference$coordinates)) &&
    identical(lapply(.actual$layers, function(l) class(l$geom)), lapply(.reference$layers, function(l) class(l$geom)))
} else {
  print(.actual)
  same <- isTRUE(all.equal(.actual, .reference, tolerance=1e-8))
}
if (same) cat("Matches this example. Review your reasoning and edge cases.") else cat("Different result. Inspect values, names, dimensions and types.")`
}
export function handoff(s: Study) {
  const n = Number(s.number)
  if (n >= 77)
    return 'Open the portfolio, edit the package files and export the ZIP. Unzip it in a new folder. Follow CHECK.md in a clean RStudio session.'
  if (n === 64)
    return 'Save an .Rmd beside your data. Open a fresh RStudio session and Knit to HTML with rmarkdown and Pandoc installed.'
  if (n === 61 || n === 66)
    return 'Assign your chart to p and use ggsave("visualization.png", plot=p, width=7, height=4, units="in"). Reopen the file and check labels.'
  if ([1, 5, 22].includes(n))
    return 'In RStudio, source the downloaded file and try readline in the Console. Restart R before replaying the script. The browser uses a supplied response.'
  if (n === 38)
    return 'Replay with the same seed. Use Sys.sleep(1) only in a local loop to pace the labels.'
  if (n === 41)
    return 'In RStudio install a missing package with install.packages once. Restart, then call an exported function with ::.'
  if (n === 48)
    return 'Save the snapshot locally, restart R and read it back from the project directory.'
  if (n === 74 || n === 76)
    return 'Run your unchanged tests locally. Inspect uncovered branches or compare the independent implementation and record its source.'
  return 'Open the downloaded script in a fresh RStudio project. Install any listed packages first and source the file.'
}
export function local(s: Study, code: string) {
  const interactive = ['1', '5', '22'].includes(s.number)
    ? 'if(interactive()) {\n' +
      code.replace(/^(port|reply) <- .*/, '$1 <- readline("Your response: ")') +
      '\n}'
    : ''
  return (
    '# ' +
    s.title +
    '\n# ' +
    s.apply +
    '\n# ' +
    handoff(s) +
    '\n' +
    (s.pkg ? '# install.packages("' + s.pkg + '")\n' : '') +
    code +
    '\n' +
    interactive +
    '\n'
  )
}
