import { field, local, type Station } from './model'
type Scenario = [title: string, word: string, index: number, letter: string, shared: boolean]
const scenarios: Scenario[] = [
  ['Two names on one buoy', 'RED', 0, 'B', true],
  ['Preserve the shipping label', 'PORT', 1, 'A', false],
  ['Separate luggage tags', 'TIDEWAY', 0, 'W', false],
  ['Edit both signs', 'EAST', 0, 'L', true],
  ['A short call sign', 'ON', 1, 'K', false],
  ['Keep two records in sync', 'MISTY', 2, 'N', true],
  ['Copy the last letter too', 'A', 0, 'Z', false],
]
export const linkNames = ['Share storage', 'Copy bytes']
export const copies = field(
  [
    '4',
    'lifetime',
    'copies',
    'Two names, one buffer',
    'Can editing one label change the other?',
    'Assigning a pointer shares storage. An independent copy needs a fresh block with space for every character and the zero terminator.',
    'Two pointers always mean two independent strings.',
  ],
  scenarios.map(([title, word, index, letter, shared]): Station => {
    const updated = word.slice(0, index) + letter + word.slice(index + 1)
    const capacity = word.length + 1
    const link = linkNames[shared ? 0 : 1]
    const why = shared
      ? 'Both labels point into the same block. The edit appears through either name.'
      : `Copying ${capacity} bytes includes the terminator. The edit now stays in B.`
    return {
      title,
      prompt:
        'Start with ' +
        word +
        '. Set B[' +
        index +
        '] to ' +
        letter +
        '. Leave A reading ' +
        (shared ? updated : word) +
        '. Use the smallest safe capacity of the block B points to.',
      why,
      work: { kind: 'buffer', word, index, letter },
      exercise: local(
        `${link}\n${capacity}`,
        (value) => !value || /^(Share storage|Copy bytes)?\n\d{0,2}$/.test(value),
        why,
        (value) => {
          const [mode, n] = value.split('\n')
          if (!mode || !n) return 'Pick a link and set its byte capacity.'
          if (Number(n) !== capacity)
            return Number(n) < capacity
              ? 'Leave room for a zero after the final letter.'
              : 'Use only the required slots.'
          return mode === link
            ? ''
            : 'Trace where B points before changing the letter. Which block should A read?'
        },
      ),
    }
  }),
)
