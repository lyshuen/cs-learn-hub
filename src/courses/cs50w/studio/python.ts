import { lesson } from './model'
export const python = [
  lesson(
    'clean',
    'Normalise a destination',
    'Strip edge whitespace before comparing user text. Keep meaningful internal spaces.',
    [
      ['What does strip remove?', 'Outer whitespace', 'Every space'],
      ['Which operation ignores ordinary letter case?', 'casefold', 'split'],
      ['Normalise a field', 'code'],
      ['What remains from three spaces after strip?', 'Empty text', 'One space'],
      ['Which formats a greeting with a variable?', 'f"Hi {name}"', '"Hi name"'],
      [
        'West Bay became WestBay. Which edit was excessive?',
        'Removing every space',
        'Trimming the ends',
      ],
      ['Which check should follow normalisation?', 'Reject empty names', 'Accept blank fields'],
    ],
  ),
  lesson(
    'records',
    'Choose a trip structure',
    'A tuple keeps a fixed pair, a dictionary supports lookup by key and a set stores distinct members.',
    [
      ['Which collection stores one occurrence per pier?', 'Set', 'List'],
      ['Which structure maps a route id to capacity?', 'Dictionary', 'Tuple alone'],
      ['Summarise repeated visits', 'code'],
      ['May two dictionary values match?', 'Yes', 'No'],
      ['Which literal is a one-item tuple?', '(7,)', '(7)'],
      [
        'The second booking overwrote the first. What key was unsafe?',
        'Shared name',
        'Unique booking id',
      ],
      ['Which keeps repeated taps in sequence?', 'List', 'Set'],
    ],
  ),
  lesson(
    'ties',
    'Order equal departures',
    'A tuple key compares fields in sequence. Include a stable identifier when the input order can change.',
    [
      ['Which comes first by time, 08:30 or 09:10?', '08:30', '09:10'],
      ['An equal minute needs a reproducible order. Add what?', 'Trip id', 'Passenger count only'],
      ['Sort a departure board', 'code'],
      ['What does sorted([]) produce?', '[]', 'None'],
      ['Which keeps the source unchanged?', 'sorted(rows)', 'rows.sort()'],
      ['String 10 appears before 2. Which key fixes this?', 'Numeric conversion', 'Raw text'],
      ['What does a stable sort preserve for equal keys?', 'Input order', 'Reverse order'],
    ],
  ),
  lesson(
    'helpers',
    'Separate parsing and pricing',
    'A parser turns a request into values. Keep pricing independent so a different form can reuse it.',
    [
      ['Where should text become a number?', 'Parser', 'Template'],
      ['Which helper is easier to test?', 'price(count)', 'price() reading a prompt'],
      ['Price a party', 'code'],
      [
        'How should a zero count be handled under a positive-only policy?',
        'Reject before pricing',
        'Charge one ticket',
      ],
      ['Which imports price from fares.py?', 'from fares import price', 'import price from fares'],
      [
        'Importing a module starts a prompt. Guard which code?',
        'Interactive entry point',
        'Function definitions',
      ],
      [
        'Which file can serve two forms with the same rates?',
        'Shared pricing module',
        'A second copy of the handler',
      ],
    ],
  ),
  lesson(
    'booking',
    'Validate a booking object',
    'A booking holds related fields. Catch the specific conversion error while allowing unexpected failures to surface.',
    [
      ['Which method initialises the fields?', '__init__', '__str__'],
      ['Which error comes from int("Bay")?', 'ValueError', 'IndexError'],
      ['Validate an object field', 'code'],
      [
        'A negative count parses correctly. Is it valid by default?',
        'Check the business rule',
        'Always',
      ],
      ['Which expression reads this instance’s seats?', 'self.seats', 'seats.self'],
      [
        'A blanket catch hid a misspelled variable. Narrow it to what?',
        'Expected conversion error',
        'Every Exception',
      ],
      [
        'Where should independent passenger lists live?',
        'On each instance',
        'One shared mutable class field',
      ],
    ],
  ),
  lesson(
    'wrapper',
    'Keep a handler’s result',
    'A decorator receives a callable and returns a replacement. The wrapper should forward arguments and return the wrapped result.',
    [
      ['When does a normal decorator receive its function?', 'At definition', 'Only after a click'],
      ['Which expression forwards all arguments?', 'fn(*args, **kwargs)', 'fn(args, kwargs)'],
      ['Dispatch unfamiliar requests', 'code'],
      ['What does a wrapper without return produce?', 'None', 'The inner value'],
      ['Which call shape matches @audit on book?', 'book = audit(book)', 'audit = book(audit)'],
      ['A handler runs twice per request. Count what?', 'Calls inside the wrapper', 'Parameters'],
      ['Which check detects a swallowed result?', 'Assert the return value', 'Check only a log line'],
    ],
  ),
]
