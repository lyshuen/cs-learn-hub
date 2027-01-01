import { lesson } from './model'
export const history = [
  lesson(
    'diff',
    'Isolate a timetable fix',
    'A diff separates removed and added lines. Stage only the change promised to the reviewer.',
    [
      ['Which prefix marks added text?', '+', '-'],
      ['The clock and colour changed in one file. Stage by what?', 'Hunk', 'Whole directory'],
      ['Type the command to stage selected hunks of times.txt.', 'git add -p times.txt'],
      ['Does staging publish anything?', 'No', 'Yes'],
      ['Which diff shows the next commit?', 'git diff --cached', 'git diff'],
      ['A private note appears in the index. What should you unstage?', 'The note', 'The timetable'],
      ['Check the remaining unstaged edit.', 'git diff', 'git push'],
    ],
  ),
  lesson(
    'diverge',
    'Compare two histories',
    'Fetch updates remote-tracking references. Two commits with a common parent can contain independent changes.',
    [
      ['Local and origin both end at A. How many unique local commits?', '0', '1'],
      ['Refresh origin/main without merging.', 'git fetch', 'git pull'],
      ['Local A→B and remote A→C→D. Enter ahead,behind counts.', '1,2'],
      ['Only remote advanced. Which integration is possible?', 'Fast-forward', 'Mandatory conflict'],
      ['Find the common ancestor of A→B and A→C.', 'A', 'B'],
      ['A remote branch looks stale. What should precede comparison?', 'Fetch', 'Delete local work'],
      [
        'A rejected push follows a teammate’s commit. Next step?',
        'Inspect both histories',
        'Discard the teammate’s commit',
      ],
    ],
  ),
  lesson(
    'reconcile',
    'Reconcile a shared line',
    'Review both intentions before resolving a conflict. Stage the resolved file and test it before committing.',
    [
      [
        'One side fixes 09:10, another adds step-free access. Which facts survive?',
        'Both',
        'Only the newer edit',
      ],
      ['What marks an unresolved section?', 'Conflict markers', 'An ordinary blank line'],
      [
        'Replace “09:00 stairs” using the new time 09:10 and access label step-free. Enter the complete two-field row.',
        '09:10 step-free',
      ],
      ['Are different edits in one file always conflicting?', 'No', 'Yes'],
      ['Which comparison reveals a lost label?', 'Resolved text against both versions', 'File length'],
      ['A marker remains on screen. What was missed?', 'Manual resolution', 'Branch creation'],
      ['Stage the resolved file timetable.txt.', 'git add timetable.txt', 'git fetch timetable.txt'],
    ],
  ),
  lesson(
    'review',
    'Review and reverse',
    'A revert adds a compensating commit. Verify that unrelated later changes and accessibility corrections survive.',
    [
      ['A reviewer finds personal notes. What should happen?', 'Request changes', 'Approve immediately'],
      [
        'Which check proves the correction still fits?',
        'Test a narrow screen',
        'Read the commit subject',
      ],
      ['Type the command to undo published commit abc123 with a new commit.', 'git revert abc123'],
      ['Does reverting erase history?', 'No', 'Yes'],
      ['Time changed in B and label in C. Revert B. What survives?', 'C’s label', 'B’s time'],
      [
        'A revert conflicts. What must guide the resolution?',
        'Current intended behaviour',
        'Always older text',
      ],
      ['Where can a reviewer confirm the exact patch?', 'Files changed', 'Issue count'],
    ],
  ),
]
