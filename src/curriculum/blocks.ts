import { type Block, type Route, showBlocks, traceRoute } from '../engine/blocks'
import type { Lesson, Task } from '../engine/types'

interface Trip {
  id: string
  title: string
  prompt: string
  start: string
  end: string
  script: string
  why: string
  role?: Task['role']
  walls?: string[]
  event?: Route['trigger']
  mode?: Route['mode']
  version?: number
  repeat?: boolean
  clue?: string
  guide?: string
  tray?: Block[]
  limit?: number
}
const move: Block[] = ['up', 'right', 'down', 'left']
function trip(t: Trip): Task {
  const a: Route = {
    kind: 'route',
    mode: t.mode ?? 'build',
    trigger: t.event ?? 'bell',
    chooseTrigger: !t.repeat,
    origin: t.start,
    goal: t.end,
    reefs: t.walls ?? [],
    limit: t.limit ?? t.script.split(' ').length,
    blocks: t.tray ?? (t.repeat ? ['twice', 'three', 'four', ...move, 'end'] : ['bell', 'tap', ...move]),
    mustRepeat: !!t.repeat,
    sample: t.script,
  }
  const path = traceRoute(a, t.script).cells
  const first = path[1]
    ? `The first move goes from ${t.start} to ${path[1]}.`
    : 'No movement happens unless the event matches.'
  const sample = showBlocks(t.script)
  return {
    id: t.id,
    version: t.version ?? 1,
    role: t.role ?? 'review',
    title: t.title,
    prompt: t.prompt,
    activity: a,
    action: a.mode === 'trace' ? 'Check route' : a.mode === 'predict' ? 'Check position' : 'Run program',
    hints: [
      t.clue ??
        (t.repeat
          ? 'Find the smallest group of moves that repeats. A move after End repeat runs just once.'
          : 'Match the event first. Row numbers get smaller as you go up.'),
      t.guide ?? `${first} Check each move against the crates.`,
      a.mode === 'trace'
        ? `Start at ${a.origin}. Choose ${path.slice(1).join(' → ')}.`
        : a.mode === 'predict'
          ? path.length === 1
            ? `The event doesn’t match. The robot stays at ${t.start}.`
            : `Trace the visited squares in order. ${path.join(' → ')}. The last one is ${t.end}.`
          : `One program is ${sample}. Its path is ${path.join(' → ')}.`,
    ],
    insight: a.mode !== 'build' ? 'You traced the program' : `Parcel reached at ${t.end}`,
    explanation: t.why,
  }
}

export const events: Lesson = {
  id: 'events',
  version: 1,
  minutes: 6,
  afterFeedback: {
    id: 'north',
    reason: 'Try another delivery. This time either side of the crate is clear.',
  },
  steps: [
    trip({
      id: 'bell',
      role: 'explore',
      title: 'Wake the courier',
      prompt:
        'A bell rings. Choose what wakes the robot, then add moves to reach the parcel at B2. Tap a block in your program to remove it.',
      start: 'A3',
      end: 'B2',
      script: 'bell right up',
      tray: ['bell', 'tap', 'up', 'right'],
      clue: 'The first block tells the robot what to listen for. Which sound starts this delivery?',
      guide: 'Begin with When bell rings. Move one square up and one right, in either order.',
      why: 'A bell ring is an event. A matching script runs its blocks in order, one at a time. Here, going up first or right first works because both routes are clear.',
    }),
    trip({
      id: 'follow',
      role: 'guide',
      title: 'Follow the steps',
      prompt:
        'Someone taps the robot at B3. Read the blocks from left to right. Choose its final square on the map.',
      start: 'B3',
      end: 'C2',
      event: 'tap',
      script: 'tap right right up left',
      mode: 'predict',
      guide: 'After two moves to the right, the robot is at D3. What do Up and Left do from there?',
      why: 'The tap starts one script. B3 → C3 → D3 → D2 → C2. Every block starts from where the previous one finished.',
    }),
    trip({
      id: 'detour',
      role: 'challenge',
      title: 'A crate in the way',
      prompt:
        'A tap starts a new delivery. Reach C3 in four blocks or fewer, counting the event. Keep clear of the crate on B2.',
      start: 'A2',
      end: 'C3',
      event: 'tap',
      script: 'tap down right right',
      walls: ['B2'],
      clue: 'Draw a route with your eyes before adding moves. The crate rules out one first move.',
      why: 'The starting event matters, and so does the order of moves. Going right first would hit the crate. Moving down opens a clear path.',
    }),
  ],
  reviews: [
    trip({
      id: 'silent',
      clue: 'Compare the sound you hear with the trigger on the first block.',
      title: 'The wrong sound',
      prompt: 'The bell rings once. Nobody taps the robot. Which square does the robot finish on?',
      start: 'D2',
      end: 'D2',
      script: 'tap left down',
      mode: 'predict',
      guide: 'Compare the first block with the event that happened. Does the script start?',
      why: 'This script only handles a tap. A bell never starts it, so the robot stays on D2.',
    }),
    trip({
      id: 'return',
      clue: 'Which route delays the row change until you have passed the crate?',
      title: 'Reverse the delivery',
      prompt:
        'The bell rings at D4. Reach B3 without touching C3. Include the event in your four blocks.',
      start: 'D4',
      end: 'B3',
      script: 'bell left left up',
      walls: ['C3'],
      why: 'D4 → C4 → B4 → B3. Doing both left moves before going up keeps the courier south of the crate.',
    }),
    trip({
      id: 'button',
      clue: 'A tap can start several moves. Trace every block below the event.',
      title: 'One tap',
      prompt: 'Only one tap happens. Where is the robot after this script?',
      start: 'D1',
      end: 'B2',
      event: 'tap',
      script: 'tap left down left',
      mode: 'predict',
      why: 'One event can start several actions. D1 → C1 → C2 → B2 follows the whole script.',
    }),
    trip({
      id: 'north',
      clue: 'Draw the blocked square first. Where could you change rows and change back?',
      title: 'Two ways around',
      prompt: 'The bell rings at B3. Find a way around C3 to D3. Either side is open.',
      start: 'B3',
      end: 'D3',
      script: 'bell up right right down',
      walls: ['C3'],
      why: 'A detour above or below the crate works. A different order can give the same result if each intermediate square is safe.',
    }),
    trip({
      id: 'cancel',
      title: 'A round trip',
      prompt:
        'The bell rings. Start at B2 and choose each square the robot lands on, in order. B2 is already marked as the start.',
      clue: 'The bell starts the script without moving the robot. Which block changes the column first?',
      guide:
        'Right sends the robot to C2. Choose C2, then follow Down, Left and Up. You can choose the same square again.',
      start: 'B2',
      end: 'B2',
      script: 'bell right down left up',
      version: 2,
      mode: 'trace',
      why: 'The script ran four moves, yet the courier ends at B2. A final position alone cannot tell you whether the script ran.',
    }),
  ],
  takeaway: 'You can build an event-driven script and follow its actions one step at a time.',
  bridge: 'Could four moves fit into just three blocks?',
  deeper:
    'An event handler is a set of instructions registered for an event. This model runs one handler at a time. In Scratch, several scripts can respond to the same event. If two scripts both change a shared value, the order of those changes can matter.',
}

export const loops: Lesson = {
  id: 'loops',
  version: 1,
  minutes: 6,
  afterFeedback: { id: 'west', reason: 'Can one short loop take the courier all the way across a row?' },
  steps: [
    trip({
      id: 'pier',
      role: 'explore',
      title: 'A very long pier',
      repeat: true,
      prompt:
        'From A3, move right four times to E3. You have just three blocks. Put the move between Repeat and End repeat.',
      start: 'A3',
      end: 'E3',
      script: 'four right end',
      tray: ['twice', 'four', 'right', 'left', 'end'],
      guide: 'Repeat 4 opens a group. Place Right in that group, then close it.',
      why: 'A loop repeats a group of actions called its body. Here the body has one move. Repeat 4 runs that move exactly four times.',
    }),
    trip({
      id: 'after',
      clue: 'Mark the end of the repeated group before tracing the final move.',
      role: 'guide',
      title: 'Where does it stop?',
      repeat: true,
      mode: 'predict',
      prompt: 'Start at A3. Which move runs only once? Trace the blocks, then select the final square.',
      start: 'A3',
      end: 'D2',
      script: 'three right end up',
      guide: 'The repeated body ends before Up. The third Right reaches column D.',
      why: 'The robot moves right three times and up once. Moving Up inside the loop would try to move up three times, leaving this board.',
    }),
    trip({
      id: 'steps',
      clue: 'Look for a pair of moves that changes both row and column by one.',
      role: 'challenge',
      title: 'Climb the steps',
      repeat: true,
      prompt:
        'Reach D1 from A4 using a loop and at most four blocks. Avoid every crate. One loop can repeat several moves.',
      start: 'A4',
      end: 'D1',
      script: 'three right up end',
      walls: ['A3', 'C4', 'D3', 'B2'],
      guide: 'Right then Up reaches B3. The same pair could take you from B3 to C2.',
      why: 'The two-move body Right then Up runs three times, ending at B3, C2 and D1. The code has four blocks, but the robot moves six times.',
    }),
  ],
  reviews: [
    trip({
      id: 'steps-back',
      clue: 'Mark the square after both moves before repeating the pair.',
      title: 'Walk downstairs',
      repeat: true,
      mode: 'predict',
      prompt: 'The robot begins on E1. Which square ends this two-move pattern?',
      start: 'E1',
      end: 'C3',
      script: 'twice down left end',
      why: 'Both actions are in the body. Two rounds of Down and Left move E1 → D2 → C3.',
    }),
    trip({
      id: 'launch',
      clue: 'Which movement happens only once before the horizontal journey?',
      title: 'A single launch',
      repeat: true,
      prompt:
        'At E4, move up once before a loop of left moves. Get to B3 in four blocks. A crate blocks D4.',
      start: 'E4',
      end: 'B3',
      script: 'up three left end',
      walls: ['D4'],
      why: 'Up runs once and changes the starting row. Three Left moves then stay on row 3.',
    }),
    trip({
      id: 'shuttle',
      title: 'Back and forth',
      repeat: true,
      version: 2,
      mode: 'trace',
      prompt:
        'Start at C2. Choose a square after every move, even if you visit it again. The start is already marked.',
      clue: 'Find the two moves inside the repeat. Does Down belong to that group?',
      guide:
        'Choose D2, then C2 for the first round. Do that pair twice more before you follow the block after End repeat.',
      start: 'C2',
      end: 'C3',
      script: 'three right left end down',
      why: 'Each Right followed by Left returns to C2. Only the Down block outside the loop changes the final position.',
    }),
    trip({
      id: 'west',
      clue: 'Count the gaps between columns E and A. Which way does the column letter change?',
      title: 'Back to the west',
      repeat: true,
      prompt:
        'Move from E2 to A2 with a single loop of three blocks. Pick a direction and the right count.',
      start: 'E2',
      end: 'A2',
      script: 'four left end',
      why: 'There are five columns but only four gaps between them. Counting squares instead of moves would overshoot.',
    }),
    trip({
      id: 'tail',
      title: 'Past the last step',
      repeat: true,
      version: 2,
      mode: 'trace',
      prompt:
        'The robot starts at A4. Choose every landing, including any move after the loop. The start is already marked.',
      clue: 'Look for End repeat. Which Right is inside the loop and which one is outside?',
      guide:
        'For the first round choose B4, then B3. Follow the pair again from B3. Is there a block left to run?',
      start: 'A4',
      end: 'D2',
      script: 'twice right up end right',
      why: 'The loop reaches C2 after two rounds. One more Right moves to D2.',
    }),
  ],
  takeaway: 'You can spot a repeating pattern, choose a loop body and trace the actions outside it.',
  bridge: 'How could a robot decide when to stop if the tide keeps changing?',
  deeper:
    'Writing a loop can make a program shorter without reducing the number of actions it performs. Four repeated moves still take four steps. A counted loop knows how many rounds to run. A conditional loop tests a rule before continuing.',
}
