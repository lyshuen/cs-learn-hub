import { p, q, study, table } from './model'
const list = "SELECT id,minute FROM trips WHERE pier='E' ORDER BY minute,id"
const index = 'CREATE INDEX departures ON trips(pier,minute);'
const tripFile = {
  tables: [
    table(
      'piers',
      ['code TEXT PRIMARY KEY', 'name TEXT'],
      [
        ['E', 'East'],
        ['W', 'West'],
      ],
    ),
    table(
      'trips',
      [
        'id INTEGER PRIMARY KEY',
        'pier TEXT REFERENCES piers(code)',
        'minute INTEGER',
        'seats INTEGER CHECK(seats>=0)',
      ],
      [
        [1, 'E', 40, 1],
        [2, 'W', 15, 3],
        [3, 'E', 25, 2],
        [4, 'E', 40, 2],
      ],
    ),
  ],
  change: "INSERT INTO trips VALUES(5,'W',50,2),(6,'E',15,0);",
}
const lobby = {
  note: 'Each trip leaves at minute past the hour. The supplied index departures covers pier then minute. Use EXPLAIN QUERY PLAN before the SELECT to inspect access.',
  file: { ...tripFile, setup: index },
}
const workload = { table: 'trips', budget: 1, queries: [list] }
const departure = 'List East (E) trip id and minute by minute then id, ascending.'
const race = [
  'A reads one seat on trip 1.',
  'B reads the same remaining seat.',
  'A obtains the write turn and reserves it.',
  'B must wait or retry while A holds the write turn.',
  'After A commits, B checks again. No seat remains.',
]
const office = {
  note: 'Trip 1 has one seat. Step through two requests in a simplified model. The SQL runs on one SQLite connection. This timeline cannot establish live lock behaviour.',
  trace: race,
  file: { ...tripFile, change: tripFile.change + 'UPDATE trips SET seats=0 WHERE id=1;' },
}
const guarded = 'UPDATE trips SET seats=seats-1 WHERE id=1 AND seats>0;'
export const optimizing = [
  study(
    'equivalent',
    'Check before tuning',
    'Do two faster-looking queries return the same trips?',
    'scans',
    lobby,
    'Compare the results on more than one dataset. Then inspect a plan to see how SQLite obtains those results.',
    [
      p(
        'Does an index on pier change which rows should qualify?',
        'No',
        'Yes',
        'An access path must preserve the answer.',
      ),
      q(
        departure,
        list,
        'An explicit tie-break gives a reproducible list.',
        { ordered: true },
        "SELECT id,minute FROM trips WHERE pier='E'",
      ),
      q(
        'Inspect the plan of that East list. Use EXPLAIN QUERY PLAN with the same projection and ordering.',
        `EXPLAIN QUERY PLAN ${list}`,
        'The checker compares the underlying result too. Look for a search using departures.',
        { plan: true, ordered: true },
      ),
      p(
        'Can two queries with the same plan return different trips?',
        'Yes, their bound values can differ',
        'No, the plan proves equality',
        'Two different piers can use the same index.',
      ),
      p(
        'Which evidence identifies a separate sort?',
        'USE TEMP B-TREE FOR ORDER BY',
        'The number of rows returned',
        'Sorting is a plan operation.',
      ),
      p(
        'Why is one stopwatch result insufficient?',
        'Caching and workload vary',
        'Elapsed time fixes correctness',
        'A small timing difference does not prove a better strategy.',
      ),
      q(
        'Show the id of the earliest West trip. Break ties by lowest id.',
        "SELECT id FROM trips WHERE pier='W' ORDER BY minute,id LIMIT 1",
        'The same ordered access serves another pier.',
        { ordered: true },
      ),
    ],
  ),
  study(
    'join-plan',
    'Trace the access paths',
    'Which side of the join needs the ordered lookup?',
    'equivalent',
    lobby,
    'Associate each access step with a table. Equality on the first index column can expose the order of the next.',
    [
      p('Which table owns departures?', 'trips', 'piers', 'The index declaration names trips.'),
      q(
        'Join trips to piers. Show trip id and pier name for East trips.',
        "SELECT t.id,p.name FROM trips t JOIN piers p ON p.code=t.pier WHERE t.pier='E'",
        'Read the names through their declared codes.',
        {},
        'SELECT * FROM trips t JOIN piers p ON p.code=t.pier',
      ),
      q(
        'Show the plan for trip id and pier name, joined by code, filtered to W on trips and ordered by minute.',
        "EXPLAIN QUERY PLAN SELECT t.id,p.name FROM trips t JOIN piers p ON p.code=t.pier WHERE t.pier='W' ORDER BY t.minute",
        'Trace the code lookup on piers and the ordered range on trips.',
        { plan: true, ordered: true },
      ),
      p(
        'Can pier,minute guarantee global minute order without fixing pier?',
        'No',
        'Yes',
        'Each pier has its own time sequence.',
      ),
      p(
        'Which key order suits an exact minute followed by sorted pier?',
        'minute then pier',
        'pier then minute',
        'Put the equality field first.',
      ),
      p(
        'An index covers only trips. Does it also store the pier name?',
        'No, names live in piers',
        'Yes, foreign keys copy names',
        'Follow the code to the other table.',
      ),
      q(
        'Return each pier name and the earliest minute there.',
        'SELECT p.name,MIN(t.minute) FROM piers p JOIN trips t ON p.code=t.pier GROUP BY p.code',
        'Group by pier identity before summarising.',
      ),
    ],
  ),
  study(
    'budget',
    'Spend two indexes',
    'Which index can serve two requests without another write cost?',
    'join-plan',
    {
      note: 'The desk needs the East departure list and all ids at minute 40. At most two explicit indexes. Run SQL displays the plans. The storage figures below are illustrative page counts.',
      trace: [
        'Before deletion · 80 pages in file, 0 free',
        'After deletion · 80 pages in file, 20 reusable',
        'After a separate rebuild · 60 pages in file, 0 free',
      ],
      file: tripFile,
    },
    'An index costs space and maintenance. Reusable pages inside a database need not shrink its file.',
    [
      p(
        'How many pages remain in the file immediately after the illustrated deletion?',
        '80',
        '60',
        'Freed pages are available for reuse inside the file.',
      ),
      q(
        'Create one index for East trips sorted by minute then id.',
        index,
        'The row identifier breaks ties in an ordinary SQLite index here.',
        { workload, inspect: list },
      ),
      q(
        'Index both requests within the budget. Serve trips by pier ordered by minute then id and ids by exact minute. Keep all data.',
        `${index}CREATE INDEX by_time ON trips(minute);`,
        'One leading key per lookup supports two different filters.',
        {
          workload: { ...workload, budget: 2, queries: [list, 'SELECT id FROM trips WHERE minute=40'] },
          inspect: `${list}; SELECT id FROM trips WHERE minute=40; SELECT * FROM trips`,
        },
      ),
      p(
        'Which new index is usually redundant alongside (pier,minute)?',
        '(pier)',
        '(minute)',
        'The leftmost prefix already supports pier.',
      ),
      p(
        'A write-heavy desk drops the minute search. Which change reduces maintenance?',
        'Drop the unused minute-only index',
        'Add another covering index',
        'Every extra index needs updates as rows change.',
      ),
      p(
        'Why can the file still be 80 pages after a delete?',
        'Free space stays inside the file',
        'The delete must have failed',
        'A separate reclamation action may shrink the file.',
      ),
      q(
        'Add one index for exact minute followed by pier order.',
        'CREATE INDEX gates ON trips(minute,pier);',
        'Reverse the composite key for a different workload.',
        {
          workload: { ...workload, queries: ['SELECT pier FROM trips WHERE minute=40 ORDER BY pier'] },
          inspect: 'SELECT * FROM trips',
        },
      ),
    ],
  ),
  study(
    'contention',
    'The last seat',
    'When does the second request become stale?',
    'handoff',
    office,
    'Check availability at the write. A stale reader must retry against current state before promising a seat.',
    [
      p(
        'Both desks see one seat. How many seats are available in total?',
        'One',
        'Two',
        'Both observations describe the same inventory.',
      ),
      q(
        'Show seats left on trip 1.',
        'SELECT seats FROM trips WHERE id=1',
        'This value describes one moment only.',
        {},
        'SELECT * FROM trips',
      ),
      q(
        'Use one UPDATE to reserve a seat on trip 1 only if available. A full trip must match zero rows. The checker repeats your update. Never oversell.',
        guarded,
        'The second conditional update matches zero rows.',
        { repeat: true, matchUpdates: true, inspect: 'SELECT * FROM trips' },
        '',
        p(
          'At which event must B reconsider?',
          'After A takes the write turn',
          'Only after issuing another ticket',
          'B must wait or retry and observe the new seat count.',
        ),
      ),
      p(
        'A rolls back before B retries. How many seats remain?',
        'One remains',
        'None remain',
        'A discarded its update.',
      ),
      p(
        'Which step proves B saw stale information?',
        'The later read finds zero',
        'The two first reads agree',
        'Fresh state contradicts the earlier plan.',
      ),
      p(
        'The number stays zero after two absolute assignments. Does that prove one sale?',
        'No, both clerks might have issued tickets',
        'Yes, the count never went negative',
        'The service must check whether its guarded update matched.',
      ),
      q(
        'List all trip ids still able to take two people.',
        'SELECT id FROM trips WHERE seats>=2',
        'Choose the bound appropriate to the group size.',
      ),
    ],
  ),
  study(
    'office',
    'Reopen the ticket office',
    'What can a failed reservation tell us about atomicity?',
    'budget contention',
    office,
    'Inspect the state before rollback and again after it. One connection can demonstrate rollback but cannot observe waiting writers.',
    [
      p(
        'Which result should a failed reservation leave?',
        'The original seat count',
        'One fewer seat',
        'A rollback discards the tentative change.',
      ),
      q(
        'Begin a transaction, reduce trip 1 by one and roll it back.',
        `BEGIN;${guarded}ROLLBACK;`,
        'The checker inspects the intermediate state.',
        { transaction: 'ROLLBACK', inspect: 'SELECT id,seats FROM trips' },
        'BEGIN; ROLLBACK;',
      ),
      q(
        'Create one index for East departures ordered by minute then id. Use two conditional UPDATEs in a transaction for trip 1. A full trip must match zero rows. Roll back. Leave all trip data unchanged. Show the plan with Run SQL.',
        `${index}BEGIN;${guarded}${guarded}ROLLBACK;`,
        'The checker compares the tentative state and restored report, and checks the plan independently.',
        {
          workload,
          terms: ['BEGIN', 'UPDATE', 'UPDATE', 'ROLLBACK'],
          inspect: `${list}; SELECT * FROM trips`,
          during: 'SELECT id,seats FROM trips',
          matchUpdates: true,
        },
        '',
        p(
          'Which observation still needs another connection?',
          'Whether another writer must wait',
          'Whether rollback restores a value',
          'A scripted timeline illustrates one possible ordering.',
        ),
      ),
      p(
        'Trip 1 has no available seats. Should the departure disappear?',
        'No, departures include full trips',
        'Yes, remove the trip',
        'An inventory change does not cancel a departure.',
      ),
      p(
        'Which observation demonstrates the undo?',
        'One seat, then zero, then one again',
        'Only the final one',
        'A final value alone cannot distinguish no change from rollback.',
      ),
      p(
        'A clerk sells on a stale read. What was skipped?',
        'Rechecking availability when writing',
        'Creating a time index',
        'An index changes lookup cost, not booking authority.',
      ),
      q(
        'Commit a one-seat reservation on trip 3. Preserve every other trip.',
        'BEGIN;UPDATE trips SET seats=seats-1 WHERE id=3 AND seats>0;COMMIT;',
        'A committed update survives its transaction.',
        { transaction: 'COMMIT', inspect: 'SELECT * FROM trips' },
      ),
    ],
  ),
]
