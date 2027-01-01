import type { SceneProps } from '../../engine/plugin'
import { codingTask } from '../../curriculum/cs50p/practice'
import './practice.css'
export default function Scene({ exercise }: SceneProps) {
  const {
    problem: { suite, tests, examples, preview },
  } = codingTask(exercise)
  const name = exercise.replace(/^p-|-(apply|review-3|review-4)$/g, '')
  return (
    <div className="pp-scene">
      <small>Python 3.12 · on this device</small>
      <h2>{suite ? 'Test the contract' : examples ? 'Calls and results' : 'Try this case'}</h2>
      {suite ? (
        <>
          <p>
            Import from project. Write regular test_ functions with no arguments. Two working versions
            must pass. Each faulty version must fail a test.
          </p>
          <pre>{suite.good[0]}</pre>
          <p>
            The Hub runs assertions in a fresh folder for each version. Run pytest separately on your
            computer.
          </p>
        </>
      ) : examples ? (
        <dl>
          {examples.map(([call, expected]) => (
            <div key={call}>
              <dt>{call}</dt>
              <dd>→ {expected}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <p>{samples[name]}</p>
          <details>
            <summary>Read the test file</summary>
            <pre>{tests}</pre>
          </details>
        </>
      )}
      {preview && <p>Run examples tries these two calls. Check work also tries other inputs.</p>}
      <p>
        Use invented data. Each run starts fresh, with no network or package installs. The time limit is
        four seconds.
      </p>
      {exercise.startsWith('p-capstone-') && (
        <a href="#/cs50p/workshop/project">Apply this to your own project</a>
      )}
    </div>
  )
}

const samples: Record<string, string> = {
  run: 'The first line should read Tools ready. The second should read Dock 4. Leave off the quotation marks in the output.',
  dialogue:
    'Read Blue Hill on the first line and 09:00 on the next. Print 09:00 Blue Hill on a single line.',
  aliases:
    'Add pear to a list containing two teas. The caller should still have exactly two teas afterward.',
  narrow:
    'If converting "3" succeeds and save reports a full store, the caller must still see the storage error.',
  'end-input':
    'Try an empty line followed by 0, then x and the end of input. Expect blank, the integer 0, bad and end.',
  rain: 'For 1.25, bad, −1, a blank, 2 and x on separate lines, expect a total of 3.25 with three invalid readings.',
  imports: 'Import double silently. Running the file with input 7 should print 14.',
  samples:
    'For [1, 2, 5, 101] expect a median of 3.5. Three distinct members make a valid sample in any order.',
  pure: 'available(4, False) should return True and leave the screen empty. Closing the room changes the result.',
  'count-lines': 'A, a line of spaces and B give two records. An absent file gives None.',
  roundtrip:
    'Save an item named Tea, red with ID 01. Check that both fields survive, including the comma and the zero.',
  ledger:
    'Two jobs at priority 2 must stay in their original order, ahead of a priority 10 job. Reopen both files to compare.',
  reservation:
    'Take a snapshot of Eli with two seats. Update the reservation to four seats. The snapshot should still show two.',
  construct: 'Create Ada #7 and Bo #2. Move Ada to seat 4. Only the first label should change.',
  invariant:
    'Set the group size to six, then try seven. After handling the error, read the size again. It should still be six.',
  factory:
    'Call Special.from_line(" blue ") on a subclass of Tag. The new object should be a Special with text BLUE.',
  lengths: 'Add 2 cm and 3.5 cm using each operation. Both results should be lengths of 5.5 cm.',
  calendar: 'Book 10–12, try 11–14 and then try 12–14. The middle booking alone should fail.',
  annotations:
    'A reader should find the integer annotations and a useful description. Calling double(4) should still return 8.',
  lazy: 'Give first an iterator over 1, 4 and 8. It should return 4 and leave 8 for the next caller.',
  trail:
    'For None, 0, −2 and 4, request two usable readings. Return [0, 4] without asking for a fifth item.',
  'capstone-build':
    'Import main without reading anything. Running the program with Pea 2 should print pea 3.',
}
