import { lesson } from './model'
export const quality = [
  lesson(
    'red',
    'Reproduce a cancellation',
    'Run a test against a known defect before trusting a green result. Exercise the state after reopening.',
    [
      ['Which proves a test detects the bug?', 'It fails on the broken version', 'It always passes'],
      ['Where should a persistence check read from?', 'A fresh database read', 'A stale form'],
      ['Write a regression test', 'code'],
      ['Should an unrelated exception count as the intended failure?', 'No', 'Yes'],
      ['What makes a regression reproducible?', 'Small fixed input', 'Random live data'],
      ['A test passed without invoking the action. What was missing?', 'Exercise step', 'More comments'],
      ['Which behaviour should remain unchanged?', 'Other reservations', 'Only the selected row'],
    ],
  ),
  lesson(
    'isolate',
    'Reset test state',
    'Each test needs known starting data. A useful failure identifies the input and the two different results.',
    [
      ['Why recreate records for each test?', 'Avoid order dependence', 'Share previous edits'],
      ['Which unittest method runs before each test?', 'setUp', 'setUpClass only'],
      ['Type the unittest assertion method comparing expected and actual values.', 'assertEqual'],
      ['May reversing test order change the expected result?', 'No', 'Always'],
      ['Which failure is more useful?', 'Trip 8 expected closed, got open', 'Wrong'],
      ['A test only passes after another ran. Inspect what?', 'Shared state', 'Method spelling first'],
      ['Which clock is suitable for a cutoff test?', 'A fixed time', 'Current wall clock'],
    ],
  ),
  lesson(
    'client',
    'Check a server response',
    'Django’s test client can check status, redirects and persisted rows. It does not run browser JavaScript.',
    [
      ['What can the test client verify directly?', 'Redirect destination', 'Keyboard focus'],
      ['Which operation reloads a model from storage?', 'refresh_from_db', 'render'],
      ['Enter the Django assertion method that checks a redirect target.', 'assertRedirects'],
      ['Does a successful HTTP response prove a database edit?', 'No', 'Yes'],
      ['What should a duplicate unique membership violate?', 'Database constraint', 'CSS selector'],
      [
        'A missing-token test passed unexpectedly. Which client option turns on CSRF checks?',
        'enforce_csrf_checks',
        'follow',
      ],
      ['Which test exercises ownership?', 'Submit as another signed-in user', 'Submit twice as owner'],
    ],
  ),
  lesson(
    'browser',
    'Assert the visible result',
    'Browser tests interact through accessible controls and wait for an observable outcome. Separate the server assertion from the display assertion.',
    [
      ['Which test catches a broken click handler?', 'Browser test', 'Model test alone'],
      ['Locate the cancellation button by what?', 'Role and accessible name', 'Screen coordinates'],
      [
        'A cancellation vanishes after reopening. Type the browser page method to refresh the document.',
        'reload',
      ],
      ['Can a hidden success element prove a visible result?', 'No', 'Yes'],
      ['Which wait tracks the actual transition?', 'Wait for status text', 'Sleep a fixed second'],
      [
        'Storage says cancelled but the badge says active. Which layer failed?',
        'Rendering',
        'Database update',
      ],
      ['Which action also checks keyboard support?', 'Focus and press Enter', 'Inspect source only'],
    ],
  ),
  lesson(
    'workflow',
    'Gate a release',
    'A release depends on all required checks succeeding on the intended branch. Parallel checks need explicit dependency edges.',
    [
      ['Browser checks fail. What should release do?', 'Stay blocked', 'Proceed on a green server test'],
      ['Which GitHub Actions job key names prerequisites?', 'needs', 'runs-on'],
      [
        'Two jobs take 4 and 7 minutes in parallel. Deployment takes 2 after both. Enter total minutes with no queue.',
        '9',
      ],
      ['A required job was cancelled. Is that success?', 'No', 'Yes'],
      [
        'Which branch should be explicitly approved for a production rule?',
        'The release branch',
        'Every fork',
      ],
      ['Deployment started before tests finished. What is missing?', 'Dependency', 'Longer sleep'],
      [
        'What should the team inspect first after a failure?',
        'First failing step and log',
        'Only the release badge',
      ],
    ],
  ),
  lesson(
    'container',
    'Reproduce the environment',
    'A Dockerfile defines an image build. Run tests in a fresh container from the same image. Keep configuration outside the image.',
    [
      ['What does a running container start from?', 'Image', 'A test report'],
      ['Which Dockerfile instruction sets the base image?', 'FROM', 'EXPOSE'],
      ['Type the Dockerfile instruction used to execute an installation during build.', 'RUN'],
      ['Does exposing a port publish it on the host?', 'No', 'Yes'],
      [
        'Which improves caching for unchanged packages?',
        'Copy dependency files before app code',
        'Copy everything before every install',
      ],
      [
        'A new build installs different versions. What is missing?',
        'Pinned dependencies',
        'A second port',
      ],
      [
        'Which comparison isolates environment drift?',
        'Run the same tests in a clean image',
        'Reuse an edited container',
      ],
    ],
  ),
]
