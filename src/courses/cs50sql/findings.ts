import type { Finding } from '../../engine/sql/model'
export type { Finding } from '../../engine/sql/model'

const findings: Record<string, Finding> = {
  'courier-next': {
    question: 'Where should we send the search team first?',
    choices: [
      ['The Pier', 'The Pier ties on time. Compare its id with the other stop at 19.'],
      ['The Museum', 'The Museum has the smaller id at hour 19.'],
      ['The Loft', 'The Loft is the last stop. We need the first lead after collection.'],
    ],
    answer: 1,
  },
  'parcels-lost': {
    question: 'What can you establish about the parcel?',
    choices: [
      ['It was stolen by a handler.', 'A missing receipt cannot identify a thief or prove a theft.'],
      ['It never left the gallery.', 'An outbox record exists. The delivery is the missing part.'],
      ['Its delivery is unconfirmed.', 'There is a dispatch record, but no corresponding receipt.'],
    ],
    answer: 2,
  },
  'custody-pair': {
    question: 'Bo (2) has signed for K9. Which new signature should be accepted?',
    choices: [
      ['Inez (7) signs for K9.', 'A different handler makes a new pair.'],
      ['Bo (2) signs for K9 again.', 'That repeats both parts of the primary key.'],
      ['An unknown handler (90) signs for K9.', 'Handler 90 has no parent record in staff.'],
    ],
    answer: 0,
  },
  'audit-rename': {
    question: 'Entry 2 changes from K9 to NULL. What belongs in the audit note?',
    choices: [
      ['No note', 'Losing a tag is a change too. IS NOT can tell the values apart.'],
      ['K9', 'The tag before the change is the one to preserve.'],
      ['NULL', 'NULL is the new value. We need the earlier label.'],
    ],
    answer: 1,
  },
  'brief-largest': {
    question: 'What does this report establish?',
    choices: [
      [
        'East has the most expensive claim total.',
        'Compare East with the sum of active costs in North.',
      ],
      [
        'K9 must be in North.',
        'A zone total includes other parcels. It cannot locate a particular parcel.',
      ],
      [
        'North has the highest active total.',
        'The total describes a zone, so it cannot by itself locate K9.',
      ],
    ],
    answer: 2,
  },
  'handoff-split': {
    question: 'The West locker cannot accept its item. What should the operator do?',
    choices: [
      [
        'Roll back the entire split.',
        'This transfer must either complete in full or leave all counts unchanged.',
      ],
      [
        'Commit the East deduction alone.',
        'The total would drop before the receiving lockers had the items.',
      ],
      ['Repeat the East deduction.', 'Deducting twice would lose two more items.'],
    ],
    answer: 0,
  },
  'bindings-proof': {
    question: 'Which dispatch lead can go in the public appeal?',
    choices: [
      ['K9 at N2', 'That record is private and belongs to a different agent.'],
      ['R4 at E2', 'The agent matches, but the public flag is off.'],
      ['K9 at N4', 'Both the agent and the sharing flag match.'],
    ],
    answer: 2,
  },
  'verdict-report': {
    question: 'Which conclusion is supported by the signed trail?',
    choices: [
      ['The Quay exported the atlas at 23.', 'The request is later, but it has no signature.'],
      [
        'Ask Inez about a flood rescue in the Loft.',
        'The last signed delivery and the room directory agree.',
      ],
      ['Bo took copy 23 to the Vault.', 'The Vault entry belongs to another copy with the same tag.'],
    ],
    answer: 1,
  },
}

export function findingFor(id: string) {
  return Object.hasOwn(findings, id) ? findings[id] : undefined
}

// A leading marker keeps the selected radio button and the entire editable
// script in one plugin draft. All other tasks store ordinary SQL.
export function encode(finding: Finding | undefined, sql: string, choice = -1) {
  return finding ? `${choice}\n${sql}` : sql
}

export function decode(finding: Finding | undefined, draft: string) {
  if (!finding || !draft) return { sql: draft, choice: -1 }
  const split = draft.indexOf('\n')
  const marker = draft.slice(0, split)
  const choice = Number(marker)
  if (
    split < 1 ||
    marker !== String(choice) ||
    !Number.isInteger(choice) ||
    choice < -1 ||
    choice >= finding.choices.length
  )
    return undefined
  return { sql: draft.slice(split + 1), choice }
}
