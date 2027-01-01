// Each pair contrasts the observed failure of the supplied draft with a
// plausible diagnosis that would lead to a different repair.
const faults: Record<string, [string, string]> = {
  run: ['A parenthesis is missing so neither line runs.', 'The second line has a wrong number.'],
  dialogue: ['Place appears before time.', 'The two words run together.'],
  tidy: ['Outer spaces survive inside the greeting.', 'Internal spaces collapse.'],
  precision: ['Three thirds of ten produce 9.99.', 'Three thirds of ten produce 10.01.'],
  defaults: [
    'The helper prints a message but returns None.',
    'An empty mark is replaced by an exclamation mark.',
  ],
  packets: ['Fractional grams disappear on division.', 'A crop with two words loses its second word.'],
  command: ['The step remains text.', 'Leading spaces create an empty verb.'],
  dispatch: ['An unknown command looks like a zero change.', 'Taking four increases the amount.'],
  threshold: ['A group exactly at capacity fails.', 'An empty group passes.'],
  room: ['A closed room can still accept drums.', 'A group of two drummers is always too large.'],
  countdown: ['An exact load triggers an extra trip.', 'A partial load never leaves.'],
  'choose-loop': ['The last letter of each colour is used.', 'An empty colour stops the loop.'],
  steps: ['The last floor is missing.', 'A descent climbs instead.'],
  transitions: ['Two left turns are rejected.', 'A single right turn is rejected.'],
  stream: ['The sum includes readings after None.', 'The first negative ends the stream.'],
  aliases: ['Appending changes the original list.', 'The new item is inserted at the front.'],
  rows: ['The threshold itself counts as bright.', 'An empty row disappears.'],
  garden: ['A repeated species never reaches two.', 'Whitespace-only labels become a key.'],
  diagnose: ['A missing name is reported as a bad value.', 'A syntax error loses its line number.'],
  narrow: [
    'A storage ValueError is mistaken for bad input.',
    'A valid zero is discarded before storage.',
  ],
  'end-input': ['An exhausted stream looks blank.', 'A blank line is converted to zero.'],
  rain: ['A dry day counts as invalid.', 'Bad readings erase earlier measurements.'],
  imports: ['An import tries to read input.', 'Direct execution prints the same answer twice.'],
  samples: ['A single item is selected three times.', 'The median is calculated from the draw.'],
  argv: ['Extra arguments are silently accepted.', 'A missing argument causes an index error.'],
  packages: [
    'PIL.Image is looked up as a single name.',
    'An unknown package is installed automatically.',
  ],
  reply: ['Zero seats look invalid.', 'A text count is treated as an integer.'],
  sky: ['A real zero is reported as missing.', 'A failed request is reported as clear skies.'],
  pure: ['A closed room accepts a small group.', 'A group of four is always rejected.'],
  partitions: [
    'Testing only age 13 misses both cutoff mistakes.',
    'The test rejects both working versions.',
  ],
  raises: ['No negative call probes the exception.', 'Zero is incorrectly expected to raise.'],
  discovery: [
    'A passing suite is reported as empty.',
    'A suite with one failure is reported as passing.',
  ],
  'returns-desk': [
    'Testing day seven misses both edges and invalid ages.',
    'The test incorrectly refuses day fourteen.',
  ],
  'count-lines': ['Whitespace-only lines count as records.', 'A missing file is counted as empty.'],
  'sort-key': ['Text order puts 10 before 2.', 'Equal ranks are sorted by name.'],
  roundtrip: ['The header columns are reversed.', 'The quoted name is split at its comma.'],
  pixels: ['A nonzero left edge starts inside a pixel.', 'The right pixel is always included.'],
  ledger: ['Priority 10 sorts before priority 2.', 'Rows marked ok reach the repair file.'],
  'full-field': ['Extra words around a code are accepted.', 'Lowercase letters are accepted.'],
  captures: ['Hour 24 is accepted.', 'A single-digit hour is accepted.'],
  validators: ['A well-shaped impossible date is accepted.', 'All leap days are rejected.'],
  shelf: ['The field accepts a valid label inside a sentence.', 'Shelf 16 is rejected.'],
  reservation: ['Updating the record changes the snapshot.', 'The seat count is stored as text.'],
  construct: [
    'Creating a second ticket changes the first seat.',
    'Changing the first name changes both tickets.',
  ],
  invariant: ['Construction bypasses the size check.', 'A valid update fails after an invalid one.'],
  factory: [
    'Calling the factory through a subclass still returns Tag.',
    'The cleaner drops capital letters.',
  ],
  lengths: ['The operator returns a bare number.', 'The method changes the first length.'],
  calendar: [
    'Booking immediately after an existing slot fails.',
    'Overlapping bookings always succeed.',
  ],
  scope: ['An empty input already counts as one.', 'A second call reuses the first total.'],
  annotations: [
    'The declared result disagrees with the returned integer.',
    'The helper has no docstring.',
  ],
  options: ['An omitted option gives one row.', 'An explicit zero gives three rows.'],
  unpack: ['Named arguments never reach the helper.', 'A missing name produces an empty string.'],
  lazy: [
    'The first result is correct but later readings are gone.',
    'Only the last even number is returned.',
  ],
  trail: ['A valid zero is dropped.', 'The first negative ends the stream.'],
  'capstone-scope': ['A request for zero packets is accepted.', 'A blank crop is silently accepted.'],
  'capstone-design': [
    'An overdrawn supply produces a negative count.',
    'The display helper uses the wrong separator.',
  ],
  'capstone-build': [
    'The count is printed without the increment.',
    'Importing the module triggers a prompt.',
  ],
  'capstone-revise': [
    'One ordinary subtraction leaves all three faults undetected.',
    'The test expects a negative stock count.',
  ],
  'capstone-handoff': [
    'The expected output repeats the input number.',
    'The demonstration omits the run command.',
  ],
}
export function faultChoices(id: string) {
  const [cause, other] = faults[id]
  return { cause, choices: id.charCodeAt(id.length - 1) % 2 ? [cause, other] : [other, cause] }
}
export function splitRepair(value: string): [string, string] | undefined {
  try {
    const parts = JSON.parse(value)
    if (Array.isArray(parts) && parts.length === 2 && parts.every((v) => typeof v === 'string'))
      return [parts[0], parts[1]]
  } catch {
    /* Other activity formats do not represent a repair. */
  }
}
