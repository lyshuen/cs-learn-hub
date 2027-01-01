export type Actor = {
  name: string
  x: number
  y: number
  size: number
  direction: number
  visible: boolean
  shape: number
  blocks: [string, string][]
}
export type Project = { lesson?: number; title: string; scene: number; actors: Actor[]; notes: string }
export const scenes = ['Dawn', 'Noon', 'Dusk']
export const hats = ['flag', 'click', 'key', 'receive', 'cloneStart', 'define', 'backdrop', 'above']
export const categories = {
  Events: 'flag click key receive backdrop above broadcast',
  Motion: 'move turn point go glide dx dy x y bounce pointer facePointer leftRight',
  Looks: 'say speak think show hide size grow costume next scene sound startSound',
  Control: 'wait repeat forever until if else end clone cloneStart delete stop',
  Sensing: 'ask resetTimer',
  Data: 'set change',
  'My Blocks': 'define call',
  Pen: 'penDown penUp clear',
}
export const ops = Object.values(categories).join(' ').split(' ')
export const inputs: Record<string, string> = {
  key: 'space',
  receive: 'start',
  broadcast: 'start',
  define: 'pulse',
  call: 'pulse,3,2',
  move: '10',
  turn: '15',
  point: '90',
  go: '0,0',
  glide: '100,50,1',
  dx: '10',
  dy: '10',
  x: '0',
  y: '0',
  say: 'Hello',
  speak: 'Ready,2',
  think: 'Hmm',
  size: '100',
  grow: '10',
  costume: '2',
  scene: '2',
  backdrop: '2',
  above: '2',
  wait: '1',
  repeat: '4',
  until: 'edge',
  if: 'score > 2',
  ask: 'What is your name?',
  set: 'score,0',
  change: 'score,1',
}
export function picture(shape: number, i: number) {
  const c = i ? '#fa704c' : '#ffc545'
  if (!shape)
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><path fill="${['#ffceac', '#a4e8ff', '#494485'][i]}" d="M0 0h480v360H0z"/><circle cx="${[90, 245, 400][i]}" cy="${[120, 57, 107][i]}" r="34" fill="#fff2bf"/><path fill="#486c94" d="M0 190l65-60 100 80 165-84 150 65v169H0z"/><path fill="#167984" d="M0 206h480v154H0z"/><path fill="none" stroke="#88ece7" stroke-width="4" d="M14 249h57m49 44h60m120-64h58m34 99h60M24 318h40"/></svg>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><g stroke="#25234b" stroke-width="3" stroke-linejoin="round" fill="${c}">${shape === 1 ? '<path d="M32 45q15 5 0 17" fill="none"/><path d="M32 2L56 18 32 46 8 18Z"/><path d="M32 2v44L8 18Z" fill="#da397b"/>' : shape === 2 ? '<path d="M3 42h58L49 56H14Z"/><path d="M31 41V4L8 36h23" fill="#fff"/><path d="M36 10v26h20Z"/>' : '<path d="M32 3l9 18 20 3-14 14 3 21-18-10-18 10 3-21L3 24l20-3Z"/><path d="M24 30v5m16-5v5"/>'}</g></svg>`
}
type NodeBlock = {
  opcode: string
  parent: string | null
  next: string | null
  inputs: Record<string, unknown[]>
  fields: Record<string, unknown[]>
  shadow: boolean
  topLevel: boolean
  x?: number
  y?: number
  mutation?: Record<string, unknown>
}
const commands: Record<string, string> = {
  flag: 'event_whenflagclicked',
  key: 'event_whenkeypressed',
  receive: 'event_whenbroadcastreceived',
  broadcast: 'event_broadcast',
  above: 'event_whengreaterthan VALUE',
  backdrop: 'event_whenbackdropswitchesto',
  move: 'motion_movesteps STEPS',
  turn: 'motion_turnright DEGREES',
  point: 'motion_pointindirection DIRECTION',
  go: 'motion_gotoxy X Y',
  glide: 'motion_glidesecstoxy X Y SECS',
  dx: 'motion_changexby DX',
  dy: 'motion_changeyby DY',
  x: 'motion_setx X',
  y: 'motion_sety Y',
  bounce: 'motion_ifonedgebounce',
  pointer: 'motion_goto',
  facePointer: 'motion_pointtowards',
  leftRight: 'motion_setrotationstyle',
  say: 'looks_say MESSAGE',
  speak: 'looks_sayforsecs MESSAGE SECS',
  think: 'looks_think MESSAGE',
  show: 'looks_show',
  hide: 'looks_hide',
  size: 'looks_setsizeto SIZE',
  grow: 'looks_changesizeby CHANGE',
  costume: 'looks_switchcostumeto COSTUME',
  next: 'looks_nextcostume',
  scene: 'looks_switchbackdropto BACKDROP',
  startSound: 'sound_play',
  sound: 'sound_playuntildone',
  wait: 'control_wait DURATION',
  repeat: 'control_repeat TIMES',
  forever: 'control_forever',
  until: 'control_repeat_until CONDITION',
  if: 'control_if CONDITION',
  clone: 'control_create_clone_of',
  cloneStart: 'control_start_as_clone',
  delete: 'control_delete_this_clone',
  stop: 'control_stop',
  ask: 'sensing_askandwait QUESTION',
  resetTimer: 'sensing_resettimer',
  set: 'data_setvariableto VALUE',
  change: 'data_changevariableby VALUE',
  define: 'procedures_definition',
  call: 'procedures_call',
  penDown: 'pen_penDown',
  penUp: 'pen_penUp',
  clear: 'pen_clear',
}
const reporters: Record<string, string> = {
  timer: 'sensing_timer',
  answer: 'sensing_answer',
  mouseX: 'sensing_mousex',
  mouseY: 'sensing_mousey',
  mouse: 'sensing_mousedown',
  x: 'motion_xposition',
  y: 'motion_yposition',
  direction: 'motion_direction',
  size: 'looks_size',
  round: 'operator_round',
}
export const variables = ['score', 'lives', 'speed']
function stack(actor: Actor, index: number, messages: Map<string, string>) {
  const stage = index === 0
  const blocks: Record<string, NodeBlock> = {}
  let serial = 0,
    column = 0
  function add(opcode: string, parent: string | null, shadow = false) {
    const id = 'b' + ++serial
    blocks[id] = {
      opcode,
      parent,
      next: null,
      inputs: {},
      fields: {},
      shadow,
      topLevel: !parent,
      ...(!parent ? { x: 20 + column++ * 330, y: 30 } : {}),
    }
    return id
  }
  function menu(id: string, key: string, opcode: string, field: string, value: string) {
    const child = add(opcode, id, true)
    blocks[child].fields[field] = [value, null]
    blocks[id].inputs[key] = [1, child]
  }
  function input(id: string, value: string, boolean = false, depth = 0): unknown[] {
    const v = value.trim()
    const fallback = [10, '']
    const ref = (key: string) => (boolean ? [2, key] : [3, key, fallback])
    if (depth > 12) throw Error('Simplify the nested value.')
    const parts = /^(.*?) ([+*/=<>-]) (.+)$/.exec(v)
    const fn = /^(random|join)\((.*?),(.*)\)$/.exec(v)
    if (v === 'local' && !stage) return [3, [12, v, 'private' + index], fallback]
    if (variables.includes(v)) return [3, [12, v, 'v' + v], fallback]
    if (fn || parts) {
      const kind = fn
        ? fn[1]
        : ['add', 'subtract', 'multiply', 'divide', 'equals', 'lt', 'gt'][
            '+-*/=<>'.indexOf(parts?.[2] ?? '')
          ]
      const key = add('operator_' + kind, id)
      const labels =
        kind === 'random'
          ? ['FROM', 'TO']
          : kind === 'join'
            ? ['STRING1', 'STRING2']
            : ['lt', 'gt', 'equals'].includes(kind)
              ? ['OPERAND1', 'OPERAND2']
              : ['NUM1', 'NUM2']
      const args = fn ? [fn[2], fn[3]] : [parts?.[1] ?? '', parts?.[3] ?? '']
      labels.forEach((label, i) => {
        blocks[key].inputs[label] = input(key, args[i], false, depth + 1)
      })
      return ref(key)
    }
    if (v === 'outfit' || v === 'count') {
      const key = add('argument_reporter_string_number', id)
      blocks[key].fields.VALUE = [v, null]
      return ref(key)
    }
    if (Object.hasOwn(reporters, v)) {
      const key = add(reporters[v], id)
      if (v === 'round') blocks[key].inputs.NUM = input(key, 'timer')
      return ref(key)
    }
    if (v === 'edge' || v.startsWith('touch ') || v.startsWith('key ') || v === 'distance') {
      const color = /^touch #[0-9a-f]{6}$/i.test(v)
      const keypress = v.startsWith('key ')
      const key = add(
        color
          ? 'sensing_touchingcolor'
          : keypress
            ? 'sensing_keypressed'
            : v === 'distance'
              ? 'sensing_distanceto'
              : 'sensing_touchingobject',
        id,
      )
      if (color) blocks[key].inputs.COLOR = [1, [9, v.slice(6)]]
      else if (keypress) menu(key, 'KEY_OPTION', 'sensing_keyoptions', 'KEY_OPTION', v.slice(4))
      else if (v === 'distance')
        menu(key, 'DISTANCETO', 'sensing_distancetomenu', 'DISTANCETO', '_mouse_')
      else
        menu(
          key,
          'TOUCHINGOBJECTMENU',
          'sensing_touchingobjectmenu',
          'TOUCHINGOBJECTMENU',
          v === 'edge' ? '_edge_' : v.slice(6),
        )
      return ref(key)
    }
    if (boolean) throw Error('Use a comparison or sensor for “' + v + '”.')
    return [1, [v !== '' && Number.isFinite(Number(v)) ? 4 : 10, v]]
  }
  function sequence(start: number, parent: string | null) {
    let prev: string | null = null
    for (let i = start; i < actor.blocks.length; i++) {
      const [op, value] = actor.blocks[i]
      if (op === 'end' || op === 'else') {
        if (!parent) throw Error('Unexpected ' + op + ' at block ' + (i + 1))
        return i
      }
      if (hats.includes(op)) {
        if (parent) throw Error('Close the previous loop or condition with end.')
        prev = null
      }
      const [opcode, ...labels] = (
        op === 'click'
          ? stage
            ? 'event_whenstageclicked'
            : 'event_whenthisspriteclicked'
          : commands[op]
      ).split(' ')
      const id = add(opcode, prev ?? parent)
      const b = blocks[id]
      if (prev) blocks[prev].next = id
      else if (parent) {
        const ins = blocks[parent].inputs
        ins[ins.SUBSTACK ? 'SUBSTACK2' : 'SUBSTACK'] = [2, id]
      }
      prev = id
      const args = value.split(/,(?![^()]*\))/).map((x) => x.trim())
      if (op === 'set' || op === 'change') {
        const name = args.length > 1 ? (args.shift() ?? 'score') : 'score'
        if (name === 'local' && !stage) b.fields.VARIABLE = [name, 'private' + index]
        else if (!variables.includes(name))
          throw Error('Choose score, lives, speed or local for a sprite.')
        else b.fields.VARIABLE = [name, 'v' + name]
      }
      if (['say', 'think', 'ask'].includes(op)) args[0] = value
      labels.forEach((k, j) => {
        b.inputs[k] = input(id, args[j] ?? '1', k === 'CONDITION')
      })
      if (op === 'key') b.fields.KEY_OPTION = [value, null]
      if (op === 'backdrop') b.fields.BACKDROP = [scenes[Number(value) - 1] ?? value, null]
      if (op === 'above') b.fields.WHENGREATERTHANMENU = ['TIMER', null]
      if (op === 'leftRight') b.fields.STYLE = ['left-right', null]
      if (op === 'stop') {
        b.fields.STOP_OPTION = ['all', null]
        b.mutation = { tagName: 'mutation', children: [], hasnext: 'false' }
      }
      if (op === 'receive' || op === 'broadcast') {
        const name = value || 'start'
        if (!messages.has(name)) messages.set(name, 'msg' + messages.size)
        if (op === 'receive') b.fields.BROADCAST_OPTION = [name, messages.get(name)]
        else b.inputs.BROADCAST_INPUT = [1, [11, name, messages.get(name)]]
      }
      if (op === 'clone')
        menu(id, 'CLONE_OPTION', 'control_create_clone_of_menu', 'CLONE_OPTION', '_myself_')
      if (op === 'pointer') menu(id, 'TO', 'motion_goto_menu', 'TO', '_mouse_')
      if (op === 'facePointer') menu(id, 'TOWARDS', 'motion_pointtowards_menu', 'TOWARDS', '_mouse_')
      if (op === 'startSound' || op === 'sound')
        menu(id, 'SOUND_MENU', 'sound_sounds_menu', 'SOUND_MENU', 'Chime')
      if (op === 'define' || op === 'call') {
        const def = op === 'define'
        const key = def ? add('procedures_prototype', id, true) : id
        if (def) b.inputs.custom_block = [1, key]
        const names = ['count', 'outfit']
        blocks[key].mutation = {
          tagName: 'mutation',
          children: [],
          proccode: args[0].replaceAll('%', '') + ' %s %s',
          argumentids: JSON.stringify(names),
          warp: 'false',
          ...(def ? { argumentnames: JSON.stringify(names), argumentdefaults: '["1","1"]' } : {}),
        }
        names.forEach((name, j) => {
          if (def) menu(key, name, 'argument_reporter_string_number', 'VALUE', name)
          else b.inputs[name] = input(id, args[j + 1] ?? '1')
        })
      }
      if (['repeat', 'forever', 'until', 'if'].includes(op)) {
        i = sequence(i + 1, id)
        if (op === 'if' && actor.blocks[i][0] === 'else') {
          b.opcode = 'control_if_else'
          if (!b.inputs.SUBSTACK) b.inputs.SUBSTACK = [2, null]
          i = sequence(i + 1, id)
        }
        if (actor.blocks[i][0] !== 'end') throw Error('Expected end after ' + op)
      }
    }
    if (parent) throw Error('Add end to close the stack on ' + actor.name + '.')
    return actor.blocks.length
  }
  sequence(0, null)
  return blocks
}
export function compile(project: Project) {
  const messages = new Map<string, string>()
  const targets = project.actors.map((actor, i) => {
    const stage = !i
    const centre = stage ? [240, 180] : [32, 32]
    return {
      isStage: stage,
      name: stage ? 'Stage' : actor.name,
      variables: stage
        ? Object.fromEntries(variables.map((v) => ['v' + v, [v, 0]]))
        : { ['private' + i]: ['local', 0] },
      lists: {},
      broadcasts: {} as Record<string, string>,
      comments: {},
      blocks: stack(actor, i, messages),
      currentCostume: stage ? project.scene - 1 : 0,
      costumes: (stage ? scenes : ['First', 'Second']).map((name, k) => ({
        name,
        svg: picture(stage ? 0 : actor.shape, k),
        bitmapResolution: 1,
        rotationCenterX: centre[0],
        rotationCenterY: centre[1],
        dataFormat: 'svg',
      })),
      sounds: [],
      volume: 100,
      layerOrder: i,
      ...(stage
        ? { tempo: 60, videoTransparency: 50, videoState: 'off', textToSpeechLanguage: null }
        : {
            x: actor.x,
            y: actor.y,
            size: actor.size,
            direction: actor.direction,
            visible: actor.visible,
            draggable: false,
            rotationStyle: 'all around',
          }),
    }
  })
  targets[0].broadcasts = Object.fromEntries([...messages].map(([name, id]) => [id, name]))
  return {
    targets,
    monitors: [],
    extensions: project.actors.some((a) =>
      a.blocks.some(([op]) => ['clear', 'penUp', 'penDown'].includes(op)),
    )
      ? ['pen']
      : [],
    meta: { semver: '3.0.0', vm: '16.1.0', agent: 'Creative Coding Studio' },
  }
}
