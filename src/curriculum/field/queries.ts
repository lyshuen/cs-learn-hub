import { table, lead, type Rules, type FileData } from '../../engine/sql/model'
import { worker } from '../../engine/sql/client'
import type { Feedback } from '../../engine/types'
import { editable, field, type Station } from './model'

const stations = table(
  'stations',
  ['id INTEGER PRIMARY KEY', 'name TEXT'],
  [
    [1, 'East'],
    [2, 'West'],
    [3, 'Bay'],
    [4, 'West'],
  ],
)
const readings: FileData = {
  tables: [
    stations,
    table(
      'samples',
      ['id INTEGER PRIMARY KEY', 'station_id INTEGER REFERENCES stations(id)', 'score INTEGER'],
      [
        [1, 1, 8],
        [2, 1, 9],
        [3, 2, null],
        [4, 3, 9],
        [5, 1, 4],
      ],
    ),
  ],
  change: 'INSERT INTO samples VALUES (6,2,12),(7,3,10),(8,4,NULL),(9,2,12);',
}
function sql(
  title: string,
  prompt: string,
  example: string,
  why: string,
  rules: Rules = {},
  file = readings,
  starter = 'SELECT ',
): Station {
  const hint = `${why.split('.')[0]}.`
  const check = lead('exercise', title, prompt, starter, example, hint, why, why, rules)
  return {
    title,
    prompt,
    why,
    guide: why,
    work: { kind: 'sql', file },
    exercise: {
      starter,
      example,
      valid: editable,
      live: {
        worker,
        request: (sql) => ({ file, lead: check, sql, check: true }),
        feedback: (r) => r as Feedback,
      },
    },
  }
}
const ordered = { ordered: true }
export const queries = field(
  [
    '7',
    'sql-filter',
    'rank',
    'Rank incomplete records',
    'Who ties for first when a reading is missing?',
    'Use IS NULL for missing values. ORDER BY can break ties with another column. MAX ignores NULL scores.',
    'LIMIT 1 always reports everyone in first place.',
  ],
  [
    sql(
      'Start with a column',
      'List all known scores, including repeats.',
      'SELECT score FROM samples WHERE score IS NOT NULL',
      'Use IS NOT NULL to keep recorded numbers.',
    ),
    sql(
      'Stable order',
      'List sample id and score, highest known score first. Break ties by smaller id. Exclude unknown scores.',
      'SELECT id,score FROM samples WHERE score IS NOT NULL ORDER BY score DESC,id',
      'A second order key distinguishes equal values.',
      ordered,
    ),
    sql(
      'Every leader',
      'Return the IDs of all samples tied at the largest known score in ascending ID order.',
      'SELECT id FROM samples WHERE score=(SELECT MAX(score) FROM samples) ORDER BY id',
      'Use a nested MAX to compare every row with the same threshold.',
      ordered,
    ),
    sql(
      'No reading',
      'Find sample IDs with missing scores.',
      'SELECT id FROM samples WHERE score IS NULL',
      'Use IS NULL instead of equality.',
    ),
    sql(
      'Two counts',
      'Return one row with total samples then number of known scores.',
      'SELECT COUNT(*),COUNT(score) FROM samples',
      'COUNT of a column ignores its nulls.',
    ),
    sql(
      'Known levels',
      'Show each distinct known score once, lowest first.',
      'SELECT DISTINCT score FROM samples WHERE score IS NOT NULL ORDER BY score',
      'DISTINCT applies to the whole selected row.',
      ordered,
    ),
    sql(
      'Second level',
      'Return the second largest distinct known score.',
      'SELECT DISTINCT score FROM samples WHERE score IS NOT NULL ORDER BY score DESC LIMIT 1 OFFSET 1',
      'Skip one distinct level using OFFSET.',
      ordered,
    ),
  ],
)
export const matchups = field(
  [
    '7',
    'sql-join',
    'membership',
    'Count stations once',
    'When does an extra match inflate the count?',
    'IN tests membership once per outer row. A join emits every match. Group or deduplicate by station ID even when names repeat.',
    'Each station name identifies exactly one joined row.',
  ],
  [
    sql(
      'Membership',
      'Use IN with a subquery to list station IDs with any samples.',
      'SELECT id FROM stations WHERE id IN (SELECT station_id FROM samples)',
      'Select station_id inside the subquery.',
      { terms: ['IN', 'SELECT'] },
    ),
    sql(
      'One per match',
      'Use a join to list station name and sample id for each sample.',
      'SELECT name,samples.id FROM stations JOIN samples ON samples.station_id=stations.id',
      'Join the foreign key to the station id.',
      { terms: ['JOIN'] },
    ),
    sql(
      'Repeat visitors',
      'Join the tables and count distinct stations with a score of 8 or higher. Return one number.',
      'SELECT COUNT(DISTINCT stations.id) FROM stations JOIN samples ON stations.id=station_id WHERE score>=8',
      'Count distinct station IDs after filtering.',
      { terms: ['JOIN'] },
    ),
    sql(
      'No samples',
      'Return station IDs with no matching sample.',
      'SELECT id FROM stations WHERE NOT EXISTS (SELECT 1 FROM samples WHERE station_id=stations.id)',
      'A correlated subquery can test for absence.',
    ),
    sql(
      'Include silence',
      'Show every station ID and its sample count, including zero.',
      'SELECT stations.id,COUNT(samples.id) FROM stations LEFT JOIN samples ON station_id=stations.id GROUP BY stations.id',
      'A left join supplies NULL where no sample exists. Count only sample IDs.',
    ),
    sql(
      'Two or more',
      'Return station IDs having at least two samples.',
      'SELECT station_id FROM samples GROUP BY station_id HAVING COUNT(*)>=2',
      'HAVING filters groups after counting.',
    ),
    sql(
      'Same name',
      'Return each repeated station name and its station count.',
      'SELECT name,COUNT(*) FROM stations GROUP BY name HAVING COUNT(*)>1',
      'The station table alone answers this question.',
    ),
  ],
)
export const relation = sql(
  'Protect a link',
  'Create visits with integer primary key id and a required integer station_id referring to stations(id).',
  'CREATE TABLE visits(id INTEGER PRIMARY KEY, station_id INTEGER NOT NULL REFERENCES stations(id))',
  'Use NOT NULL as well as REFERENCES. A missing key and a dangling key are different errors.',
  {
    inspect: 'SELECT id,station_id FROM visits',
    probes: [
      { sql: 'INSERT INTO visits VALUES(1,1),(2,1)', reason: 'Allow two visits at one station.' },
      { sql: 'INSERT INTO visits VALUES(1,2)', rejects: true, reason: 'Reject duplicate IDs.' },
      { sql: 'INSERT INTO visits VALUES(3,NULL)', rejects: true, reason: 'Require a station.' },
      { sql: 'INSERT INTO visits VALUES(4,99)', rejects: true, reason: 'Reject unknown stations.' },
    ],
  },
  { tables: [stations], change: "INSERT INTO stations VALUES(5,'New')" },
  'CREATE TABLE visits (\n\n);',
)
export const write = sql(
  'Bind the new name',
  'Change only station 2. Use :value for the new name. The first run supplies O’Brien and the second uses another name.',
  'UPDATE stations SET name=:value WHERE id=2',
  'Bind :value without quotes and filter on id.',
  {
    inspect: 'SELECT * FROM stations ORDER BY id',
    bind: ['O’Brien', "River's End"],
    terms: ['UPDATE', 'WHERE'],
  },
  readings,
  'UPDATE stations SET ',
)
export const plan = sql(
  'From scan to search',
  'The initial plan for SELECT * FROM samples WHERE score=9 is a scan. Create a single index score_idx on score and run to compare the plan.',
  'CREATE INDEX score_idx ON samples(score)',
  'Index the predicate column. The new structure must also be updated during writes.',
  {
    inspect: 'EXPLAIN QUERY PLAN SELECT * FROM samples WHERE score=9',
    terms: ['CREATE', 'INDEX', 'SCORE_IDX', 'SCORE'],
  },
  readings,
  'CREATE INDEX ',
)
export const rollback = sql(
  'Interrupted sale',
  'Begin an immediate transaction. Decrement seats for trip 1 only if positive, then roll back. The second run starts at zero.',
  'BEGIN IMMEDIATE; UPDATE trips SET seats=seats-1 WHERE id=1 AND seats>0; ROLLBACK;',
  'Use a conditional UPDATE between BEGIN IMMEDIATE and ROLLBACK. We check pending and restored counts.',
  { transaction: 'ROLLBACK', terms: ['IMMEDIATE'], inspect: 'SELECT * FROM trips ORDER BY id' },
  {
    tables: [
      table(
        'trips',
        ['id INTEGER PRIMARY KEY', 'seats INTEGER'],
        [
          [1, 1],
          [2, 4],
        ],
      ),
    ],
    change: 'UPDATE trips SET seats=0 WHERE id=1',
  },
  'BEGIN IMMEDIATE;\n',
)
