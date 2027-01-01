import { codeWidth, groups } from '../engine/representations'
import type { Lesson, Task } from '../engine/types'

function radio(
  id: string,
  title: string,
  prompt: string,
  word: string,
  alphabet: string,
  mode: 'encode' | 'decode',
  role: Task['role'] = 'review',
  grouped = true,
): Task {
  const clues: Record<string, string> = {
    read: 'Mark four equal groups across the eight bits. Keep leading zeros in each group.',
    flag: 'Measure one codebook entry, then step through the message by that many bits.',
    lamp: 'Mark the end of each two-bit group before looking up any letters.',
    north: 'Look up each compass letter separately, starting with N.',
    repair: 'Use the new table for every letter, even when the word is familiar.',
    reef: 'Keep a place in your message for every group, including consecutive identical groups.',
  }
  const parts = groups(word, alphabet)
  const width = codeWidth(alphabet)
  return {
    id,
    version: 1,
    role,
    title,
    prompt,
    action: mode === 'encode' ? 'Send message' : 'Check message',
    activity: { kind: 'code', word, alphabet, mode, grouped, live: role === 'explore' },
    hints: [
      clues[id] ??
        `Each letter uses exactly ${width} bits. Keep the leading zeros. Begin with the first group on the left.`,
      `The first group, ${parts[0]}, means ${word[0]}. Move across ${width} places to find where the next group starts.`,
      `${parts.map((part, i) => `${part} = ${word[i]}`).join(', ')}. The message ${parts.join(' ')} reads ${word}.`,
    ],
    insight: mode === 'encode' ? `The receiver got ${word}` : `You decoded ${word}`,
    explanation:
      role === 'explore'
        ? 'A codebook gives each pattern a meaning. Two bits give four different patterns. Here 00 stands for S, even though the same bits meant zero at the lighthouse.'
        : role === 'guide'
          ? `Read ${parts.join(' ')} in pairs to get ${word}. Two 00 groups in a row carry two letters. Dropping zeros would change the message.`
          : `${parts.join(' ')} means ${word} in this codebook. With ${width} bits per letter there are ${alphabet.length} possible patterns. The sender and receiver must agree on both the width and the table.`,
  }
}

export const codes: Lesson = {
  id: 'codes',
  version: 1,
  minutes: 5,
  afterFeedback: {
    id: 'north',
    reason: 'You read a crew’s code. Can you send a direction with a compass code?',
  },
  steps: [
    radio(
      'send',
      'Send a call sign',
      'Tap the bits to spell SEA. The crew’s codebook gives each letter two bits. Watch what the boat receives.',
      'SEA',
      'SEAL',
      'encode',
      'explore',
    ),
    radio(
      'read',
      'A word comes back',
      'The boat replies with eight bits. Use the same codebook to read the four letters.',
      'LESS',
      'SEAL',
      'decode',
      'guide',
    ),
    radio(
      'buoy',
      'A different crew',
      'A buoy sends a continuous stream. The new crew uses three bits per letter. Where should the boat go?',
      'DOCK',
      'CABDOKRY',
      'decode',
      'challenge',
      false,
    ),
  ],
  reviews: [
    radio(
      'lamp',
      'Read a harbour sign',
      'This signal uses two bits for every letter, including the first one. Which word is on the sign?',
      'LAMP',
      'PAML',
      'decode',
      'review',
      false,
    ),
    radio(
      'north',
      'Set a bearing',
      'Send the direction NW in this compass code. The receiver is out of view.',
      'NW',
      'SWNE',
      'encode',
    ),
    radio(
      'repair',
      'Relay the call',
      'Another boat uses a different table for SEA. Send the same word with the new codebook.',
      'SEA',
      'ALES',
      'encode',
    ),
    radio(
      'flag',
      'Read a flag',
      'Count the bits in each entry before splitting this unbroken message. What is the word?',
      'FLAG',
      'GALFNETS',
      'decode',
      'review',
      false,
    ),
    radio(
      'reef',
      'A warning arrives',
      'Translate each pair of bits, keeping repeated letters.',
      'REEF',
      'FERA',
      'decode',
    ),
  ],
  takeaway: 'You can send a word in bits and read it back with a shared codebook.',
  bridge: 'What if the bits described dots of light instead of letters?',
  deeper:
    'Real text follows shared rules too. ASCII assigns 65 to capital A. In eight bits that is 01000001. Unicode assigns numbers called code points. A single visible letter can combine more than one, such as an e and an accent. UTF-8 uses one to four bytes for each code point in valid text. A byte here is eight bits. Our tiny tables only need two or three bits because their alphabets are much smaller.',
}
