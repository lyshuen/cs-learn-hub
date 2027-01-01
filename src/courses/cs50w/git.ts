type Snapshot = Record<string, string>
interface Revision {
  title: string
  files: Snapshot
  parents: number[]
}
const initial = { 'index.html': 'Old sign', 'hours.txt': '8 am', 'price.txt': '$6' }
const keys = (a: Snapshot) => Object.keys(a).sort()
const dirty = (a: Snapshot, b: Snapshot) =>
  [...new Set([...keys(a), ...keys(b)])].filter((f) => a[f] !== b[f])
const clean = (s: Snapshot) => keys(s).map((k) => [k, s[k]])
const list = (a: string[]) => a.join(', ') || 'None'

export function gitState(branch: boolean, source: string) {
  const log: Revision[] = [{ title: 'Opened shop', files: initial, parents: [] }]
  const refs = new Map([['main', 0]])
  let current = 'main'
  let stage: Snapshot = { ...initial },
    work: Snapshot = { ...initial }
  if (branch) {
    for (const [name, changes] of [
      ['sign', { 'index.html': 'Sunrise' }],
      ['early', { 'hours.txt': '7 am' }],
      ['sale', { 'price.txt': '$4' }],
    ] as const) {
      log.push({ title: name, files: { ...initial, ...changes }, parents: [0] })
      refs.set(name, log.length - 1)
    }
  } else work = { 'index.html': 'Sunrise', 'hours.txt': '7 am', 'price.txt': '$4' }
  const ref = (name: string) => {
    const id = refs.get(name)
    if (id === undefined) throw Error('Unknown branch.')
    return id
  }
  const head = () => log[ref(current)]
  function move(to: number) {
    refs.set(current, to)
    work = { ...log[to].files }
    stage = { ...work }
  }
  function commit(title: string, files: Snapshot, parents: number[]) {
    log.push({ title, files, parents })
    refs.set(current, log.length - 1)
    stage = { ...files }
  }
  function ahead(id: number, parent: number): boolean {
    return id === parent || log[id].parents.some((p) => ahead(p, parent))
  }
  const lines = source
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  let step = 0,
    problem = ''
  try {
    if (lines.length > 14) throw Error('Run at most 14 commands.')
    for (const line of lines) {
      step++
      const [prefix, op, ...args] = line.split(/\s+/)
      if (prefix !== 'git') throw Error('Begin each command with git.')
      if (op === 'status' && !args.length) continue
      if (op === 'add' || op === 'restore') {
        const unstage = op === 'restore' && args[0] === '--staged'
        const paths = unstage ? args.slice(1) : args
        if (!paths.length) throw Error('Choose a file or use . for all files.')
        for (const f of paths[0] === '.' ? keys(initial) : paths) {
          if (!Object.hasOwn(initial, f)) throw Error('Use a file from the shop.')
          if (unstage) stage[f] = head().files[f]
          else if (op === 'add') stage[f] = work[f]
          else work[f] = stage[f]
        }
        continue
      }
      if (op === 'commit') {
        const title = line.match(/^git\s+commit\s+-m\s+(?:"([^"]+)"|'([^']+)'|(\S+))$/)
        if (!title) throw Error('Use git commit -m "Short message".')
        if (!dirty(stage, head().files).length) throw Error('Nothing staged. Add a changed file first.')
        commit(title[1] || title[2] || title[3], stage, [ref(current)])
        continue
      }
      if (dirty(stage, work).length || dirty(stage, head().files).length)
        throw Error('This model needs a clean workspace to switch, merge or revert.')
      const next = args.at(-1) ?? ''
      const from = ref(current)
      if (op === 'switch' && args.length === 2 && args[0] === '-c') {
        if (!/^[a-z][a-z0-9-]{0,19}$/.test(next) || refs.has(next))
          throw Error('Give the new branch a short, unused name.')
        refs.set(next, from)
        current = next
      } else if (op === 'revert' && next === 'HEAD' && args.length === 1) {
        if (head().parents.length !== 1) throw Error('Revert a normal commit with one parent.')
        const prev = log[head().parents[0]].files
        commit('Revert', prev, [from])
        work = { ...prev }
      } else if ((op === 'switch' || op === 'merge') && args.length === 1 && refs.has(next)) {
        const to = ref(next)
        if (op === 'switch') {
          current = next
          move(to)
          continue
        }
        if (ahead(from, to)) continue
        if (ahead(to, from)) {
          move(to)
          continue
        }
        const base = log.findLastIndex((_, i) => ahead(from, i) && ahead(to, i))
        const merged = { ...work }
        for (const f of dirty(log[base].files, log[to].files)) {
          if (merged[f] !== log[base].files[f] && merged[f] !== log[to].files[f])
            throw Error('This merge needs a manual conflict resolution outside this model.')
          merged[f] = log[to].files[f]
        }
        commit(`Merge ${next}`, merged, [from, to])
        work = { ...merged }
      } else throw Error('Check the command and the branch name against the list.')
    }
  } catch (e) {
    problem = `Line ${step} · ${(e as Error).message}`
  }
  const rows = keys(work).map((key) => [key, work[key], stage[key], head().files[key]])
  const entries = [...refs]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, id]) => [name, ...keys(log[id].files).map((f) => log[id].files[f])])
  const state = JSON.stringify([current, entries, clean(work), clean(stage), log.length])
  return {
    problem,
    state,
    title: `On ${current} · ${head().title}`,
    columns: ['File', 'Working', 'Staged copy', 'HEAD'],
    rows,
    extra: [
      `Staged changes · ${list(dirty(stage, head().files))}`,
      `Unstaged edits · ${list(dirty(stage, work))}`,
      ...entries.map(([name, ...data]) => `${name} → ${data.join(' / ')}`),
      `History · ${log.map((l, i) => `${i} ${l.title}`).join(' → ')}`,
    ],
  }
}
