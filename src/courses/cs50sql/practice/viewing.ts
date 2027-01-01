import { study, table, p, q } from './model'
const data = {
  note: 'A harbour district can have several moorings. Only active moorings belong on a public notice. Contact is private. 1 means active.',
  diagram: ['zones.id → berths.zone'],
  file: {
    tables: [
      table(
        'zones',
        ['id INTEGER PRIMARY KEY', 'district TEXT'],
        [
          [1, 'Bay'],
          [2, 'Hill'],
        ],
      ),
      table(
        'berths',
        [
          'id INTEGER PRIMARY KEY',
          'zone INTEGER NOT NULL REFERENCES zones(id)',
          'contact TEXT',
          'active INTEGER',
        ],
        [
          [1, 1, 'Ari', 1],
          [2, 2, 'Sol', 1],
          [3, 1, 'Lee', 0],
          [4, 1, 'Tu', 1],
        ],
      ),
    ],
    change: "INSERT INTO berths VALUES(5,2,'Bea',1),(6,2,'Eli',0);",
  },
}
const rows = 'SELECT b.id,z.district FROM berths b JOIN zones z ON z.id=b.zone WHERE active=1'
const board = `CREATE VIEW board AS ${rows};`
const totals = 'CREATE VIEW counts AS SELECT district,COUNT(*) AS total FROM board GROUP BY district;'
const withdraw =
  'CREATE TRIGGER retire INSTEAD OF DELETE ON board BEGIN UPDATE berths SET active=0 WHERE id=OLD.id; END;'
const summary = 'SELECT * FROM board; SELECT * FROM counts; SELECT * FROM berths;'
const bye = 'DELETE FROM board WHERE id=1;'
const live = {
  ...data,
  file: { ...data.file, setup: board },
  note: `${data.note} Existing view board(id,district) lists active moorings.`,
}
export const viewing = [
  study(
    'bulletin',
    'Name the bulletin',
    'What happens to a view when its source changes?',
    'views',
    data,
    'A view names a stored query. Explicit column names give its readers a stable interface.',
    [
      p(
        'If berth 3 reopens, does an ordinary active view need rebuilding?',
        'No',
        'Yes',
        'The next query reads the updated base rows.',
      ),
      q(
        'Return berth id and district for active records only.',
        rows,
        'Join on the zone key. Filter on active.',
        {},
        'SELECT * FROM berths',
      ),
      q(
        'Create board(id,district) for all active moorings. It must follow later changes.',
        board,
        'The join is stored as a query, preserving the public headings.',
        {
          names: true,
          terms: ['VIEW'],
          inspect: 'SELECT * FROM board',
          probes: [
            {
              sql: "UPDATE zones SET district='Dune' WHERE id=1; UPDATE berths SET active=1 WHERE id=3",
              reason: 'Reopening should change the live view.',
            },
          ],
        },
      ),
      p(
        'A mooring moves from zone 1 to 2. What should the next lookup show?',
        'Hill',
        'Bay',
        'The join follows its new zone.',
      ),
      p(
        'Which operation freezes the current rows?',
        'CREATE TABLE AS SELECT',
        'CREATE VIEW',
        'A new table stores a separate snapshot.',
      ),
      p(
        'Why is SELECT * a poor public interface?',
        'It can expose new columns',
        'It permanently hides columns',
        'List the intended fields explicitly.',
      ),
      q(
        'Create history(id,district) showing inactive moorings only.',
        `CREATE VIEW history AS ${rows.replace('active=1', 'active=0')}`,
        'Invert the visibility rule, keeping the join.',
        { names: true, inspect: 'SELECT * FROM history', terms: ['VIEW'] },
      ),
    ],
  ),
  study(
    'district',
    'Separate the districts',
    'Can a short public list replace access controls?',
    'bulletin',
    live,
    'Views limit the columns and rows in their own result. The underlying table needs separate access controls.',
    [
      p(
        'A reader can query berths directly. Can board hide contact from that reader?',
        'No',
        'Yes',
        'The reader can still use the source.',
      ),
      q(
        'Show the active ids for Bay using board.',
        "SELECT id FROM board WHERE district='Bay'",
        'Select the permitted field after filtering.',
        {},
        'SELECT * FROM board',
      ),
      q(
        'Create bay_list and hill_list from board. Each exposes only id for its district.',
        "CREATE VIEW bay_list AS SELECT id FROM board WHERE district='Bay';CREATE VIEW hill_list AS SELECT id FROM board WHERE district='Hill'",
        'Separate predicates partition the public view.',
        {
          names: true,
          inspect: 'SELECT * FROM bay_list;SELECT * FROM hill_list',
          terms: ['VIEW', 'VIEW'],
          probes: [
            {
              sql: 'UPDATE berths SET zone=2 WHERE id=1',
              reason: 'Reassigning a mooring changes its list.',
            },
          ],
        },
        '',
        p(
          'Who can still retrieve a contact?',
          'A user with direct source access',
          'Only readers of the short list',
          'Projection alone makes no change to a source permission.',
        ),
      ),
      p(
        'Should an inactive Hill row appear on either list?',
        'Neither',
        'Only Hill',
        'Visibility applies before district filtering.',
      ),
      p(
        'Which column selects the district on board?',
        'district',
        'zone',
        'The view exposes a district name instead of the numeric zone.',
      ),
      p(
        'Why avoid returning contact under an alias?',
        'The value still appears',
        'The alias discards the value',
        'Renaming does not redact data.',
      ),
      q(
        'Report each represented district once without berth ids.',
        'SELECT DISTINCT district FROM board',
        'The projection drops detail and DISTINCT removes repeats.',
      ),
    ],
  ),
  study(
    'temporary',
    'Two reports, one session',
    'How long must the shared result remain available?',
    'brief district',
    live,
    'A CTE belongs to one statement. A temporary view remains available across statements on its connection.',
    [
      p(
        'Can a second SELECT use a previous statement’s CTE?',
        'No',
        'Yes',
        'Its name goes out of scope at the end of that statement.',
      ),
      q(
        'Use a CTE named active_now for board. Return the total count.',
        'WITH active_now AS (SELECT * FROM board) SELECT COUNT(*) FROM active_now',
        'The outer statement consumes the named query.',
        { terms: ['WITH'] },
        'WITH active_now AS (SELECT * FROM board) SELECT * FROM active_now',
      ),
      q(
        'Create a temporary view today(id,district) over board for two reports in one connection.',
        'CREATE TEMP VIEW today AS SELECT id,district FROM board',
        'Both reports can refer to the temporary name in this connection.',
        {
          names: true,
          inspect:
            "SELECT id FROM today;SELECT district,count(*) FROM today GROUP BY district;SELECT name FROM sqlite_temp_schema WHERE type='view' AND name='today'",
          terms: ['VIEW'],
        },
      ),
      p(
        'Another Run SQL starts a fresh file. Is today still there?',
        'No',
        'Yes',
        'A new run gets a fresh connection.',
      ),
      p(
        'For reuse on the next connection to a saved database, choose which object?',
        'A persistent view',
        'A CTE',
        'The schema can retain a persistent view.',
      ),
      p(
        'A CTE is repeated in two statements. Why might the definitions drift?',
        'They are separate copies',
        'SQLite links them by name',
        'A shared definition avoids two maintenance sites.',
      ),
      q(
        'Using a CTE, show only districts with more than one active berth. Return district.',
        'WITH tallies AS (SELECT district,COUNT(*) AS n FROM board GROUP BY district) SELECT district FROM tallies WHERE n>1',
        'Filter the aggregate in the outer query.',
        { terms: ['WITH'] },
      ),
    ],
  ),
  study(
    'withdraw',
    'Retire through a view',
    'Can removing a notice keep its history?',
    'temporary retire',
    live,
    'An INSTEAD OF trigger translates an operation on a view into a specific action on its base table.',
    [
      p(
        'Can an ordinary SQLite view be deleted from without a trigger?',
        'No',
        'Yes',
        'SQLite requires a write rule on a view.',
      ),
      q(
        'Find the ids hidden from board.',
        'SELECT id FROM berths EXCEPT SELECT id FROM board',
        'The difference reveals retired records.',
        {},
        'SELECT id FROM board',
      ),
      q(
        'Create a trigger so deleting a row of board retires that berth while keeping its complete record.',
        withdraw,
        'OLD.id identifies the visible row. Change its flag only.',
        {
          terms: ['TRIGGER', 'INSTEAD', 'DELETE'],
          inspect: 'SELECT * FROM board; SELECT * FROM berths',
          demo: bye,
          probes: [
            { sql: bye, reason: 'Handle a deletion through board.', snapshot: 'SELECT * FROM berths' },
            { sql: 'DELETE FROM board WHERE id=2', reason: 'Handle a second berth.' },
          ],
        },
      ),
      p(
        'Delete a hidden id through board. How many rows fire the trigger?',
        'Zero',
        'One',
        'There is no exposed row to delete.',
      ),
      p(
        'Which row image identifies a deletion?',
        'OLD',
        'NEW',
        'There is no replacement row in DELETE.',
      ),
      p(
        'A trigger deletes from berths. Which requirement fails?',
        'Retain history',
        'Hide the notice',
        'Disappearance alone does not prove retirement.',
      ),
      q(
        'Return each represented zone and the number of inactive berths, including zero.',
        'SELECT zone,SUM(active=0) FROM berths GROUP BY zone',
        'Count hidden rows from the actual source.',
      ),
    ],
  ),
  study(
    'restore',
    'Bring back a mooring',
    'Can one notice return without a second base row?',
    'withdraw',
    {
      ...live,
      note:
        live.note +
        ' The desk supplies an INSTEAD OF DELETE trigger. Restore through board by inserting the original id and district.',
      file: { ...data.file, setup: board + withdraw },
    },
    'Check the detailed list, totals and stored rows before and after a reversal. Reopen the existing identity.',
    [
      p('What is the current active Bay count?', 'Two', 'Three', 'Berth 3 is hidden.'),
      q(
        'Create a view counts(district,total) for districts present in board.',
        totals,
        'Group the current public rows.',
        { names: true, terms: ['VIEW'], inspect: 'SELECT * FROM counts' },
        'SELECT * FROM board',
      ),
      q(
        'Create counts(district,total) for active districts. Add an INSTEAD OF INSERT trigger to board that restores a retired berth by id. The checker withdraws and restores two notices.',
        totals +
          'CREATE TRIGGER reopen INSTEAD OF INSERT ON board BEGIN UPDATE berths SET active=1 WHERE id=NEW.id; END;',
        'The trigger targets the existing id. Both views read the same updated fact.',
        {
          names: true,
          inspect: summary,
          terms: ['TRIGGER'],
          demo: `${bye}INSERT INTO board VALUES(1,'Bay')`,
          probes: [
            { sql: bye, snapshot: summary, reason: 'The supplied retirement must still work.' },
            {
              sql: "INSERT INTO board VALUES(1,'Bay')",
              snapshot: summary,
              reason: 'Restore the original Bay record.',
            },
            {
              sql: "DELETE FROM board WHERE id=2;INSERT INTO board VALUES(2,'Hill')",
              reason: 'Handle Hill too.',
            },
          ],
        },
        '',
        p(
          'What protects source contact data?',
          'Restrict direct access to berths',
          'Rename contact in a view',
          'A public projection cannot revoke a separate source permission.',
        ),
      ),
      p(
        'How many base rows should id 1 have after restoration?',
        'Exactly one',
        'Two',
        'The retired record already exists.',
      ),
      p(
        'What happens to the active district total on restoration?',
        'It increases by one',
        'It stays reduced',
        'The view recomputes from active rows.',
      ),
      p(
        'A fixed counts table disagrees after edits. Why?',
        'It copied an earlier result',
        'It automatically refreshed',
        'A stored snapshot needs explicit refresh.',
      ),
      q(
        'Give district and the number of hidden moorings for districts with at least one hidden mooring.',
        'SELECT district,COUNT(*) FROM berths b JOIN zones z ON z.id=b.zone WHERE active=0 GROUP BY district',
        'Hidden entries require a query against the underlying records.',
      ),
    ],
  ),
]
