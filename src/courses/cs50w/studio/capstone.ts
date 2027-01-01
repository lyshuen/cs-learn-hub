import { lesson } from './model'
export const capstone = [
  lesson(
    'purpose',
    'Find a distinctive need',
    'Name a real decision, a particular audience and an observable outcome. Compare your feature with the practice briefs.',
    [
      ['Which scope identifies a user?', 'A caretaker assigning spare tools', 'Anyone on the internet'],
      ['Which feature changes a workflow?', 'Resolve conflicting reservations', 'Change the title font'],
      [
        'A caretaker must find a free tool before dispatch. Which outcome demonstrates success?',
        'A non-overlapping allocation',
        'An attractive homepage',
      ],
      ['Does a renamed tutorial establish originality?', 'No', 'Yes'],
      ['What belongs outside an initial scope?', 'An unrelated social feed', 'The central task'],
      ['A goal says “make it better”. What is missing?', 'Measurable outcome', 'More colour names'],
      ['Which test challenges the design?', 'Ask a new user to complete the task', 'Read the slogan'],
    ],
  ),
  lesson(
    'contract',
    'Sketch a request contract',
    'Specify the input, caller, target, state change and failure responses. Mark the direction and optionality of each relationship.',
    [
      ['Which key points from a reservation to its tool?', 'Tool id', 'The tool colour'],
      ['Which outcome should an invalid request have?', 'No write and clear feedback', 'Partial write'],
      ['An edit uses an obsolete revision. Enter the HTTP conflict status code.', '409'],
      ['May an unassigned tool exist without reservations?', 'Yes', 'No'],
      ['Which value should the server determine?', 'Signed-in identity', 'Selected form filter'],
      [
        'A failure response has no field names. What will be harder?',
        'Correcting the form',
        'Choosing a server',
      ],
      [
        'Which two failures exercise distinct rules?',
        'Invalid input and forbidden action',
        'Two colour variations',
      ],
    ],
  ),
  lesson(
    'persist',
    'Implement an authorised write',
    'In the local project define a model, commit its migration, check the caller and verify a saved row using a new request.',
    [
      ['Which evidence shows durability?', 'Reopen and query the record', 'Temporary component state'],
      ['What belongs with the model change?', 'Migration file', 'A copied live database'],
      ['Enter the Django management command name that applies pending migrations.', 'migrate'],
      ['Should a rejected operation change the stored record?', 'No', 'Yes'],
      ['Which evidence shows ownership is enforced?', 'A denied second account', 'A single success'],
      ['A fresh install lacks a table. What might be absent?', 'An applied migration', 'A style sheet'],
      [
        'Which test verifies a completed edit?',
        'Fetch the updated row again',
        'Inspect the submitted value',
      ],
    ],
  ),
  lesson(
    'recover',
    'Recover an unfinished edit',
    'Connect the interface to the service. Preserve typed input while pending, explain errors and render confirmed state on success.',
    [
      ['Which state should keep the draft?', 'Failed save', 'Discard confirmed by the author'],
      ['How should a pending operation behave?', 'Prevent duplicate submission', 'Silently send again'],
      [
        'Which result should restore an enabled retry button and the draft?',
        'Rejected request',
        'Successful confirmation',
      ],
      ['Should the primary action require hover?', 'No', 'Yes'],
      ['What can announce an error without relying on colour?', 'Status text', 'Red outline only'],
      [
        'A narrow view hides the retry action. What needs testing?',
        'Keyboard and touch at 320px',
        'Desktop screenshot alone',
      ],
      [
        'After a retry succeeds, what should refresh?',
        'Confirmed record and status',
        'Only the button icon',
      ],
    ],
  ),
  lesson(
    'adapt',
    'Challenge your design',
    'Record an unfamiliar example, its expected behaviour and the first observed result before changing the implementation.',
    [
      ['Which input challenges a seat limit?', 'Exactly one beyond capacity', 'Only one passenger'],
      ['What should be written before the fix?', 'Failing expectation', 'Success claim'],
      ['A rule now permits up to 12 seats. Type the smallest positive count that must fail.', '13'],
      ['Should the former passing case still run?', 'Yes', 'No'],
      [
        'Which comparison demonstrates improvement?',
        'Same input before and after',
        'Two unrelated examples',
      ],
      [
        'A new rule broke a different route. What was missing?',
        'A regression check',
        'Another screenshot',
      ],
      ['Which evidence supports a trade-off?', 'Observed effect and cost', 'A feature count'],
    ],
  ),
  lesson(
    'handoff',
    'Rebuild and demonstrate',
    'Write a README with purpose, distinctiveness, file roles, dependencies, setup, tests and limitations. Verify a clean start before a private demonstration.',
    [
      ['What proves the setup is reproducible?', 'Fresh environment', 'The author’s running tab'],
      ['Which file commonly pins Python dependencies?', 'requirements.txt', 'A browser cookie'],
      [
        'Type the Markdown filename requested for the project overview, including the extension.',
        'README.md',
      ],
      ['Does the browser prototype count as executed Django?', 'No', 'Yes'],
      ['What should a second reader reproduce?', 'A saved edit after reopening', 'Only installation'],
      [
        'A demo works only with the author’s database. What is missing?',
        'Setup and sample data',
        'More screenshots',
      ],
      [
        'What should a handover disclose?',
        'A known limitation and evidence',
        'An unsupported guarantee',
      ],
    ],
  ),
]
