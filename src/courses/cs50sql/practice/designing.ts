import { p, q, study, table } from './model'
const repairs = {
  note: 'Each log entry is a repair visit. A yard has a current address. The address written on a signed repair slip is a historical fact.',
  diagram: ['yards.id → log.yard'],
  file: {
    tables: [
      table(
        'yards',
        ['id INTEGER PRIMARY KEY', 'address TEXT NOT NULL'],
        [
          [1, 'Bay'],
          [2, 'Hill'],
        ],
      ),
      table(
        'log',
        [
          'id INTEGER PRIMARY KEY',
          'yard INTEGER NOT NULL REFERENCES yards(id)',
          'tool TEXT',
          'slip TEXT',
        ],
        [
          [8, 1, 'Saw', 'Bay'],
          [9, 1, 'Saw', 'Old Bay'],
          [10, 2, 'Bit', 'Hill'],
        ],
      ),
    ],
    change: "INSERT INTO log VALUES(11,1,'Drill','Bay'),(12,2,'Bit','South');",
  },
}
const tools = {
  note: 'The brief calls for repeat loans. A new loan is identified by borrower, tool and day. Use ISO dates as text.',
  diagram: ['borrowers.id → loans.person', 'tools.id → loans.tool'],
  file: {
    tables: [
      table(
        'borrowers',
        ['id INTEGER PRIMARY KEY', 'name TEXT'],
        [
          [1, 'Ari'],
          [2, 'Sol'],
        ],
      ),
      table(
        'tools',
        ['id INTEGER PRIMARY KEY', 'name TEXT'],
        [
          [7, 'Saw'],
          [8, 'Level'],
        ],
      ),
    ],
    change: "INSERT INTO tools VALUES(9,'Plane');",
  },
}
const schema =
  'CREATE TABLE loans(person INTEGER NOT NULL REFERENCES borrowers(id),tool INTEGER NOT NULL REFERENCES tools(id),day TEXT NOT NULL,UNIQUE(person,tool,day));'
const visits =
  "INSERT INTO loans(person,tool,day) VALUES(1,7,'2026-05-01'),(1,7,'2026-05-02'),(2,7,'2026-05-01'),(1,8,'2026-05-01');"
const tests = [
  { sql: visits, reason: 'Allow the same pair on another day and independent borrowers and tools.' },
  ...[
    ['1,7', 'a repeated event'],
    ['1,87', 'an unknown tool'],
    ['90,7', 'an unknown borrower'],
    ['NULL,7', 'a missing borrower'],
    ['1,NULL', 'a missing tool'],
  ].map(([values, bad]) => ({
    sql: `INSERT INTO loans(person,tool,day) VALUES(${values},'2026-05-01')`,
    rejects: true,
    reason: `Reject ${bad}.`,
  })),
  {
    sql: 'INSERT INTO loans(person,tool,day) VALUES(1,7,NULL)',
    rejects: true,
    reason: 'Require a day.',
  },
]
const register = {
  ...tools,
  file: { ...tools.file, setup: schema + visits, change: "INSERT INTO loans VALUES(2,8,'2026-05-02');" },
  note: 'Table structure includes the existing loans. Retain the original loan keys and links. A NULL condition means the tool is still out.',
}
const tags = {
  note: 'The tag is an identifier. The reading is a quantity. The table below shows the original input text. Use typeof to see what SQLite stored after applying column affinity.',
  file: {
    tables: [
      table(
        'tags',
        ['tag TEXT', 'reading NUMERIC'],
        [
          ['007', '007'],
          ['010', '010'],
          ['A09', '3.5'],
        ],
      ),
    ],
    change: "INSERT INTO tags VALUES('000','000'),('7','7');",
  },
}
const boxes = {
  note: 'Each crate requires a distinct nonempty label. A missing quantity defaults to 1 when omitted. Accept whole counts from 0 to 9 only.',
  file: {
    tables: [
      table(
        'samples',
        ['label TEXT', 'qty INTEGER'],
        [
          ['Kit', 2],
          ['Rope', 0],
        ],
      ),
    ],
    change: "INSERT INTO samples VALUES('Cone',4);",
  },
}
export const designing = [
  study(
    'entities',
    'One row per repair',
    'Is a second visit a new tool or a new event?',
    'totals',
    repairs,
    'Use a stable key per entity. Give events their own identity so repeat visits remain visible.',
    [
      p(
        'What do entries 8 and 9 represent?',
        'Two repairs',
        'Two different yards',
        'The same tool can return to one yard.',
      ),
      q(
        'List distinct pairs of yard id and tool.',
        'SELECT DISTINCT yard,tool FROM log',
        'A pair describes an association, without its repeat events.',
        {},
        'SELECT * FROM log',
      ),
      q(
        'For each yard id in the log show the number of repairs and number of different tool names.',
        'SELECT yard,COUNT(*),COUNT(DISTINCT tool) FROM log GROUP BY yard',
        'Count events and labels separately.',
      ),
      p(
        'A yard with no visits still needs an address. Where?',
        'yards',
        'log',
        'A yard exists independently of a repair.',
      ),
      p(
        'Which field identifies an individual repair?',
        'log.id',
        'log.tool',
        'Repeated names can appear on several slips.',
      ),
      p(
        'A UNIQUE constraint on yard and tool breaks which action?',
        'Another visit by the same tool',
        'Adding a yard',
        'The pair may repeat across events.',
      ),
      q(
        'Return yard id and tool name for pairs with at least two visits.',
        'SELECT yard,tool FROM log GROUP BY yard,tool HAVING COUNT(*)>=2',
        'Group by the association to detect repeats.',
      ),
    ],
  ),
  study(
    'addresses',
    'Preserve the signed slip',
    'Which address should change when the yard moves?',
    'entities',
    repairs,
    'Store shared current information once. Keep a snapshot only when the historical value matters.',
    [
      p(
        'Yard 1 moves to East. Which fact is still Old Bay?',
        'The address on slip 9',
        'The current yard address',
        'The signed slip records a past fact.',
      ),
      q(
        'List each log id with the current address.',
        'SELECT l.id,y.address FROM log l JOIN yards y ON l.yard=y.id',
        'A join reads the shared current address.',
        {},
        'SELECT id,slip FROM log',
      ),
      q(
        'Move yard 1 to East without changing any signed slip.',
        "UPDATE yards SET address='East' WHERE id=1",
        'A single change updates the live reference.',
        { inspect: 'SELECT * FROM yards;SELECT * FROM log' },
      ),
      p(
        'Another row refers to yard 1 after the move. What is its current address?',
        'East',
        'Bay',
        'The shared address is read by key.',
      ),
      p(
        'What must a new yard record include?',
        'Its address',
        'A fabricated visit',
        'The declaration requires a current address.',
      ),
      p(
        'An update changes all Bay slips. Why is that dangerous?',
        'It rewrites past events',
        'It makes the primary key longer',
        'Current facts and signed facts have different lifetimes.',
      ),
      q(
        'Return each log id whose slip differs from the current address.',
        'SELECT l.id FROM log l JOIN yards y ON y.id=l.yard WHERE l.slip<>y.address',
        'Compare the two versions for the same yard.',
      ),
    ],
  ),
  study(
    'affinity',
    'Keep the leading zeroes',
    'Is 007 a quantity or a label?',
    'addresses',
    tags,
    'SQLite affinity affects conversion. typeof reports storage for one value. Use TEXT for digit codes.',
    [
      p(
        'Which field must still distinguish 007 from 7?',
        'tag',
        'reading',
        'Codes carry formatting as part of their identity.',
      ),
      q(
        'Show tag and its storage class.',
        'SELECT tag,typeof(tag) FROM tags',
        'TEXT preserves the exact digits.',
        {},
        'SELECT tag FROM tags',
      ),
      q(
        'Return tag, reading and the actual storage class of reading.',
        'SELECT tag,reading,typeof(reading) FROM tags',
        'A numeric-looking string can become integer or real under NUMERIC affinity.',
      ),
      p(
        'What storage class does the numeric reading 3.5 use?',
        'real',
        'integer',
        'A fractional quantity cannot be stored exactly as an integer here.',
      ),
      p(
        'Which shows declared affinity rather than the value in a particular row?',
        'Table structure',
        'typeof(reading)',
        'Each row has its own stored value.',
      ),
      p(
        'Will casting the stored integer 7 back to TEXT restore 007?',
        'No, the original width is gone',
        'Yes, it remembers the width',
        'The integer has no record of the old padding.',
      ),
      q(
        'Return tags beginning with a zero, unchanged.',
        "SELECT tag FROM tags WHERE tag LIKE '0%'",
        'Only the text label retains its prefix.',
      ),
    ],
  ),
  study(
    'rules',
    'Defaults and refusals',
    'Does a range check reject an unknown count?',
    'seals',
    boxes,
    'CHECK can pass an unknown expression. Use NOT NULL separately. A default applies when the field is omitted.',
    [
      p(
        'What does an omitted quantity get?',
        '1',
        'NULL',
        'The default supplies a value only for an omitted field.',
      ),
      q(
        'Show label then quantity for sample rows with positive stock.',
        'SELECT label,qty FROM samples WHERE qty>0',
        'An allowed zero is still empty stock.',
        {},
        'SELECT * FROM samples',
      ),
      q(
        'Create crates(label,qty) matching every rule in the brief.',
        "CREATE TABLE crates(label TEXT NOT NULL UNIQUE CHECK(label<>''),qty INTEGER NOT NULL DEFAULT 1 CHECK(typeof(qty)='integer' AND qty BETWEEN 0 AND 9))",
        'Require the type, range, presence and uniqueness independently.',
        {
          inspect: 'SELECT label,qty FROM crates',
          demo: "INSERT INTO crates(label) VALUES('Lid')",
          probes: [
            {
              sql: "INSERT INTO crates(label) VALUES('Lid');INSERT INTO crates VALUES('A',0),('B',9)",
              reason: 'Allow both endpoints and an omitted quantity.',
            },
            ...["'A',4", 'NULL,5', "'',3", "'C',NULL", "'C',10", "'C',-1", "'C',1.5"].map((v) => ({
              sql: `INSERT INTO crates VALUES(${v})`,
              rejects: true,
              reason: `Reject the invalid crate (${v}).`,
            })),
          ],
        },
      ),
      p(
        'Is zero allowed?',
        'Yes, an empty crate is known',
        'No, use the default',
        'Zero is the inclusive minimum.',
      ),
      p('Which constraint stops a second Lid?', 'UNIQUE', 'DEFAULT', 'The label identifies one crate.'),
      p(
        'CHECK(qty>=0) alone lets NULL through. Why?',
        'The comparison is unknown',
        'NULL equals zero',
        'Only a false check rejects the row.',
      ),
      q(
        'Copy samples into a new table stock with label and qty, keeping zeroes.',
        'CREATE TABLE stock AS SELECT label,qty FROM samples',
        'Copy all rows. A filter for positive counts drops a valid fact.',
        { inspect: 'SELECT label,qty FROM stock', terms: ['CREATE', 'TABLE'] },
      ),
    ],
  ),
  study(
    'loan-key',
    'Allow repeat loans',
    'Which key allows the same tool to be borrowed twice?',
    'custody',
    tools,
    'Use the full event identity as a unique key, even when the table also has a separate row id.',
    [
      p(
        'Same borrower and tool, different dates. How many loans?',
        'Two',
        'One',
        'Each day describes a different event.',
      ),
      q(
        'List all possible borrower id and tool id pairs.',
        'SELECT b.id,t.id FROM borrowers b CROSS JOIN tools t',
        'A cross join generates candidate associations.',
        {},
        'SELECT * FROM borrowers',
      ),
      q(
        'Create loans with required person, tool and day columns. Reference both parent ids and forbid duplicate events. Any additional key must populate automatically.',
        schema,
        'A composite primary key or a unique triple can enforce the brief.',
        { inspect: 'SELECT person,tool,day FROM loans', probes: tests, demo: visits },
      ),
      p(
        'Same day and tool, different people. Allowed by this brief?',
        'Yes',
        'No',
        'Only all three matching fields define a repeat.',
      ),
      p(
        'Which side contains the foreign keys?',
        'loans',
        'Both parent tables',
        'Events point to their parents.',
      ),
      p(
        'Why is an automatic loan id insufficient by itself?',
        'It can identify two copies of the same event',
        'It prevents another borrower',
        'Two copies would get separate IDs.',
      ),
      q(
        'Create permanent pairs(person,tool) with required parent links and no repeated pair.',
        'CREATE TABLE pairs(person INTEGER NOT NULL REFERENCES borrowers(id),tool INTEGER NOT NULL REFERENCES tools(id),UNIQUE(person,tool))',
        'Dates do not distinguish a permanent association.',
        {
          inspect: 'SELECT person,tool FROM pairs',
          demo: 'INSERT INTO pairs VALUES(1,7)',
          probes: [
            { sql: 'INSERT INTO pairs VALUES(1,7),(1,8),(2,7)', reason: 'Allow valid pairs.' },
            ...[
              ['1,7', 'repeated'],
              ['1,90', 'unknown tool'],
              ['90,7', 'unknown person'],
              ['1,NULL', 'missing tool'],
              ['NULL,7', 'missing person'],
            ].map(([v, why]) => ({
              sql: `INSERT INTO pairs VALUES(${v})`,
              reason: `Reject a ${why} pair.`,
              rejects: true,
            })),
          ],
        },
      ),
    ],
  ),
  study(
    'loan-change',
    'Change the loan register',
    'How do you add a return condition without losing old loans?',
    'loan-key',
    register,
    'After migrating, compare old records and test fresh writes. Check both the accepted and the rejected relationships.',
    [
      p(
        'Should old, unreturned loans acquire a condition of good?',
        'No, leave it unknown',
        'Yes, assume good',
        'No return inspection has happened.',
      ),
      q(
        'Report the current person, tool and day entries.',
        'SELECT person,tool,day FROM loans',
        'Capture the events before editing.',
        {},
        'SELECT * FROM tools',
      ),
      q(
        "Add condition to loans. Allow NULL, 'good' or 'worn'. Keep old loans and all key rules.",
        "ALTER TABLE loans ADD COLUMN condition TEXT CHECK(condition IN ('good','worn'))",
        'Adding a nullable checked column keeps existing rows and keys.',
        {
          inspect:
            'SELECT person,tool,day,condition FROM loans;SELECT * FROM tools;SELECT * FROM borrowers',
          demo: "UPDATE loans SET condition='good' WHERE person=1",
          probes: [
            {
              sql: "INSERT INTO loans VALUES(1,7,'2026-05-03','good'),(1,7,'2026-05-04','worn')",
              reason: 'Valid returns must be accepted.',
            },
            ...tests.slice(1),
            {
              sql: "INSERT INTO loans VALUES(2,7,'2026-06-18','lost')",
              rejects: true,
              reason: 'Reject an unknown return condition.',
            },
          ],
        },
        '',
        p(
          'Which picture still fits the new register?',
          'Each loan links one tool and one borrower',
          'Every tool has exactly one loan',
          'Adding a condition does not remove the two parent links.',
        ),
      ),
      p(
        'A loan has no return entry. Which test finds it?',
        'condition IS NULL',
        'condition = NULL',
        'Use IS NULL to test a missing value.',
      ),
      p(
        'What shows the previous rows survived intact?',
        'Compare all earlier key triples',
        'Compare only table names',
        'A recreated table can be empty or changed.',
      ),
      p(
        'A rebuilt register takes unknown tool 87. What was lost?',
        'A foreign key',
        'A display label',
        'A relationship must be checked on insert.',
      ),
      q(
        'For each borrower name report the number of distinct tools borrowed.',
        'SELECT b.name,COUNT(DISTINCT l.tool) FROM borrowers b LEFT JOIN loans l ON l.person=b.id GROUP BY b.id',
        'Repeated visits count once toward the number of tools.',
      ),
    ],
  ),
]
