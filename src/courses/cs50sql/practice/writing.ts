import { p, q, study, table } from './model'
import { parseCsv } from './csv'
const csv =
  'line,job,site,qty\n1,02,"East, lamp",0\n2,03,Bell,\n3,04,Tower,bad\n4,02,"East, lamp",0\n5,05,Hill,4'
const intake = {
  note: 'Stage the log as text. Valid quantities are one ASCII digit, including zero. A repeated job is one observation. Keep the first valid line for each job.',
  csv,
  file: {
    tables: [table('raw', ['line TEXT', 'job TEXT', 'site TEXT', 'qty TEXT'], parseCsv(csv).rows)],
    change:
      "INSERT INTO raw VALUES('6','06','Pier','7'),('7','07','Jetty','?'),('8','05','Hill','4'),('9','09','Shed','');",
  },
}
const importSql =
  "INSERT OR IGNORE INTO jobs SELECT job,site,CAST(qty AS INTEGER) FROM raw WHERE qty GLOB '[0-9]' ORDER BY CAST(line AS INTEGER);"
const ready = {
  ...intake,
  file: {
    ...intake.file,
    setup:
      'CREATE TABLE jobs(job TEXT PRIMARY KEY,site TEXT NOT NULL,qty INTEGER NOT NULL CHECK(qty BETWEEN 0 AND 9));',
  },
}
const archive = {
  note: 'A job can be retired without losing its maintenance history. Flag 1 means active. The visits table refers to jobs by id.',
  diagram: ['jobs.id → visits.job'],
  file: {
    tables: [
      table(
        'jobs',
        ['id INTEGER PRIMARY KEY', 'site TEXT', 'active INTEGER'],
        [
          [1, 'West', 1],
          [2, 'East', 1],
          [3, 'Yard', 0],
        ],
      ),
      table(
        'visits',
        ['job INTEGER REFERENCES jobs(id)', 'day TEXT'],
        [
          [1, 'Tue'],
          [2, 'Wed'],
        ],
      ),
    ],
    change: "INSERT INTO jobs VALUES(4,'West',1);INSERT INTO visits VALUES(1,'Thu');",
  },
}
const ledger = {
  ...ready,
  note: `${ready.note} jobs starts empty. edits(job,old_qty,new_qty) records genuine quantity changes only.`,
  file: {
    ...ready.file,
    setup: `${ready.file.setup}CREATE TABLE edits(job TEXT,old_qty INTEGER,new_qty INTEGER);`,
  },
}
const trigger =
  'CREATE TRIGGER revised AFTER UPDATE OF qty ON jobs WHEN OLD.qty<>NEW.qty BEGIN INSERT INTO edits VALUES(OLD.job,OLD.qty,NEW.qty); END;'
const report = 'SELECT job,site,qty FROM jobs; SELECT * FROM edits;'
const event = "UPDATE jobs SET qty=CASE WHEN job='02' THEN 1 ELSE qty END;"
export const writing = [
  study(
    'stage',
    'Preview a lighthouse file',
    'How many fields are in a record with a quoted comma?',
    'repair',
    intake,
    'Read the header once. Quotes preserve commas inside one field. Keep identifiers as text.',
    [
      p(
        'How many fields does the first data record contain?',
        'Four',
        'Five',
        'East, lamp is a single quoted field.',
      ),
      q(
        'Show the original site and job text for line 1.',
        "SELECT site,job FROM raw WHERE line='1'",
        'The comma stays in the site and the zero stays in the job.',
        {},
        'SELECT * FROM raw',
      ),
      q(
        'Create staging with text columns job, site and qty. Copy all data rows, even incomplete and repeated ones.',
        'CREATE TABLE staging(job TEXT,site TEXT,qty TEXT); INSERT INTO staging SELECT job,site,qty FROM raw',
        'Preserve the evidence before filtering.',
        {
          inspect:
            "SELECT job,site,qty,typeof(job),typeof(qty) FROM staging; SELECT name,upper(type) FROM pragma_table_info('staging')",
          terms: ['CREATE', 'TABLE'],
        },
      ),
      p(
        'What is the width of the empty qty field on line 2?',
        'Zero characters',
        'One space',
        'An empty field still occupies a column.',
      ),
      p(
        'What should two consecutive quotes inside quoted text represent?',
        'One literal quote',
        'Another field',
        'CSV doubles an embedded quote.',
      ),
      p(
        'Why not cast job to a number?',
        'It would drop leading zeroes',
        'It would sort the rows',
        '02 and 2 can be different identifiers.',
      ),
      q(
        'Return line and site for fields containing a comma.',
        "SELECT line,site FROM raw WHERE site LIKE '%,%'",
        'The imported text still contains its original punctuation.',
      ),
    ],
  ),
  study(
    'rejects',
    'Account for rejected readings',
    'Can a bad reading become a plausible zero?',
    'stage',
    intake,
    'Validate the original text before converting. Keep a reason for every discarded row.',
    [
      p(
        "What does SQLite CAST('bad' AS INTEGER) give?",
        '0',
        'An error',
        'A cast alone can turn unusable text into a valid-looking zero.',
      ),
      q(
        'Return the lines with valid single digits.',
        "SELECT line FROM raw WHERE qty GLOB '[0-9]'",
        'One bracket class matches exactly one digit.',
        {},
        "SELECT line FROM raw WHERE qty<>''",
      ),
      q(
        "Return line and reason for every rejected reading. Use 'blank' for empty text and 'invalid' for other errors.",
        "SELECT line,CASE WHEN qty='' THEN 'blank' ELSE 'invalid' END FROM raw WHERE qty NOT GLOB '[0-9]'",
        'Retaining the line makes each exclusion traceable.',
      ),
      p('Is 0 a valid quantity?', 'Yes', 'No', 'Zero records a real observation.'),
      p(
        "Does '12' match GLOB '[0-9]'?",
        'No, it has two characters',
        'Yes, both are digits',
        'The pattern matches the entire field.',
      ),
      p(
        'A report excludes every zero. Which line proves that wrong?',
        'Line 1',
        'Line 3',
        'The first line contains a genuine zero.',
      ),
      q(
        'Show the count and sum of valid quantities before removing repeats.',
        "SELECT COUNT(*),SUM(CAST(qty AS INTEGER)) FROM raw WHERE qty GLOB '[0-9]'",
        'A repeated zero changes the count even if the sum stays fixed.',
      ),
    ],
  ),
  study(
    'replay',
    'Replay a clean import',
    'How can yesterday’s file arrive twice safely?',
    'rejects',
    ready,
    'Use a unique job key. Replaying an import should preserve accepted entries and avoid duplicate rows.',
    [
      p(
        'How many distinct valid jobs appear here?',
        'Two',
        'Three',
        '02 is repeated. 05 is the other valid job.',
      ),
      q(
        'Report job and count for repeated valid jobs.',
        "SELECT job,COUNT(*) FROM raw WHERE qty GLOB '[0-9]' GROUP BY job HAVING COUNT(*)>1",
        'Find duplicates before deciding which record represents the event.',
        {},
        'SELECT job FROM raw',
      ),
      q(
        'Load valid records into jobs once. The checker runs your import twice. Preserve every original raw record.',
        importSql,
        'The primary key prevents a replay from adding another job.',
        { inspect: 'SELECT job,site,qty FROM jobs;SELECT * FROM raw', repeat: true },
      ),
      p(
        'The same job is resent unchanged. How many new jobs?',
        'Zero',
        'One',
        'The key identifies an event rather than a file line.',
      ),
      p(
        'Which record makes the first job a repeat?',
        'Line 4',
        'Line 5',
        'Line 4 repeats the key on line 1.',
      ),
      p(
        'DISTINCT on every raw column misses a duplicate. Why?',
        'Line numbers differ',
        'Quantities match',
        'A unique line number makes the entire row distinct.',
      ),
      q(
        'Return three counts in order. Count distinct valid jobs, rejected readings and extra valid copies.',
        "WITH a AS (SELECT CASE WHEN qty GLOB '[0-9]' THEN job END j FROM raw) SELECT COUNT(DISTINCT j),COUNT(*)-COUNT(j),COUNT(j)-COUNT(DISTINCT j) FROM a",
        'Accepted, rejected and repeated rows account for the full file.',
      ),
    ],
  ),
  study(
    'retire',
    'Retain the visit history',
    'What remains after a job is retired?',
    'audit',
    archive,
    'A retirement changes visibility while preserving the identity that earlier visits reference.',
    [
      p(
        'Will deleting job 1 succeed with these foreign keys enabled?',
        'No',
        'Yes',
        'A visit still depends on job 1.',
      ),
      q(
        'Return active job ids.',
        'SELECT id FROM jobs WHERE active=1',
        'Retired jobs remain in the source.',
        {},
        'SELECT id FROM jobs',
      ),
      q(
        'Retire job 1 and correct the site of job 2 to Bay. Preserve all visits and other jobs.',
        "UPDATE jobs SET active=0 WHERE id=1;UPDATE jobs SET site='Bay' WHERE id=2",
        'Target changes by identifier rather than a shared name.',
        { inspect: 'SELECT * FROM jobs; SELECT * FROM visits' },
      ),
      p(
        'Can job 1 still be found by a history query?',
        'Yes',
        'No',
        'A retirement leaves its row in place.',
      ),
      p(
        'Which operation fixes a spelling without changing identity?',
        'Update site',
        'Delete then assign a fresh id',
        'A correction belongs to the same entity.',
      ),
      p(
        "Why is WHERE site='West' risky?",
        'Another job could share the site',
        'Sites cannot be filtered',
        'A name is not a unique job key.',
      ),
      q(
        'Return id and site of jobs without visits.',
        'SELECT id,site FROM jobs j WHERE NOT EXISTS(SELECT 1 FROM visits WHERE job=j.id)',
        'Check each identity against the visit log.',
      ),
    ],
  ),
  study(
    'maintenance',
    'Audit the second delivery',
    'How many changes did a batch update really make?',
    'replay retire',
    ledger,
    'Compare OLD and NEW for each affected row. A repeated assignment need not be a real correction.',
    [
      p(
        'Rewrite three quantities to themselves. How many genuine corrections?',
        'Zero',
        'Three',
        'Matching rows and changed values differ.',
      ),
      q(
        'Import the valid jobs once. Keep one row per job.',
        importSql,
        'Only checked rows reach jobs.',
        { inspect: 'SELECT * FROM jobs' },
        'INSERT INTO jobs SELECT job,site,qty FROM raw;',
      ),
      q(
        'Create an update trigger for edits, import valid jobs twice, then set job 02 to 1. Preserve raw. Keep just one copy per job. A repeated assignment must leave no trace.',
        trigger + importSql + importSql + event,
        'The duplicate import leaves no new rows. The batch logs the one different value.',
        {
          terms: ['TRIGGER', 'INSERT', 'INSERT', 'INSERT', 'UPDATE'],
          inspect: `${report}SELECT * FROM raw`,
          demo: event,
          probes: [
            { sql: event, reason: 'Repeat the same values safely.', snapshot: report },
            { sql: "UPDATE jobs SET qty=3 WHERE job='05'", reason: 'Audit a different job as well.' },
          ],
        },
      ),
      p(
        'An UPDATE matches two jobs but only one quantity differs. How many audit rows?',
        'One',
        'Two',
        'WHEN applies separately to each pair of values.',
      ),
      p(
        'What should the first correction record as old_qty?',
        '0',
        '1',
        'OLD is the state before the edit.',
      ),
      p(
        'An audit logs every matched row. What condition is missing?',
        'OLD.qty <> NEW.qty',
        'NEW.qty >= 0',
        'A range test cannot distinguish an unchanged value.',
      ),
      q(
        'Using raw alone, return the job and earliest numeric line for each valid job.',
        "SELECT job,MIN(CAST(line AS INTEGER)) FROM raw WHERE qty GLOB '[0-9]' GROUP BY job",
        'The earliest valid line establishes provenance.',
      ),
    ],
  ),
]
