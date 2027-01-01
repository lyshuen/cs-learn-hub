// Miniature desk badges for the shared 16 × 16 renderer.
const marks: Record<string, string> = {
  // mug, phone
  menu: '  w w/   w  w/ dddddd / dppppddd/ dwwwyddd/ dwwwyd d/ dwwwyddd/  dddd /dddddddd',
  mobile: ' ddddddd / dbbbbmd / dwwwwwd / dwgggwd / dwgggwd / dwwwwwd / dwrrrwd / dbbwbbd / ddddddd ',
  // folder and branch
  stage: ' dddd    / dyyddddd/dyyyyyyyd/dwwwwwyyd/ddddddddd/dyyyyyyyd/dyyyyyyyd/drrrrrrrd/ddddddddd',
  branches: ' ddd ddd / dgd drd / ddd ddd /  d   d  /  dddd   /  d      / ddd     / dmd     / ddd     ',
  // ticket and clock
  fare: '         /ddddddddd/dyyyyywrd/dypppywrd/ dyyyywd /dypppywrd/dyyyyywrd/ddddddddd',
  sailings: '  ddddd  / dmwwwmd /dmwwdwwmd/dwwwdwwwd/dwwwdddwd/dwwwwwwwd/dmwwwwwmd/ dmwwwmd /  ddddd  ',
  // route and card
  routes: '     d   /     dd  /dddddrdd /drrrrrrdd/dddddrdd /  md dd  /  md d   /  md     /  dd     ',
  templates: 'ddddddddd/dpppppppd/ddddddddd/dwwwwwwwd/dwdddddwd/dwwwwwwwd/dwdddwwwd/dwwwwwwwd/ddddddddd',
  // database and plus
  models: ' ddddddd /dmwwwwwmd/dmmmmmmmd/ddddddddd/dbmmmmmbd/ddddddddd/dbmmmmmbd/dbbbbbbbd/ ddddddd ',
  migrate: '   ddd   /   dgd   /   dgd   /ddddgdddd/dgggggggd/ddddgdddd/   dgd   /   dgd   /   ddd   ',
  // market and cursor
  prices: '   ddd   /  d   d  / d     d /ddddddddd/dyyyyyyyd/ dypypyd / dypypyd / drrrrrd /  ddddd  ',
  clicks: ' d       / ddd     / dwwd    / dwwwd   / dwwwwd  / dwwwwwd / dwddddd / dd dwd  /     dd  ',
  // grid and boat
  layout: 'dddd dddd/dggd dmmd/dggd dmmd/dddd dddd/         /dddd dddd/drrd dyyd/drrd dyyd/dddd dddd',
  state: '    d    /   dd    /  dwd d  / dwwd dd /dwwwd dyd/    d    /ddddddddd/ drrrrrd /mmbmmmmmb',
  // test, release
  tests: '         /       dd/      dgd/     dgd /dd  dgd  /dgddgd   / dggd    /  dd     ',
  pipeline: '   ddd   /  drrrd  /  dwwwd  /  dwbwd  /  dwwwd  / ddwwwdd /drdddddrd/dd dyd dd/    r    ',
  // server, lock
  scale: 'ddddddddd/dbbbbwgwd/ddddddddd/         /ddddddddd/dbbbbwgwd/ddddddddd/    d    / ddddddd ',
  access: '  ddddd  / dmwwwmd / dd   dd / dd   dd /ddddddddd/dyyydyyyd/dyyydyyyd/dyyyyyyyd/ddddddddd',
  // envelope and lighthouse
  request: '         /ddddddddd/drwwwwwrd/dwrwwwrwd/dwwrrrwwd/dwrwwwrwd/dwwwwwwwd/ddddddddd',
  launch: '    d    /  ddpdd  / ddddddd /  dyyyd  /  ddddd  /  drrrd  / dwwwwwd / drrrrrd /ddddddddd',
}
export const stamps = Object.fromEntries(
  Object.entries(marks).map(([id, s]) => [id, [' ', ' ', ...s.split('/').map((line) => `  ${line}`)]]),
)
