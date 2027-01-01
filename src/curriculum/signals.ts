import type { Lesson, Task } from '../engine/types'

export const binary: Lesson = {
  id: 'bits',
  version: 1,
  minutes: 5,
  afterFeedback: {
    id: 'battery',
    reason: 'You read the rain gauge. What can you send with only two lights?',
  },
  steps: [
    {
      id: 'beacon',
      version: 1,
      role: 'explore',
      title: 'Light the lighthouse',
      prompt:
        'A boat is looking for signal 13. Turn on the switches that add up to 13, then send your signal.',
      action: 'Send signal',
      activity: { kind: 'switches', target: 13, start: '0000', showTotal: true },
      hints: [
        'Each switch adds the number above it. Try turning on the largest one that fits.',
        'Start with 8. You need 5 more. Which two smaller switches add up to 5?',
        'Turn on 8, 4 and 1. Leave 2 off. That sends 8 + 4 + 1 = 13, or 1101.',
      ],
      insight: 'The boat spotted your light!',
      explanation:
        'On is written as 1 and off as 0. Each switch stores one bit. Read from left to right, 1101 means 8 + 4 + 0 + 1 = 13. This way of writing numbers is called binary.',
    },
    {
      id: 'next',
      version: 1,
      role: 'guide',
      title: 'One more than seven',
      prompt:
        'The counter reads 0111, or 7. Make it show 8. Each place is worth twice the place to its right.',
      action: 'Check counter',
      activity: { kind: 'switches', start: '0111', target: 8, showTotal: true },
      hints: [
        'What is the most the three small switches can make together?',
        '4 + 2 + 1 makes 7. The next place is worth 8 all by itself.',
        'Turn off 4, 2 and 1. Turn on 8. The counter changes from 0111 to 1000.',
      ],
      insight: 'One step changed four bits',
      explanation:
        'The three rightmost places were full. Adding one carried into the 8 place and reset the smaller ones, just as 99 becomes 100. A fifth place on the left would be worth 16.',
    },
    readout(
      'rain',
      'Read the rain gauge',
      'Five lights show how many millimetres of rain fell overnight. The rightmost place is worth 1. How much rain fell?',
      '10110',
      'challenge',
    ),
  ],
  reviews: [
    {
      id: 'battery',
      version: 1,
      role: 'review',
      title: 'A low battery',
      prompt:
        'Only two lamps can run at once. Turn on exactly two switches to send any signal worth at least 9.',
      action: 'Test signal',
      activity: { kind: 'switches', start: '0000', showTotal: false, target: { lit: 2, min: 9 } },
      hints: [
        'A signal can be larger without using more lamps. Look at the weight of each one.',
        'Without the 8 switch, even 4 + 2 only makes 6. Start with 8 and try one other switch.',
        'One answer is 8 + 1 = 9, or 1001. Try a different partner for 8 if you like.',
      ],
      insight: 'One goal, several signals',
      explanation:
        'The 8 switch paired with 1, 2 or 4 gives 9, 10 or 12. All three respect the same battery limit.',
    },
    readout(
      'tide',
      'Check the tide',
      'The harbour gauge sends five bits. Read the depth in centimetres, with the ones place on the right.',
      '01011',
    ),
    {
      id: 'sixteen',
      version: 1,
      role: 'review',
      title: 'Add a seat',
      prompt:
        'A ferry counter reads 15. One person boards. Set the five switches to 16 without a running total.',
      action: 'Check count',
      activity: { kind: 'switches', start: '01111', target: 16, showTotal: false },
      hints: [
        'Which place is worth more than all four smaller places combined?',
        'The first four weights from the right add up to 15. The next weight is 16.',
        'Set just the 16 switch. Its pattern is 10000.',
      ],
      insight: 'A new place opened',
      explanation:
        'All four smaller places return to zero. One more than 1111 is 10000. A leading zero would not change the value.',
    },
    {
      id: 'cargo',
      version: 2,
      role: 'review',
      title: 'A second crate',
      prompt:
        'The scale shows one crate as 01100. An identical crate joins it. Set the display for their combined weight.',
      action: 'Check weight',
      activity: { kind: 'switches', start: '01100', showTotal: false, target: 24 },
      hints: [
        'Two identical crates weigh twice as much as one. Look at the value one place to the left of each lit switch.',
        'The lit places are 8 and 4. Move the 8 to 16 and the 4 to 8. Leave the other switches off.',
        'Set 11000. One crate weighs 8 + 4 = 12 kg. Both weigh 16 + 8 = 24 kg.',
      ],
      insight: 'You doubled a binary number',
      explanation:
        'Moving each bit one place left and filling the right with 0 doubles the value. This is a left shift. Here the leading 0 leaves room for both lit places.',
    },
    readout(
      'empty',
      'A silent sensor',
      'Every light on this working sensor is off. How many visitors did it count?',
      '0000',
    ),
    {
      id: 'altitude',
      version: 2,
      role: 'review',
      title: 'A cloud over one lamp',
      prompt:
        'One lamp on a balloon’s height display is hidden. The ones place is on the right. Use the clue to find the height in metres.',
      action: 'Check reading',
      activity: { kind: 'read', pattern: '11010', cover: { index: 1, above: 20 }, placeLabels: false },
      hints: [
        'Imagine the hidden lamp is off. Does the sum of the visible lights fit the clue?',
        'The visible lights give 16 + 2 = 18. The covered place is worth 8. Could the balloon be above 20 if that lamp were off?',
        'The hidden lamp must be on. The whole pattern is 11010, or 16 + 8 + 2 = 26 metres.',
      ],
      insight: 'You recovered the hidden bit',
      explanation:
        'With one bit missing there were two possible readings, 18 and 26. The height clue rules out 18. You can see the uncovered display now.',
    },
    {
      id: 'ice',
      version: 2,
      role: 'review',
      title: 'Warm the greenhouse',
      prompt:
        'The frost control starts at 0010, or 2 degrees. Choose any temperature from 5 through 10. Your final pattern must differ from the start at exactly one switch.',
      action: 'Check setting',
      activity: {
        kind: 'switches',
        start: '0010',
        target: { min: 5, max: 10, changes: 1 },
        showTotal: false,
      },
      hints: [
        'Start from 0010. Changing a single place adds its value if it was off or subtracts it if it was on.',
        'You need at least 3 more degrees and at most 8 more. Which of the unlit places would work?',
        'One answer is 0110. Leave the 2 on and turn on 4 to get 6. Can you find a second setting?',
      ],
      insight: 'One switch was enough',
      explanation:
        'Turning on 4 gives 6 degrees. Turning on 8 gives 10. Both keep the original 2 on. A reading of 5 fits the temperature range but needs three switches to change.',
    },
  ],
  takeaway: 'You can build a number with bits and read it back by adding the places that are on.',
  bridge: 'Could the same switches send a word?',
  deeper:
    'Each new place doubles what you can represent. With three switches there are eight patterns, from 000 to 111. A fourth switch adds eight new patterns, so you can write 0 through 15. Zero uses a pattern too.',
}

function readout(
  id: string,
  title: string,
  prompt: string,
  pattern: string,
  role: Task['role'] = 'review',
): Task {
  const weights = [...pattern].map((_, i) => 2 ** (pattern.length - 1 - i))
  const lit = weights.filter((_, i) => pattern[i] === '1')
  return {
    id,
    version: 1,
    role,
    title,
    prompt,
    action: 'Check reading',
    activity: { kind: 'read', pattern, placeLabels: false },
    hints: [
      id === 'tide'
        ? 'Write five place values above the gauge before adding up the lit positions.'
        : id === 'empty'
          ? 'Does any position contribute its value when the switch is off?'
          : 'Start at the right. Double each time you move left, even if the light is off.',
      `From left to right, the places are worth ${weights.join(', ')}. Keep only places marked 1.`,
      lit.length
        ? `${lit.join(' + ')} = ${Number.parseInt(pattern, 2)}. Off places keep the other lights in position.`
        : 'There are no lit places. The sum is 0.',
    ],
    insight: 'You read a binary display',
    explanation: lit.length
      ? `The lit places give ${lit.join(' + ')} = ${Number.parseInt(pattern, 2)}. Counting lamps alone would miss what each position is worth.`
      : 'The all-off pattern represents zero. Every place contributes 0.',
  }
}
