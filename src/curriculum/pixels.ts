import { lightPattern, scans } from '../engine/representations'
import type { Lesson, PixelActivity, Task } from '../engine/types'

function picture(
  id: string,
  title: string,
  prompt: string,
  rows: string[],
  light: '0' | '1',
  row: number | null,
  {
    role = 'review',
    scan,
    version = 1,
  }: { role?: Task['role']; scan?: PixelActivity['scan']; version?: number } = {},
): Task {
  const clues: Record<string, string> = {
    negative: 'Compare the symbol for a lit pixel on the replacement screen with the old convention.',
    patch: 'Read all five columns on the damaged row, including any dark cells at its edges.',
    arrow: 'Locate the third row and check the bit assigned to a lit square before reading across.',
    kite: 'Use the width of the flag to decide when to move down to a fresh row.',
    stairs: 'Check what a zero means on this panel before lighting the first step.',
  }
  const paint = row === null
  const dark = light === '1' ? '0' : '1'
  const activity: PixelActivity = {
    kind: 'pixel',
    mode: paint ? 'paint' : 'row',
    rows,
    row: row ?? 0,
    light,
    scan,
  }
  const passes = scans(activity)
  const sample = passes[0].bits
  const turn = scan === 'turn'
  const direction = scan === 'reverse' ? 'right to left' : 'left to right'
  const sequence = passes.map((p) => p.bits).join('')
  const reading = passes
    .map((p) => `Row ${p.row + 1} from the ${p.reverse ? 'right' : 'left'} gives ${p.bits}.`)
    .join(' ')
  const shown = (r: string) =>
    [...lightPattern([r], light)].map((b) => (b === '1' ? 'on' : 'off')).join(', ')
  const solution = rows
    .map((r, i) => {
      const cols = [...r].flatMap((b, j) => (b === light ? [j + 1] : []))
      return `Row ${i + 1} lights ${cols.length ? `column${cols.length === 1 ? ' ' : 's '}${cols.join(' and ')}` : 'no columns'}.`
    })
    .join(' ')
  return {
    id,
    version,
    role,
    title,
    prompt,
    action: paint ? 'Check picture' : turn ? 'Send rows' : 'Send row',
    activity,
    hints: [
      clues[id] ??
        (turn
          ? 'Follow the arrows. Begin the second pass on the same side where the first one ends.'
          : `Read ${direction}. Every square needs one bit, including the dark ones.`),
      `The first two squares going ${direction} are ${shown(sample.slice(0, 2))}. That means ${sample.slice(0, 2)}.`,
      paint
        ? solution
        : turn
          ? `${reading} Join them as ${sequence}.`
          : `Reading ${direction} gives ${shown(sample)}. Write ${sample}.`,
    ],
    insight: paint
      ? light === '1'
        ? 'A picture made of bits'
        : 'Same bits, opposite lights'
      : turn
        ? 'You followed the turn'
        : 'You sent a piece of a picture',
    explanation:
      role === 'explore'
        ? 'Each square of an image is a pixel. Here a single bit chooses between two colours. The three rows take 9 bits, and the width tells the receiver when to start a new row.'
        : paint
          ? `Here ${light} turns a pixel on and ${dark} leaves it off. Switch that rule and you get the negative of the image, even though the bits stay the same.`
          : turn
            ? `${reading} After ${sample.length} bits the printer steps down and turns. Sending both rows from the left would mirror the second one.`
            : scan === 'reverse'
              ? `${reading} The first bit controls the last column. Here ${light} turns the light on.`
              : `${reading} Its ${sample.length} bits keep all the dots lined up with the rows above and below.`,
  }
}
export const pixels: Lesson = {
  id: 'pixels',
  version: 1,
  minutes: 6,
  afterFeedback: {
    id: 'frame',
    reason: 'The scanner starts on the other side. Which square does the first bit control?',
  },
  steps: [
    picture(
      'sign',
      'Draw with light',
      'Rebuild the rescue sign. Tap squares to light them. Match each row to the bits beside it.',
      ['010', '111', '010'],
      '1',
      null,
      { role: 'explore' },
    ),
    picture(
      'negative',
      'The rule flips',
      'The replacement display lights up on 0. Rebuild the new pattern using this reversed rule.',
      ['1001', '0110', '0110', '1001'],
      '0',
      null,
      { role: 'guide' },
    ),
    picture(
      'patch',
      'Repair a missing row',
      'A printer lost row 3 of the sailboat. Send its five bits from left to right. Can you keep the sail facing the same way?',
      ['00100', '00110', '00111', '11111', '01110'],
      '1',
      2,
      { role: 'challenge', version: 2 },
    ),
  ],
  reviews: [
    picture(
      'arrow',
      'Relay an arrow',
      'Read row 3. On this model a lit square means 0.',
      ['11011', '11101', '00000', '11101', '11011'],
      '0',
      2,
    ),
    picture(
      'kite',
      'Raise a pennant',
      'Rebuild the flag from its bits.',
      ['1110', '1111', '1110', '1000'],
      '1',
      null,
    ),
    picture(
      'frame',
      'Fill a window',
      'A window display uses 0 for light. Its scanner now starts on the right. Send row 3 from right to left.',
      ['00000', '01110', '01100', '00000'],
      '0',
      2,
      { scan: 'reverse', version: 2 },
    ),
    picture(
      'smile',
      'Follow the printer',
      'Send the middle two rows of this ribbon in one message. The printer reads row 2 from left to right, then row 3 from right to left.',
      ['1000', '1100', '0111', '0011'],
      '1',
      1,
      { scan: 'turn', version: 2 },
    ),
    picture(
      'stairs',
      'A new panel',
      'Paint the steps on a sign with the opposite convention.',
      ['0111', '0011', '0001', '0000'],
      '0',
      null,
    ),
  ],
  takeaway: 'You can paint a picture with bits and recover a missing row by reading its pixels.',
  bridge: 'Could a program change your picture when something happens?',
  deeper:
    'A 5 by 5 picture needs 25 bits at one bit per pixel, before any information about its size or format. Two bits can select four colours. In 24-bit RGB, eight bits each control red, green and blue, so a pixel has over 16 million possible colour combinations.',
}
