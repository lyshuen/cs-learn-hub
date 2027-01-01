import type { PracticeCase } from '../engine/types'

// Each practice case models one common error independently of the graded task.
export function practice(
  cue: string,
  prompt: string,
  answer: string,
  misconception: string,
  feedback: string,
  reason: string,
  exactCase = false,
): PracticeCase {
  return { cue, prompt, answer, misconception, feedback, reason, exactCase }
}

export const openingCases: Record<string, PracticeCase> = {
  bits: practice(
    'Label each place from the right, doubling even across dark lamps.',
    'A sensor sends 1010. What decimal reading should you record?',
    '10',
    '5',
    'You may have put the ones place on the left. Start from the right edge.',
    'The lit places are 8 and 2. Reading the bits in reverse would change the measurement.',
  ),
  codes: practice(
    'A codebook assigns meaning to groups of bits. Mark the boundaries before decoding.',
    'A is 01 and B is 10. Decode the shipment label 1001 as two letters.',
    'BA',
    'AB',
    'Check which letter starts with a 1.',
    'Split the stream into 10 then 01. Reversing the groups changes the label.',
  ),
  pixels: practice(
    'A row ends after the image width, even when a run of lit pixels continues.',
    'Wrap 011110 into rows of three. Type the second row as bits.',
    '110',
    '011',
    'That is the first row. Cross out the first three cells.',
    'The strip splits into 011 and 110. A width of two would make three rows instead.',
  ),
  events: practice(
    'An event starts a script. Read its commands in order, keeping track of what gets overwritten.',
    'A click sets a score to 4, adds 2 and then sets it to 1. What remains?',
    '1',
    '7',
    'Setting a value replaces the previous total.',
    'The score reaches 6 before the last assignment discards that value.',
  ),
  loops: practice(
    'Trace one whole repeat, then count how many copies run.',
    'A stamp moves two cells and backs up one per repeat. From cell 0, where is it after four repeats?',
    '4',
    '8',
    'Include the backward step on every pass.',
    'Each pass advances one cell. Four copies of that movement advance four cells.',
  ),
  conditions: practice(
    'A condition reads the current state, including changes made on earlier turns.',
    'A light starts off. Each press flips it. Type on or off after three presses.',
    'on',
    'off',
    'A pair of presses cancels out. Is another press left?',
    'Two presses restore the original state. The third turns the light on.',
  ),
}
export const openingProjects: Record<string, { title: string; prompt: string }> = {
  bits: {
    title: 'Build a shelf counter',
    prompt:
      'Draw four switches and label them with place values. Encode the number of books on a shelf for 7, 8 and 15 books. Show why adding one more book to 15 needs another switch.',
  },
  codes: {
    title: 'Write a two-bit menu',
    prompt:
      'Assign two-bit labels to four dishes. Encode an order with a repeated dish, cover the original and decode it using only your table. Check that the order and repeats survive.',
  },
  pixels: {
    title: 'Send a tiny icon',
    prompt:
      'Draw a 4 by 4 arrow and record its rows as one strip of bits. Rebuild it from the strip, then reverse the light convention. Each originally lit cell should turn dark.',
  },
  events: {
    title: 'Plan a crossing signal',
    prompt:
      'Write separate start and button scripts for a crossing light. Try pressing the button twice, then restart. Check that the same initial colour returns after every restart.',
  },
  loops: {
    title: 'Trace a tiled border',
    prompt:
      'Draw three sides of a square using one repeated move-and-turn sequence. Add the fourth repeat. Check the final position and direction against the starting point.',
  },
  conditions: {
    title: 'Program a full sign',
    prompt:
      'Sketch a six-space parking counter with entry and exit actions. Trace the last free space, another arrival and one departure. The count must stay within zero and six.',
  },
}
