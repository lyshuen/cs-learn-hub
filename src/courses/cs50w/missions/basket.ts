import { cart } from '../designs'
import { ticket, type Brief, type Call, type ButtonLab, type PageCode } from '../model'

function fn(
  id: string,
  title: string,
  prompt: string,
  signature: string,
  start: string,
  solution: string,
  cases: Call[],
  hint: string,
  guide: string,
  why: string,
) {
  const program = (body: string) => `function ${signature} {\n  return ${body};\n}`
  return ticket(id, title, prompt, program(start), program(solution), hint, guide, why, {
    kind: 'js',
    fn: signature.split('(')[0],
    cases,
  })
}
export const buttons =
  (page: PageCode) =>
  (
    id: string,
    title: string,
    prompt: string,
    start: string,
    solution: string,
    trials: ButtonLab['trials'],
    hint: string,
    guide: string,
    why: string,
  ) =>
    ticket(id, title, prompt, start, solution, hint, guide, why, { kind: 'dom', ...page, trials })
export function text(id: string, steps: [string, string][]): ButtonLab['trials'] {
  return steps.map(([actions, expected]) => ({
    clicks: actions ? actions.split(' ') : [],
    id,
    text: expected,
  }))
}
export const on = (id: string, body: string) =>
  `document.querySelector('#${id}').addEventListener('click', () => {\n  ${body}\n});`
const button = buttons(cart)
const count = "const count = document.querySelector('#count');\n"
const note = "const note = document.querySelector('#note');\n"
const up = on('add', 'count.textContent = Number(count.textContent) + 1;')
const down = on('remove', 'count.textContent = Math.max(0, Number(count.textContent) - 1);')
export const basket: Brief = {
  topic: 'JavaScript',
  name: 'West pier market',
  client: 'June',
  reply: 'My customers can change their minds without ending up with a negative order.',
  request: 'Keep the peach count and the total up to date while people shop.',
  lessons: [
    {
      id: 'prices',
      title: 'Calculate the basket',
      question: 'Why do two price labels turn into one long string?',
      keywords:
        'JavaScript Number strings arrays calculations reduce filter map functions strict equality JSON parse',
      outcome: 'Transform checkout data with JavaScript and distinguish text from numbers',
      misconception: 'Adding two input values always performs arithmetic',
      note: 'Text fields return strings. Number("4") gives a number. A function receives inputs and returns its answer. Run samples in a fresh JavaScript worker. Quotes in a result mean text.',
      takeaway:
        'Check the input type before doing arithmetic. Keep calculations separate from their display.',
      deeper:
        'Use integer cents for exact prices in this exercise. The browser can show a running quote. A real checkout must independently validate prices and quantities on the server.',
      bridge: 'How do we run an update once for every click?',
      follow: 'Totals are easier to test when each function has a single job.',
      work: [
        fn(
          'plus',
          'Add two labels',
          'Both prices arrive as strings of whole cents. Return their numeric sum.',
          'sum(a, b)',
          'a + b',
          'Number(a) + Number(b)',
          [
            [['12', '3'], 15],
            [['0', '30'], 30],
            [['7', '8'], 15],
          ],
          'Look for quotes around the answer.',
          'Convert both values using Number before adding.',
          'Two strings would concatenate. Two numbers add.',
        ),
        fn(
          'subtotal',
          'Multiply each price',
          'Return the subtotal in cents after multiplying the unit price by the quantity.',
          'line(price, qty)',
          'price + qty',
          'price * qty',
          [
            [[120, 3], 360],
            [[305, 0], 0],
            [[15, 1], 15],
          ],
          'A zero quantity has no cost.',
          'Use * for multiplication.',
          'Each item contributes one unit price.',
        ),
        fn(
          'total',
          'Total a whole basket',
          'Return the sum of an array of integer prices in cents. An empty basket costs zero.',
          'total(prices)',
          'prices[0]',
          'prices.reduce((sum, p) => sum + p, 0)',
          [
            [[[125, 125, 40]], 290],
            [[[]], 0],
            [[[100]], 100],
            [[[10, 20, 30, 40]], 100],
          ],
          'Do repeated prices count twice?',
          'Use reduce with an initial sum of 0 or loop through the array.',
          'Each entry contributes once. The starting sum handles the empty case.',
        ),
        fn(
          'tax',
          'Add a bag fee',
          'Return 10 extra cents for a nonempty total. A zero total stays zero.',
          'fee(cents)',
          'cents + 10',
          'cents > 0 ? cents + 10 : 0',
          [
            [[0], 0],
            [[50], 60],
            [[200], 210],
          ],
          'Check an empty order.',
          'Use condition ? yes : no.',
          'A conditional keeps the fee off empty baskets.',
        ),
        fn(
          'sell',
          'Keep available stock',
          'Return an array of just the positive counts in their original order.',
          'stock(counts)',
          'counts',
          'counts.filter(n => n > 0)',
          [
            [[[0, 5, 2, -1]], [5, 2]],
            [[[]], []],
            [[[1, 0, 1]], [1, 1]],
          ],
          'Do not reorder the shelf.',
          'filter keeps entries where its function returns true.',
          'Filtering returns a smaller list without changing the input.',
        ),
        fn(
          'pair',
          'Price pairs',
          'Return an array with each numeric price doubled.',
          'pairs(prices)',
          'prices + prices',
          'prices.map(p => p * 2)',
          [
            [[[2, 5]], [4, 10]],
            [[[3, 0, 1]], [6, 0, 2]],
            [[[]], []],
          ],
          'Preserve the number of entries.',
          'Use map to visit every price.',
          'Mapping transforms each entry into a new value.',
        ),
        fn(
          'label',
          'Match the discount code',
          'Only the exact string "7" earns a discount. Return a boolean and reject the number 7.',
          'valid(code)',
          'code == "7"',
          'code === "7"',
          [
            [['7'], true],
            [[7], false],
            [['07'], false],
            [[null], false],
          ],
          'The type matters as much as the characters.',
          'Use strict equality with three equals signs.',
          'Strict equality leaves the number and string distinct.',
        ),
      ],
    },
    {
      id: 'clicks',
      title: 'Connect the buttons',
      question: 'Can a shopper remove a peach from an empty basket?',
      keywords:
        'DOM events click event listeners JavaScript document querySelector callbacks state disabled textContent',
      outcome: 'Attach click listeners that read and update the current state',
      misconception: 'A click handler should run immediately when it is registered',
      note: 'Use document.querySelector("#add") to find a button. Listen for click with addEventListener. Read and write textContent on #count and #note. The controls are #add and #remove. Run the script before clicking in the preview.',
      takeaway:
        'Register the function once. Read the current value inside it and enforce the boundary after every click.',
      deeper:
        'This local JavaScript model supports click handlers, ID lookups, textContent, value, disabled and hidden. It replays a short sequence of inputs. A real browser has more events and a much larger DOM.',
      bridge: 'How can a screen show several departures without squeezing the text?',
      follow: 'Check a different button state after the first click.',
      work: [
        button(
          'first',
          'Add one peach',
          'Set the count to 1 when Add is pressed. Leave it at 0 before that click.',
          count + on('remove', "count.textContent = '1';"),
          count + on('add', "count.textContent = '1';"),
          text('count', [
            ['', '0'],
            ['remove', '0'],
            ['add', '1'],
          ]),
          'Check which button owns the listener.',
          'Change the selector from #remove to #add.',
          'Attaching the listener to Add leaves Remove alone.',
        ),
        button(
          'more',
          'Handle repeat orders',
          'Increment the count on each Add click. Remove can stay inactive.',
          count + on('add', 'count.textContent = count.textContent + 1;'),
          count + up,
          text('count', [
            ['', '0'],
            ['add', '1'],
            ['add add', '2'],
            ['add add add', '3'],
          ]),
          'A text field holds a string.',
          'Wrap count.textContent in Number before adding.',
          'Each click reads the latest value and increments it numerically.',
        ),
        button(
          'both',
          'Deliver the basket',
          'Add one on Add, subtract one on Remove and never go below zero. Start at zero.',
          `${count}// Attach both listeners here.`,
          `${count + up}\n${down}`,
          text('count', [
            ['', '0'],
            ['add', '1'],
            ['remove', '0'],
            ['add add', '2'],
            ['add add remove', '1'],
            ['add remove remove', '0'],
            ['add add add remove add', '3'],
          ]),
          'Try removing twice after adding once.',
          'Use Math.max(0, Number(count.textContent) - 1) in the Remove listener.',
          'The two listeners share a count that cannot become negative.',
        ),
        button(
          'lock',
          'Prevent a double order',
          'After Add is pressed once, disable Add itself. Start with it available.',
          "const add = document.querySelector('#add');",
          `const add = document.querySelector('#add');\n${on('add', 'add.disabled = true;')}`,
          [
            { clicks: [], id: 'add', disabled: false },
            { clicks: ['remove'], id: 'add', disabled: false },
            { clicks: ['add'], id: 'add', disabled: true },
          ],
          'The disabled property takes a boolean.',
          'Assign true to add.disabled in the handler.',
          'A disabled button refuses another press.',
        ),
        button(
          'confirm',
          'Confirm the action',
          'Set #note to Added on Add and Removed on Remove. Keep the opening message.',
          note + on('add', "note.textContent = 'Removed';"),
          `${note + on('add', "note.textContent = 'Added';")}\n${on('remove', "note.textContent = 'Removed';")}`,
          text('note', [
            ['', 'Pick a peach'],
            ['add', 'Added'],
            ['add remove', 'Removed'],
            ['remove add', 'Added'],
          ]),
          'The last action determines the message.',
          'Give each control its own handler that writes to note.textContent.',
          'Both events update the same label.',
        ),
        button(
          'two',
          'Sell in pairs',
          'Increase #count by two on every Add click. Leave Remove inactive.',
          count + up,
          count + on('add', 'count.textContent = Number(count.textContent) + 2;'),
          text('count', [
            ['', '0'],
            ['add', '2'],
            ['add add', '4'],
            ['add remove', '2'],
          ]),
          'The step size changes.',
          'Convert to a number, then add 2.',
          'Each pair contributes two even after earlier orders.',
        ),
        button(
          'clear',
          'Empty the basket',
          'Increment on Add. Remove should clear the entire basket at once.',
          count + up,
          `${count + up}\n${on('remove', "count.textContent = '0';")}`,
          text('count', [
            ['add add', '2'],
            ['add add remove', '0'],
            ['remove add', '1'],
            ['add add add remove add', '1'],
          ]),
          'Try clearing three items at once.',
          'On Remove set the count directly to zero.',
          'A reset replaces the old value regardless of its size.',
        ),
      ],
    },
  ],
}
