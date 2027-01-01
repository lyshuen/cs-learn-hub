import { lesson } from './model'
export const interfaceLab = [
  lesson(
    'focus',
    'Move focus with the view',
    'Changing visible content inside one page does not automatically announce a new destination. Move focus to a useful heading.',
    [
      ['What should receive focus after opening details?', 'Details heading', 'Hidden list item'],
      ['Which attribute allows focus by script without adding a Tab stop?', 'tabindex="-1"', 'disabled'],
      ['Type the DOM method name that moves keyboard focus.', 'focus'],
      ['Should hidden controls remain reachable by Tab?', 'No', 'Yes'],
      ['What should a Back action restore?', 'The triggering row', 'A random button'],
      [
        'A screen reader still announces the old title. What else should change?',
        'Document title',
        'Only the background',
      ],
      ['Which feedback fits a small saved update?', 'A polite status', 'Move focus on each keystroke'],
    ],
  ),
  lesson(
    'history',
    'Make Back meaningful',
    'Record deliberate navigation in history. Restore state on popstate without adding another entry.',
    [
      ['Which method adds a history entry?', 'pushState', 'replaceState'],
      ['Which method corrects the current entry?', 'replaceState', 'pushState'],
      ['Type the browser event used to restore state after Back or Forward.', 'popstate'],
      ['Does calling pushState immediately fire popstate?', 'No', 'Yes'],
      ['Which URL can a visitor reopen to see route 7?', '/board/?route=7', '/board/ with memory only'],
      [
        'Back seems trapped. Which operation is repeated incorrectly?',
        'Pushing on restore',
        'Reading the selection',
      ],
      ['A saved route no longer exists. What should appear?', 'A clear fallback', 'A blank interface'],
    ],
  ),
  lesson(
    'pages',
    'Merge a second page',
    'Use stable ids to merge overlapping pages. Stop when the service supplies no next page.',
    [
      ['Pages [1,2] and [2,3] contain how many unique rows?', '3', '4'],
      ['What identifies the next batch?', 'Server cursor', 'Last visible colour'],
      ['Merge pages', 'code'],
      ['The last page has no cursor. Next action?', 'Stop loading', 'Fetch page one again'],
      ['Which identity survives an insertion above the viewport?', 'Journey id', 'Screen position'],
      [
        'New results replace old rows unexpectedly. What was lost?',
        'Previous page state',
        'The button label',
      ],
      ['Two rapid activations occur. What should be guarded?', 'The in-flight request', 'List styling'],
    ],
  ),
  lesson(
    'more',
    'Offer a reachable last row',
    'A load button gives keyboard users a predictable way to request more. An observer can call the same guarded loader.',
    [
      ['Which trigger works without scrolling?', 'Load more button', 'Scroll threshold alone'],
      ['Which API observes a sentinel entering the viewport?', 'IntersectionObserver', 'JSON.parse'],
      ['Three pages add 5, 5 and 2 distinct rows. Type the final count.', '12'],
      ['Should an observer keep loading after the last page?', 'No', 'Yes'],
      ['What should a polite announcement include?', 'How many rows were added', 'Every previous row'],
      ['Loading fails with focus on the button. Keep what reachable?', 'Retry', 'A hidden spinner'],
      [
        'Which behaviour avoids trapping a footer?',
        'A finite load control',
        'Endless automatic appends',
      ],
    ],
  ),
  lesson(
    'motion',
    'Respect reduced motion',
    'Communicate a state change through text. Use motion only as an enhancement and respect the visitor’s preference.',
    [
      ['A delay turns red. What else conveys it?', 'Minutes in text', 'A second colour'],
      [
        'Which CSS feature detects the motion preference?',
        'prefers-reduced-motion',
        'prefers-color-scheme',
      ],
      ['Type the media feature value for a visitor requesting less motion.', 'reduce'],
      ['Should reduced motion hide status updates?', 'No', 'Yes'],
      ['Which animation avoids changing layout dimensions?', 'Transform', 'Width'],
      [
        'A result only appears after animationend. What breaks when motion stops?',
        'The state update',
        'The font',
      ],
      ['With no animation, what must still work?', 'Immediate confirmation', 'Decorative movement'],
    ],
  ),
  lesson(
    'props',
    'Define component inputs',
    'A parent passes read-only props to its children. A child signals an action through a callback.',
    [
      [
        'Which component owns a list shared by two panels?',
        'Common parent',
        'Both children independently',
      ],
      ['What should a row receive for an action?', 'Callback', 'Permission to mutate parent data'],
      ['Type the React attribute that gives each mapped row stable identity.', 'key'],
      ['Is key available as an ordinary prop?', 'No', 'Yes'],
      ['Which prop communicates a delay?', 'Minutes', 'An unrelated array index'],
      [
        'A row directly changes a prop. What should replace it?',
        'Notify the parent',
        'Silently mutate again',
      ],
      [
        'Where can a pure component calculate display text?',
        'During rendering',
        'Only on a network call',
      ],
    ],
  ),
  lesson(
    'derive',
    'Derive the visible board',
    'Keep a single source of truth and derive filtered rows on each render. Use immutable updates and stable row keys.',
    [
      [
        'Which values need storing?',
        'All rows and selected route',
        'A second copy of every filtered list',
      ],
      [
        'After a change, how should a badge count update?',
        'Derive it from rows',
        'Increment in unrelated handlers',
      ],
      ['Filter the board', 'code'],
      ['What should no matching records show?', 'Empty message', 'Previous results'],
      ['Which update can React observe reliably?', 'A new array', 'Mutating the same array in place'],
      [
        'Two callbacks see stale state. Which setter helps?',
        'Functional update',
        'A captured initial value',
      ],
      [
        'What does Back need to restore to recompute the board?',
        'Selected route',
        'Copies of every badge',
      ],
    ],
  ),
]
