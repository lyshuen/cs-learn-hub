// A section glyph inside a pocket-sized experiment board.
const marks: Record<string, string> = {
  '0': 'ww ww/ww ww/     /ww ww/ww ww',
  '1': ' wwww/w    /w    /w    / wwww',
  '2': 'ww ww/w   w/w   w/w   w/ww ww',
  '3': '    w/  w w/  w w/w w w/w w w',
  '4': 'wwwww/w w w/wwwww/w w w/wwwww',
  '5': '  w  /  w  /wwwww/w   w/w   w',
  '6': 'wwww /w   w/wwww /w    /w    ',
  '7': ' www /w   w/wwwww/w   w/ www ',
  ai: 'w   w/ w w /  w  / w w /w   w',
  '8': ' w w /w   w/     /w   w/ w w ',
  '9': '  w  / w w /w   w/wwwww/w   w',
  '10': '  w  /  w  /wwwww/  w  /  w  ',
  project: '  w  / www /wwwww/ w w /w   w',
}
export function badge(area: string) {
  const symbol = marks[area].split('/')
  return [
    ' ',
    '   dddddddd',
    '  dbyyyyyybd',
    ' dddddddddddd',
    ...symbol.map((row) => ` dbd${row.replaceAll(' ', 'd').replaceAll('w', 'm')}ddbd`),
    ' dddddddddddd',
    ' dgwwggggrggd',
    '  dddddddddd',
  ]
}
