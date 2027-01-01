import type { Area } from './courseTypes'

/** The pathway suggests an order. Prerequisites never lock a lesson. */
export const foundationArea = (source: string): Area => ({
  id: '0',
  course: 'cs50x',
  title: 'Foundations',
  official: 'Scratch',
  url: `${source}weeks/0/`,
  label: 'Week 0',
})

export type Status = 'planned' | 'playable' | 'verified' | 'learner-tested'

export function topic(
  area: string,
  id: string,
  title: string,
  requires: string[],
  outcome: string,
  misconception: string,
  activity: string,
  transfer: string,
  review: string,
) {
  return { area, id, title, requires, outcome, misconception, activity, transfer, review }
}

// Include the next destination so the last foundation summary works without a connection.
export const opening = [
  topic(
    '0',
    'bits',
    'Binary numbers',
    [],
    'Read and build numbers with on/off switches',
    'Each light adds one',
    'Send a lighthouse signal',
    'Read a new pattern without a live total',
    'Double a weight, recover a hidden bit and set a temperature with one change',
  ),
  topic(
    '0',
    'codes',
    'Secret messages',
    ['bits'],
    'Encode and decode symbols using an agreed table',
    'A bit pattern has the same meaning everywhere',
    'Build a ship call sign',
    'Translate a message using another codebook',
    'Repair a message with different symbol boundaries',
  ),
  topic(
    '0',
    'pixels',
    'Pixel pictures',
    ['codes'],
    'Turn rows of bits into a picture and back',
    'Every zero can be skipped',
    'Light up a pixel panel',
    'Restore the sail of a boat from its picture',
    'Send a window from the right and turn between two rows',
  ),
  topic(
    '0',
    'events',
    'Events & order',
    ['pixels'],
    'Assemble a sequence that runs on a specified event',
    'All scripts start together',
    'Trigger a sprite',
    'Reorder an event response',
    'Trace competing events',
  ),
  topic(
    '0',
    'loops',
    'Repeating patterns',
    ['events'],
    'Place a repeated body and predict its effect',
    'A loop repeats the line after it too',
    'Make a repeating wake',
    'Compress a new route',
    'Find a misplaced loop boundary',
  ),
  topic(
    '0',
    'conditions',
    'Choices & state',
    ['loops'],
    'Use current state to choose an action',
    'A condition remembers its previous result',
    'Change a rule in a simulation',
    'Build a threshold controller',
    'Test a boundary in a changed state',
  ),
  {
    ...topic(
      '0',
      'cs50x-encoding',
      'One symbol, several bytes',
      ['conditions'],
      'A code point names a symbol. UTF-8 writes that number as one or more bytes.',
      'One visible symbol always takes one byte.',
      'The harbour sign',
      'Pack two flags',
      'Hidden accent, One dinghy, New line, Choose a codebook',
    ),
    added: true as const,
  },
]
export type Concept = ReturnType<typeof topic> & { added?: true }
