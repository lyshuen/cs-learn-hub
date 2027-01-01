import { lead, table, type Chapter, type FileData, type Probe } from '../model'

const register: FileData = {
  tables: [
    table(
      'parcels',
      ['code TEXT PRIMARY KEY NOT NULL', 'label TEXT'],
      [
        ['K9', 'Charts'],
        ['R4', 'Gloves'],
        ['F2', 'Glass'],
      ],
    ),
  ],
  change: "INSERT INTO parcels VALUES('N7','Charts');",
}
const accept = (sql: string, reason: string): Probe => ({ sql, reason })
const reject = (sql: string, reason: string): Probe => ({ sql, reason, rejects: true })
const fields = (name: string) =>
  `SELECT cid AS position, lower(name) AS name, upper(type) AS type, pk FROM pragma_table_info('${name}') ORDER BY cid`
const parcelList = `SELECT * FROM parcels; ${fields('parcels')}`
const sealShape = fields('seals')
const validSeal = accept(
  "INSERT INTO seals VALUES ('A',1),('B',2)",
  'Two different seal codes with positive counts must fit.',
)
const duplicate = reject(
  "INSERT INTO seals VALUES ('A',3)",
  'A duplicate seal code slipped through. Make code unique.',
)

export const designing: Chapter = {
  topic: 'Designing',
  title: 'The evidence register',
  lessons: [
    {
      id: 'seals',
      title: 'Design a trustworthy table',
      question: 'Can a database refuse an impossible evidence count?',
      keywords:
        'create table schema constraint check not null unique default primary key type affinity alter',
      outcome: 'Use column types and constraints to keep a register consistent',
      misconception: 'Declaring INTEGER automatically rejects every invalid count in SQLite',
      file: register,
      note: 'Design the seal register from scratch. Column definitions pair a name with a type. TEXT keeps letters and leading zeros. INTEGER suits whole numbers. NOT NULL requires a value. Run SQL to inspect the new table, then check it against good and bad entries.',
      clue: 'The new register flags a duplicate seal. K9 and a second parcel were both handled by the same team.',
      takeaway: 'A type expresses how to store a value. Constraints express which values are allowed.',
      deeper:
        'SQLite normally applies type affinity. A numeric column can still store text that cannot be converted. CHECK alone can also let NULL through. Use NOT NULL plus a suitable CHECK or consider a STRICT table.',
      bridge: 'How do you link a parcel to several handlers without repeating names?',
      follow: 'Try allowing an omitted value while rejecting a missing one.',
      steps: [
        lead(
          'shape',
          'Make room for seals',
          'Create an empty seals table with code TEXT first and pieces INTEGER second. The starter has the wrong type for a code like 007.',
          'CREATE TABLE seals (code INTEGER, pieces INTEGER);',
          'CREATE TABLE seals (code TEXT, pieces INTEGER);',
          'A leading zero is part of the seal code.',
          'Change the first column type to TEXT. Keep the count as INTEGER.',
          'Text preserves a code exactly as entered. The count has integer affinity.',
          { inspect: `${sealShape}; SELECT COUNT(*) AS entries FROM seals` },
        ),
        lead(
          'distinct',
          'Stop a duplicate',
          'Create seals with code TEXT as a required primary key and pieces INTEGER. Use NOT NULL to rule out missing codes.',
          'CREATE TABLE seals (code TEXT, pieces INTEGER);',
          'CREATE TABLE seals (code TEXT PRIMARY KEY NOT NULL, pieces INTEGER);',
          'A primary key distinguishes rows that might otherwise look alike.',
          'Put PRIMARY KEY NOT NULL after code TEXT.',
          'The key blocks duplicates and the explicit NOT NULL closes a SQLite exception for text primary keys.',
          {
            inspect: sealShape,
            probes: [
              validSeal,
              duplicate,
              reject('INSERT INTO seals VALUES(NULL,1)', 'A seal needs a code. Add NOT NULL.'),
            ],
          },
        ),
        lead(
          'count',
          'Reject a false count',
          'Build seals with a required TEXT primary key code and required INTEGER pieces. Only positive whole counts may enter. Use typeof(pieces) to test storage.',
          'CREATE TABLE seals (\n  code TEXT PRIMARY KEY NOT NULL,\n  pieces INTEGER\n);',
          "CREATE TABLE seals (code TEXT PRIMARY KEY NOT NULL, pieces INTEGER NOT NULL CHECK(typeof(pieces)='integer' AND pieces>0));",
          'Test zero, missing counts, fractions and words.',
          "Add NOT NULL and CHECK(typeof(pieces)='integer' AND pieces>0) to pieces.",
          'The type check rejects text and fractions. The comparison rules out zero and negative values.',
          {
            inspect: sealShape,
            probes: [
              validSeal,
              duplicate,
              reject('INSERT INTO seals VALUES(NULL,1)', 'Codes are required.'),
              ...['0', '-1', 'NULL', '1.5', "'many'"].map((value) =>
                reject(
                  `INSERT INTO seals VALUES ('C',${value})`,
                  `The register accepted ${value} pieces. Require a positive integer.`,
                ),
              ),
            ],
          },
        ),
      ],
      reviews: [
        lead(
          'default',
          'Set a starting count',
          'Create seals with code TEXT and pieces INTEGER. If omitted, pieces should default to 1. Explicit NULL must fail.',
          'CREATE TABLE seals (code TEXT, pieces INTEGER);',
          'CREATE TABLE seals (code TEXT, pieces INTEGER NOT NULL DEFAULT 1);',
          'Omitting a column and supplying NULL are different.',
          'Use NOT NULL DEFAULT 1 after INTEGER.',
          'DEFAULT supplies a value only when none was provided. NOT NULL catches an explicit missing count.',
          {
            inspect: `SELECT * FROM seals; ${sealShape}`,
            demo: "INSERT INTO seals(code) VALUES('C');",
            probes: [
              accept("INSERT INTO seals(code) VALUES('C')", 'Allow a missing column through a default.'),
              reject("INSERT INTO seals VALUES('D',NULL)", 'An explicit NULL slipped through.'),
            ],
          },
        ),
        lead(
          'alias',
          'Separate the tracking number',
          'Create labels with id INTEGER PRIMARY KEY and tag TEXT. Tags are optional but a known tag must be unique.',
          'CREATE TABLE labels (id INTEGER PRIMARY KEY, tag TEXT);',
          'CREATE TABLE labels (id INTEGER PRIMARY KEY, tag TEXT UNIQUE);',
          'The tag and the key have different jobs.',
          'UNIQUE on tag allows several NULLs in SQLite.',
          'The integer key identifies each label even before a tag is assigned.',
          {
            inspect: fields('labels'),
            probes: [
              accept("INSERT INTO labels VALUES(1,NULL),(2,NULL),(3,'X')", 'Allow two unassigned tags.'),
              reject("INSERT INTO labels VALUES(4,'X')", 'Do not reuse tag X.'),
            ],
          },
        ),
        lead(
          'add',
          'Add a weight',
          'Add a grams INTEGER column to parcels. Keep the existing rows and leave unknown weights NULL.',
          'SELECT * FROM parcels;',
          'ALTER TABLE parcels ADD COLUMN grams INTEGER;',
          'The table exists already.',
          'Use ALTER TABLE parcels ADD COLUMN followed by the name and type.',
          'The new column has no default, so existing weights are NULL.',
          { inspect: parcelList, terms: ['ALTER', 'TABLE', 'ADD'] },
        ),
        lead(
          'rename',
          'Clarify the manifest',
          'Rename the label column of parcels to description. Keep every record.',
          'SELECT * FROM parcels;',
          'ALTER TABLE parcels RENAME COLUMN label TO description;',
          'Only a column name needs to change.',
          'Use RENAME COLUMN old_name TO new_name after ALTER TABLE parcels.',
          'Renaming changes the schema while preserving the recorded text.',
          { inspect: parcelList, terms: ['ALTER', 'RENAME'] },
        ),
      ],
    },
    {
      id: 'custody',
      title: 'Model a chain of custody',
      question: 'How can several handlers share responsibility for a parcel?',
      keywords:
        'normalization junction many to many foreign key references composite primary key cascade alter drop',
      outcome: 'Represent a many-to-many relationship with a junction table and foreign keys',
      misconception: 'Each foreign key in a link table should be unique by itself',
      file: {
        ...register,
        tables: [
          ...register.tables,
          table(
            'staff',
            ['id INTEGER PRIMARY KEY', 'name TEXT'],
            [
              [2, 'Bo'],
              [7, 'Inez'],
            ],
          ),
        ],
      },
      note: 'One person can handle several parcels. One parcel can pass through many hands. Keep names in staff and codes in parcels. Each row of custody links a parcel to a person. REFERENCES names the parent table and its key.',
      clue: 'Bo and Inez both signed for K9. A correction ticket quotes an older handoff time.',
      takeaway:
        'Store one link per pair. A composite key makes the pair unique while each side can repeat.',
      deeper:
        'This is a many-to-many relationship. A separate table for the link avoids comma-separated lists and conflicting copies of names. For repeated visits by the same pair, add an event identifier or timestamp to distinguish them.',
      bridge: 'Can you repair one handoff without changing the rest of the log?',
      follow: 'Try enforcing just the person side, with an optional handoff.',
      steps: [
        lead(
          'link',
          'Keep names in one place',
          'Create custody with just parcel TEXT and handler INTEGER, in that order. Remove the duplicated name field.',
          'CREATE TABLE custody (parcel TEXT, name TEXT, handler INTEGER);',
          'CREATE TABLE custody (parcel TEXT, handler INTEGER);',
          'Names already live in staff.',
          'Keep the fields that hold the two keys.',
          'A handler id can retrieve the current name with a join.',
          { inspect: fields('custody') },
        ),
        lead(
          'parent',
          'Block an unknown parcel',
          'Create custody with parcel TEXT referencing parcels(code) and handler INTEGER referencing staff(id). Allow repeats.',
          'CREATE TABLE custody (\n parcel TEXT,\n handler INTEGER REFERENCES staff(id)\n);',
          'CREATE TABLE custody (parcel TEXT REFERENCES parcels(code), handler INTEGER REFERENCES staff(id));',
          'Each column points at a different parent.',
          'Add REFERENCES parcels(code) to parcel TEXT.',
          'With foreign keys enabled, the link must point to existing records whenever a value is supplied.',
          {
            inspect: fields('custody'),
            probes: [
              accept(
                "INSERT INTO custody VALUES('K9',2),('K9',2)",
                'Allow repeated links for this log.',
              ),
              reject("INSERT INTO custody VALUES('ZZ',2)", 'Unknown parcel ZZ was accepted.'),
              reject("INSERT INTO custody VALUES('K9',20)", 'Unknown handler 20 was accepted.'),
            ],
          },
        ),
        lead(
          'pair',
          'Prevent a double signature',
          'Create custody with required parcel TEXT and handler INTEGER referencing their parents. Use a two-column primary key in that order. Allow each person and parcel to appear in other pairs.',
          'CREATE TABLE custody (\n parcel TEXT NOT NULL REFERENCES parcels(code),\n handler INTEGER NOT NULL REFERENCES staff(id)\n);',
          'CREATE TABLE custody (parcel TEXT NOT NULL REFERENCES parcels(code), handler INTEGER NOT NULL REFERENCES staff(id), PRIMARY KEY(parcel, handler));',
          'One parcel can have two different signatures.',
          'After both column definitions, add a comma and PRIMARY KEY(parcel, handler).',
          'The composite key rejects a repeated signature without preventing a second handler.',
          {
            inspect: fields('custody'),
            probes: [
              accept(
                "INSERT INTO custody VALUES('K9',2),('K9',7),('F2',2)",
                'A parcel or handler must be able to repeat in a new pair.',
              ),
              ...["'K9',2", "'ZZ',2", "'K9',20", 'NULL,2', "'K9',NULL"].map((pair) =>
                reject(
                  `INSERT INTO custody VALUES(${pair})`,
                  `The link (${pair}) must fail. Check both keys and required values.`,
                ),
              ),
            ],
          },
        ),
      ],
      reviews: [
        lead(
          'optional',
          'Allow an open assignment',
          'Create jobs with id INTEGER PRIMARY KEY and handler INTEGER. A handler can be NULL or a valid staff id.',
          'CREATE TABLE jobs (id INTEGER PRIMARY KEY, handler INTEGER);',
          'CREATE TABLE jobs (id INTEGER PRIMARY KEY, handler INTEGER REFERENCES staff(id));',
          'An optional reference still needs validation when filled.',
          'Reference staff(id) without a NOT NULL rule.',
          'A NULL foreign key represents a job awaiting assignment.',
          {
            inspect: fields('jobs'),
            probes: [
              accept('INSERT INTO jobs VALUES (1,NULL),(2,2)', 'Allow unassigned and real staff.'),
              reject('INSERT INTO jobs VALUES(3,80)', 'Only real staff can take jobs.'),
            ],
          },
        ),
        lead(
          'cascade',
          'Retire dependent labels',
          'Create tags with tag TEXT and parcel TEXT referencing parcels(code). Delete matching tags automatically when a parcel is removed.',
          'CREATE TABLE tags (tag TEXT, parcel TEXT REFERENCES parcels(code));',
          'CREATE TABLE tags (tag TEXT, parcel TEXT REFERENCES parcels(code) ON DELETE CASCADE);',
          'The action belongs to the foreign key.',
          'Write ON DELETE CASCADE after REFERENCES parcels(code).',
          'Only the dependent rows of the removed parcel disappear.',
          {
            inspect: `SELECT * FROM tags; ${fields('tags')}`,
            demo: "INSERT INTO tags VALUES('A','K9'),('B','R4'); DELETE FROM parcels WHERE code='K9';",
            probes: [
              accept(
                "INSERT INTO tags VALUES('A','K9'),('B','R4'); DELETE FROM parcels WHERE code='K9';",
                'Removing a parcel should also remove its own tags.',
              ),
            ],
          },
        ),
        lead(
          'person',
          'Trace the relation backwards',
          'Create badges with number INTEGER PRIMARY KEY and owner INTEGER. Require a valid staff member and allow just one badge per owner.',
          'CREATE TABLE badges (number INTEGER PRIMARY KEY, owner INTEGER);',
          'CREATE TABLE badges (number INTEGER PRIMARY KEY, owner INTEGER NOT NULL UNIQUE REFERENCES staff(id));',
          'A unique owner makes this a one-to-one assignment.',
          'Combine NOT NULL, UNIQUE and REFERENCES staff(id) on owner.',
          'A second badge for the same owner fails even when its number is different.',
          {
            inspect: fields('badges'),
            probes: [
              accept('INSERT INTO badges VALUES(1,2),(2,7)', 'Both people need a badge.'),
              ...['NULL', '2', '90'].map((value) =>
                reject(`INSERT INTO badges VALUES(3,${value})`, `Badge owner ${value} should fail.`),
              ),
            ],
          },
        ),
        lead(
          'column',
          'Remove redundant labels',
          'A separate catalogue now holds label text. Drop only the label column from parcels and keep the codes.',
          'SELECT * FROM parcels;',
          'ALTER TABLE parcels DROP COLUMN label;',
          'Dropping the whole table would erase every code.',
          'After ALTER TABLE parcels use DROP COLUMN and the unwanted name.',
          'Only label leaves the schema. Existing links to code can survive.',
          { inspect: parcelList, terms: ['ALTER', 'DROP'] },
        ),
      ],
    },
  ],
}
