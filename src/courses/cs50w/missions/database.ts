import { table, type FileData, type Rules } from '../../../engine/sql/model'
import { ticket, type Brief } from '../model'

const lost: FileData = {
  tables: [
    table(
      'owners',
      ['id INTEGER PRIMARY KEY', 'name TEXT NOT NULL'],
      [
        [1, 'Bo'],
        [2, 'Maya'],
        [3, 'Jo'],
      ],
    ),
    table(
      'items',
      [
        'id INTEGER PRIMARY KEY',
        'label TEXT',
        'owner INTEGER REFERENCES owners(id)',
        'returned INTEGER NOT NULL DEFAULT 0',
      ],
      [
        [1, 'Scarf', 2, 0],
        [2, 'Wallet', 1, 1],
        [3, 'Scarf', null, 0],
        [4, 'Hat', 2, 1],
      ],
    ),
  ],
  change:
    "INSERT INTO owners VALUES(4,'Maya'); INSERT INTO items VALUES(5,'Lamp',4,0),(6,'Boot',1,0),(7,'Book',NULL,1),(8,'Hat',2,0); UPDATE items SET returned=1 WHERE id=1;",
}
export const sql =
  (file: FileData) =>
  (
    id: string,
    title: string,
    prompt: string,
    starter: string,
    answer: string,
    hint: string,
    guide: string,
    why: string,
    rules: Rules = {},
  ) =>
    ticket(id, title, prompt, starter, answer, hint, guide, why, { kind: 'sql', file, rules })
const q = sql(lost)
const inspect =
  "SELECT * FROM items; SELECT lower(name),upper(type),pk FROM pragma_table_info('items') ORDER BY cid"
const add: Rules = { inspect, terms: ['ALTER', 'ADD'] }
const schema = (name: string) =>
  `SELECT lower(name),upper(type),pk FROM pragma_table_info('${name}') ORDER BY cid`
export const database: Brief = {
  topic: 'SQL, models and migrations',
  name: 'Lost and found',
  client: 'Inez',
  reply: 'We can keep unclaimed items and tell the next shift where to find them.',
  request:
    'Match each lost item to its owner. We also need a place to record where each item was found.',
  lessons: [
    {
      id: 'models',
      title: 'Read related records',
      question: 'Can a missing owner make a scarf disappear from the list?',
      keywords:
        'SQL SQLite Django ORM QuerySet filter objects model relationships JOIN foreign key null group by',
      outcome: 'Translate model queries into SQL and keep records with missing relations',
      misconception: 'Every relationship resolves to exactly one matching record',
      note: 'An Item maps to a row in items. owner refers to owners.id and may be NULL. returned is 1 for handed back, 0 for waiting. Write the SQL behind each request. Run SQL on a fresh copy before checking a second dataset.',
      takeaway:
        'A foreign key links two models. Choose a left join when rows without a match must survive.',
      deeper:
        'A model describes stored fields and relationships. A Django QuerySet describes records to retrieve. We practise the resulting operations directly in SQLite. This example explicitly stores a reference in owner.',
      bridge: 'How can we add a location while preserving the old records?',
      follow: 'Count related records while retaining owners with zero items.',
      work: [
        q(
          'waiting',
          'Open the waiting list',
          'Translate the model filter returned=0 to SQL. Show id and label for every waiting item.',
          'SELECT id, label FROM items WHERE returned=1;',
          'SELECT id, label FROM items WHERE returned=0;',
          'Which flag means waiting?',
          'Change the comparison to 0.',
          'The filter keeps pending returns even when no owner is recorded.',
        ),
        q(
          'known',
          'Find the contact',
          'Show item id and owner name for every item with an owner. Include returned items.',
          'SELECT i.id, o.name FROM items i JOIN owners o ON i.id=o.id;',
          'SELECT i.id, o.name FROM items i JOIN owners o ON i.owner=o.id;',
          'The item id identifies an object.',
          'Join the owner field to the owner’s primary key.',
          'Matching unrelated IDs could send someone else a claim.',
        ),
        q(
          'directory',
          'Keep unclaimed items',
          'For every waiting item, give its id, label and owner name. Keep a NULL name when no owner is known.',
          'SELECT i.id,i.label,o.name FROM items i JOIN owners o ON i.owner=o.id;',
          'SELECT i.id,i.label,o.name FROM items i LEFT JOIN owners o ON i.owner=o.id WHERE i.returned=0;',
          'Both unclaimed and claimed items belong on the board.',
          'Begin on items, use LEFT JOIN and filter returned on the item side.',
          'The left side stays visible even when there is no matching owner.',
        ),
        q(
          'counts',
          'Include every owner',
          'Return each owner id and their count of items. Include zero and count all statuses.',
          'SELECT owner,COUNT(*) FROM items GROUP BY owner;',
          'SELECT o.id,COUNT(i.id) FROM owners o LEFT JOIN items i ON i.owner=o.id GROUP BY o.id;',
          'An empty join still has one placeholder row.',
          'Use COUNT(i.id) after a left join from owners.',
          'Counting a matching key ignores the empty side.',
        ),
        q(
          'none',
          'List unknown owners',
          'Show just the item ids with no assigned owner, in any status.',
          'SELECT id FROM items WHERE owner=NULL;',
          'SELECT id FROM items WHERE owner IS NULL;',
          'Missing values need a special test.',
          'Use IS NULL.',
          'An unknown reference is different from a nonexistent number.',
        ),
        q(
          'search',
          'Find every Maya',
          'List item ids associated with an owner named Maya. Names may repeat.',
          'SELECT id FROM items WHERE owner=3;',
          "SELECT i.id FROM items i JOIN owners o ON i.owner=o.id WHERE o.name='Maya';",
          'The same name may belong to several IDs.',
          'Match on keys, then filter by the owner name.',
          'A search by name can span several accounts.',
        ),
        q(
          'labels',
          'Remove repeated labels',
          'Return each distinct label across all records in alphabetical order.',
          'SELECT label FROM items;',
          'SELECT DISTINCT label FROM items ORDER BY label;',
          'Scarf can appear more than once.',
          'Place DISTINCT after SELECT and sort by label.',
          'Only the selected column determines which labels collapse.',
          { ordered: true },
        ),
      ],
    },
    {
      id: 'migrate',
      title: 'Migrate the records',
      question: 'How do we change a table without losing yesterday’s items?',
      keywords:
        'migration schema SQLite alter table Django models makemigrations migrate add rename data default foreign key',
      outcome: 'Change a schema and check both old data and the behaviour of new rows',
      misconception: 'Editing a model automatically rewrites the existing database',
      note: 'A migration is a recorded change. Django can generate one with makemigrations and apply it with migrate. Here you write SQLite directly. ALTER TABLE items ADD COLUMN colour TEXT adds an optional field. Each run starts fresh.',
      takeaway: 'Check the shape of the new table, the old records and what happens on the next insert.',
      deeper:
        'An optional column can be added before backfilling values. A later migration can enforce stronger rules. Real migrations also need backups, compatibility planning and a tested recovery path.',
      bridge: 'What should the browser update as a shopper adds an item?',
      follow: 'Rename a field while keeping the data already in it.',
      work: [
        q(
          'add',
          'Add a colour field',
          'Add an optional colour column of type TEXT to items. Keep all old values.',
          'ALTER TABLE items ADD COLUMN colour INTEGER;',
          'ALTER TABLE items ADD COLUMN colour TEXT;',
          'A word belongs in a text field.',
          'Change INTEGER to TEXT.',
          'Existing records get NULL in the optional column.',
          add,
        ),
        q(
          'default',
          'Give old rows a default',
          'Add a required INTEGER field checked to items with default 0. A missing value should use 0. Reject explicit NULL.',
          'ALTER TABLE items ADD COLUMN checked INTEGER;',
          'ALTER TABLE items ADD COLUMN checked INTEGER NOT NULL DEFAULT 0;',
          'The table already has rows.',
          'Use NOT NULL together with DEFAULT 0.',
          'A default fills omitted values while NOT NULL prevents a missing check.',
          {
            ...add,
            probes: [
              { sql: "INSERT INTO items(label) VALUES('Test')", reason: 'Allow omitted flags.' },
              {
                sql: 'INSERT INTO items(checked) VALUES(NULL)',
                rejects: true,
                reason: 'Reject an explicit NULL.',
              },
            ],
          },
        ),
        q(
          'place',
          'Record the pickup location',
          'Add a location TEXT field to items. Give only waiting items the location Pier. Leave returned items with a NULL location.',
          'SELECT * FROM items;',
          "ALTER TABLE items ADD COLUMN location TEXT;\nUPDATE items SET location='Pier' WHERE returned=0;",
          'A schema change and a data change are both needed.',
          'Add the column, then UPDATE with a condition on returned.',
          'A separate update backfills only the open cases.',
          add,
        ),
        q(
          'rename',
          'Rename the label',
          'Rename label to description on items while keeping its contents.',
          'SELECT label FROM items;',
          'ALTER TABLE items RENAME COLUMN label TO description;',
          'Change the name in the schema.',
          'Use RENAME COLUMN old TO new after ALTER TABLE items.',
          'Renaming keeps the values and changes how the field is addressed.',
          { inspect, terms: ['ALTER', 'RENAME'] },
        ),
        q(
          'link',
          'Link a claim',
          'Create claims with id INTEGER PRIMARY KEY and a required item INTEGER referencing items(id).',
          'CREATE TABLE claims(id INTEGER PRIMARY KEY,item INTEGER);',
          'CREATE TABLE claims(id INTEGER PRIMARY KEY,item INTEGER NOT NULL REFERENCES items(id));',
          'The item must exist and be present.',
          'Combine NOT NULL with REFERENCES items(id).',
          'The reference protects claims from pointing at missing items.',
          {
            inspect: schema('claims'),
            probes: [
              {
                sql: 'INSERT INTO claims VALUES(1,2),(2,2)',
                reason: 'Allow two claims on an existing item.',
              },
              ...['90', 'NULL'].map((v) => ({
                sql: `INSERT INTO claims VALUES(3,${v})`,
                rejects: true,
                reason: 'Reject unknown or missing items.',
              })),
            ],
          },
        ),
        q(
          'index',
          'Speed up a label search',
          'Create one ordinary, non-unique index on just items.label.',
          'CREATE INDEX lookup ON items(owner);',
          'CREATE INDEX lookup ON items(label);',
          'Search by the column readers type.',
          'List label inside the index parentheses.',
          'An ordinary index still allows duplicate labels.',
          {
            terms: ['CREATE', 'INDEX'],
            inspect:
              'SELECT k.name,i."unique",i.partial FROM pragma_index_list(\'items\') i JOIN pragma_index_info(i.name) k',
          },
        ),
        q(
          'backfill',
          'Add an archive state',
          'Add a TEXT column state. Set it to done for returned items and open for the rest.',
          'ALTER TABLE items ADD COLUMN state TEXT;',
          "ALTER TABLE items ADD COLUMN state TEXT;\nUPDATE items SET state=CASE WHEN returned=1 THEN 'done' ELSE 'open' END;",
          'All old rows need one of two labels.',
          'Use CASE WHEN returned=1 THEN ... ELSE ... END in the update.',
          'The change covers both possible statuses.',
          add,
        ),
      ],
    },
  ],
}
