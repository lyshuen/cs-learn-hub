import { meanings, type Rule, stepsOf, symbols } from '../engine/rules'
import type { Lesson, Task } from '../engine/types'

type Scenario = Pick<Rule, 'input' | 'yes' | 'no' | 'op' | 'cutoff' | 'initial'>
const tide: Scenario = {
  input: 'tide',
  yes: 'Raise the bridge',
  no: 'Keep it down',
  op: '>=',
  cutoff: 4,
  initial: 3,
}
const count: Scenario = {
  input: 'parcels',
  yes: 'Send a cart',
  no: 'Wait',
  op: '>=',
  cutoff: 4,
  initial: 1,
}
const power: Scenario = {
  input: 'charge',
  yes: 'Show warning',
  no: 'Stay quiet',
  op: '<=',
  cutoff: 2,
  initial: 2,
}
const designHints: Record<string, string> = {
  exact: 'Test the trays just above and below five cups. Should either ring?',
  cutoff: 'Would admitting a boat at the cutoff use the reserved space?',
  power: 'Write down the three lowest levels starting at zero. Where should the warning stop?',
}
const traceHints: Record<string, string> = {
  recharge: 'After charging, compare the updated amount with the warning threshold.',
  ebb: 'Does the new tide level trigger the bridge before the next round begins?',
  focus: 'Mark each time the updated weight exactly balances the target.',
}
function design(
  id: string,
  title: string,
  prompt: string,
  settings: Scenario,
  explanation: string,
  role: Task['role'] = 'review',
): Task {
  const { cutoff, op, input } = settings
  const sense = meanings[symbols.indexOf(op)]
  return {
    id,
    version: 1,
    role,
    title,
    prompt,
    action: 'Test all levels',
    activity: { kind: 'rule', mode: 'design', ...settings, changes: [] },
    hints: [
      designHints[id] ?? 'Try the value right at the boundary. Should the rule act or wait there?',
      `The rule needs to be true when ${input} is ${sense} ${cutoff}. Match that wording to a comparison.`,
      `One rule is ${input} ${op} ${cutoff}. Test ${cutoff} itself, then try the whole numbers just below and above.`,
    ],
    insight: 'The rule handles every level',
    explanation,
  }
}
function trace(
  id: string,
  title: string,
  settings: Scenario,
  changes: number[],
  explanation: string,
  role: Task['role'] = 'review',
): Task {
  const activity: Rule = { kind: 'rule', mode: 'trace', ...settings, changes }
  const steps = stepsOf(activity)
  const rounds = steps.flatMap((step, i) => (step.active ? [i + 1] : []))
  return {
    id,
    version: 1,
    role,
    title,
    activity,
    action: 'Check rounds',
    prompt: `Update ${settings.input} first in each round. Select every round that triggers “${settings.yes}”. The action itself leaves the number alone.`,
    hints: [
      traceHints[id] ??
        'Carry the new value into the next round. A plus adds to it and a minus takes away.',
      `Round 1 changes ${settings.initial} to ${steps[0].value}. Start round 2 from ${steps[0].value}. Is the condition true after that change?`,
      `The values after each change are ${steps.map((s) => s.value).join(', ')}. Select ${rounds.length === 1 ? 'round ' : 'rounds '}${rounds.join(' and ')}.`,
    ],
    insight: 'You followed a changing value',
    explanation,
  }
}
export const conditions: Lesson = {
  id: 'conditions',
  version: 1,
  minutes: 6,
  afterFeedback: {
    id: 'cutoff',
    reason: 'Move the boundary to a harbour. When should the last berth stay free?',
  },
  steps: [
    design(
      'bridge',
      'Watch the tide',
      'Raise the bridge at tide levels 4 and higher. Choose a rule and move the tide slider to test it.',
      tide,
      'A condition is a question with a true or false answer. If tide ≥ 4 is true, raise the bridge. Otherwise keep it down. Both 4 and 5 raise it, but 3 does not.',
      'explore',
    ),
    trace(
      'carts',
      'When is a cart needed?',
      count,
      [2, 1, -2, 3],
      'The variable parcels stores the current count. After the changes it holds 3, 4, 2 and 5. The condition is checked again each time, so only rounds 2 and 4 send a cart.',
      'guide',
    ),
    design(
      'power',
      'A quiet battery alarm',
      'Show a warning for the three lowest levels, including zero. Stay quiet at all other levels. The battery displays whole numbers from 0 to 8.',
      power,
      'Charge ≤ 2 and charge < 3 both select 0, 1 and 2. On a continuous scale they would disagree at 2.5. The type of data matters.',
      'challenge',
    ),
  ],
  reviews: [
    trace(
      'recharge',
      'Charging on the move',
      { ...power, initial: 4 },
      [-2, -1, 3, -2],
      'The charge moves through 2, 1, 4 and 2. The warning goes quiet at 4 and returns at 2. Equality matters.',
    ),
    design(
      'exact',
      'One perfect fit',
      'Ring a bell only when a tray holds exactly 5 cups. A lighter or heavier tray should pass silently.',
      { input: 'cups', yes: 'Ring the bell', no: 'Pass silently', op: '==', cutoff: 5, initial: 4 },
      'Equality tests a single value. A range such as cups ≥ 5 would ring the bell for 6, 7 and 8 too.',
    ),
    trace(
      'ebb',
      'The tide goes out',
      { ...tide, initial: 5 },
      [-1, -2, 1, 2, -4],
      'Tide levels 4, 2, 3, 5 and 1 make the condition true in rounds 1 and 4. A true condition can become false.',
    ),
    design(
      'cutoff',
      'Leave space',
      'The last berth needs to stay free. Admit another boat only when fewer than 7 boats are already inside.',
      { input: 'boats', yes: 'Admit one', no: 'Close entry', op: '<', cutoff: 7, initial: 7 },
      'At 7 boats, the next one would take the last berth. For whole numbers, boats < 7 is the same test as boats ≤ 6.',
    ),
    trace(
      'focus',
      'Find the balance',
      { input: 'weights', yes: 'Signal balance', no: 'Keep adjusting', initial: 2, op: '==', cutoff: 4 },
      [2, 1, -1, -2],
      'Values 4, 5, 4 and 2 hit exactly 4 twice. The value can return to an earlier state.',
    ),
  ],
  takeaway:
    'You can build a condition, test its boundary and trace how a changing variable drives decisions.',
  bridge: 'How would you write those changes as lines of real code?',
  deeper:
    'A Boolean value has two possibilities, true and false. A comparison produces one. An if statement chooses a path using that result. A loop can evaluate the question again after changing a variable. Make sure something can eventually stop the loop.',
}
