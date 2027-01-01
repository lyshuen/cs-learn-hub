import { categories, type Project, scenes } from './blocks'

// Structural checks guide a rehearsal. A detached script still needs a live demonstration.
export function inventory(p: Project, project: number): [string, boolean][] {
  const all = p.actors.flatMap((a) => a.blocks)
  const has = (...keys: string[]) => all.some(([op]) => keys.includes(op))
  const value = (word: string) => all.some(([, v]) => v.includes(word))
  const sprites: [string, boolean] = ['Three sprites', p.actors.length >= 4]
  const variable: [string, boolean] = ['Variable update', has('set', 'change')]
  const custom = (min: number) =>
    p.actors.some((a) =>
      a.blocks.some(
        ([op, name]) =>
          op === 'define' &&
          a.blocks.filter(([k, v]) => k === 'call' && v.split(',')[0].trim() === name.trim()).length >=
            min,
      ),
    )
  switch (project) {
    case 1:
      return [sprites, ['Nonblank backdrop', p.scene > 0]]
    case 2:
      return [
        ['Motion', has(...categories.Motion.split(' '))],
        ['Looks', has(...categories.Looks.split(' ').filter((k) => !k.toLowerCase().includes('sound')))],
        ['Sound', has('sound', 'startSound')],
      ]
    case 3:
      return [
        ['Arrow key event', all.some(([k, v]) => k === 'key' && v.endsWith(' arrow'))],
        [
          'Two events',
          all.filter(([k]) => categories.Events.split(' ').includes(k) && k !== 'broadcast').length >= 2,
        ],
        ['Movement', has(...categories.Motion.split(' '))],
      ]
    case 4:
      return [
        ['Ask and wait', has('ask')],
        ['Answer reporter', all.some(([, v]) => /\banswer\b/.test(v))],
        ['Join', value('join(')],
      ]
    case 5: {
      const branches: boolean[] = []
      for (const a of p.actors) {
        const stack: string[] = []
        for (const [op] of a.blocks) {
          if (['if', 'repeat', 'forever', 'until'].includes(op)) stack.push(op)
          if (op === 'else' && stack.at(-1) === 'if') stack[stack.length - 1] = 'branch'
          if (op === 'end') {
            const closed = stack.pop()
            if (closed === 'if' || closed === 'branch') branches.push(closed === 'branch')
          }
        }
      }
      return [
        ['Standalone if', branches.includes(false)],
        ['If with else', branches.includes(true)],
      ]
    }
    case 6:
      return [
        ['Forever', has('forever')],
        ['Counted repeat', has('repeat')],
      ]
    case 7:
      return [
        variable,
        [
          'Score update',
          all.some(
            ([k, v]) => ['change', 'set'].includes(k) && (!v.includes(',') || v.startsWith('score,')),
          ),
        ],
      ]
    case 8:
      return [
        ['Custom definition', has('define')],
        ['Two calls on the defining sprite', custom(2)],
      ]
    default:
      return [
        sprites,
        ['Three backdrops included', scenes.length >= 3],
        [
          'Message and matching receiver',
          all.some(([op, v]) => op === 'broadcast' && all.some(([o, x]) => o === 'receive' && v === x)),
        ],
        ['Clone', has('clone')],
        ['Custom call and definition', custom(1)],
        variable,
        ['Loop', has('repeat', 'until', 'forever')],
        ['Condition', has('if')],
        ['Event', has('flag', 'click', 'key', 'backdrop', 'above')],
      ]
  }
}
