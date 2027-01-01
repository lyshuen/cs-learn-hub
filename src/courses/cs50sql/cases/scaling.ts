import { lead, table, type Chapter, type Rules } from '../model'

const location: Rules = { bind: ['K9', 'F2'] }
const person: Rules = { bind: ["O'Neil", 'Mina'] }

export const scaling: Chapter = {
  topic: 'Scaling',
  title: 'The global investigation',
  lessons: [
    {
      id: 'replicas',
      title: 'Reconcile distant offices',
      question: 'Which office is still showing yesterday’s location?',
      keywords:
        'replication replica lag partition shard union all horizontal vertical consistency snapshot',
      outcome: 'Distinguish stale replicas from different partitions of a dataset',
      misconception: 'Every server holds a current copy of every row',
      file: {
        tables: [
          table(
            'origin',
            ['tag TEXT PRIMARY KEY', 'place TEXT', 'rev INTEGER'],
            [
              ['K9', 'North', 4],
              ['F2', 'West', 3],
              ['B4', 'East', 8],
            ],
          ),
          table(
            'copy',
            ['tag TEXT PRIMARY KEY', 'place TEXT', 'rev INTEGER'],
            [
              ['K9', 'East', 3],
              ['F2', 'West', 3],
            ],
          ),
          table(
            'east',
            ['event INTEGER', 'tag TEXT'],
            [
              [1, 'K9'],
              [2, 'B4'],
            ],
          ),
          table(
            'west',
            ['event INTEGER', 'tag TEXT'],
            [
              [1, 'F2'],
              [2, 'K9'],
              [3, 'K9'],
            ],
          ),
        ],
        change: `UPDATE origin SET rev=5, place='South' WHERE tag='K9';
          UPDATE copy SET rev=5, place='South' WHERE tag='K9';
          UPDATE origin SET rev=5 WHERE tag='F2';
          INSERT INTO origin VALUES('L7','West',1); INSERT INTO east VALUES(3,'K9'),(4,'L7');`,
      },
      note: 'Simulation in one SQLite file. Origin holds the latest location and revision (rev). Copy is a delayed read replica. East and west are shards, separate slices of the event log. Event numbers are local to each shard.',
      clue: 'The copy still says East for K9. The authoritative North record is one revision newer and carries a dispatch name.',
      takeaway:
        'Replication copies data. Sharding divides it. Check which one you have before counting or comparing records.',
      deeper:
        'Vertical scaling adds capacity to one server. Horizontal scaling adds servers. A read replica can absorb traffic but may lag behind a write. Partitioning across servers can also make a global join more expensive.',
      bridge: 'Can a dispatch name with an apostrophe travel safely through a query?',
      follow: 'Look for a record that never reached the replica at all.',
      steps: [
        lead(
          'source',
          'Ask the source',
          'An urgent request needs the freshest location for K9. Return just place from the authoritative table.',
          "SELECT place FROM copy WHERE tag='K9';",
          "SELECT place FROM origin WHERE tag='K9';",
          'The two offices may have different revisions.',
          'Read origin when the latest write matters.',
          'The authoritative record places the parcel at North. A replica may still show its earlier location.',
        ),
        lead(
          'merge',
          'Reunite the event log',
          'Return the tag of every east and west event in one column. Every sighting counts, even when a tag repeats.',
          'SELECT tag FROM east UNION SELECT tag FROM west;',
          'SELECT tag FROM east UNION ALL SELECT tag FROM west;',
          'A parcel can appear on both shards.',
          'Keep every event with UNION ALL.',
          'These tables hold different events. Deduplicating tags would lose real scans.',
        ),
        lead(
          'behind',
          'Measure the delay',
          'For tags present in both origin and copy, return the tag and the number of revisions behind. Include only copies with a lower revision.',
          'SELECT o.tag FROM origin o JOIN copy c ON o.tag=c.tag;',
          'SELECT o.tag, o.rev-c.rev FROM origin o JOIN copy c ON o.tag=c.tag WHERE o.rev>c.rev;',
          'A missing tag has no revision to compare.',
          'Subtract c.rev from o.rev for matching tags where o.rev is larger.',
          'The difference in revision numbers measures how far behind the copy is, even if the place text happens to agree.',
        ),
      ],
      reviews: [
        lead(
          'absent',
          'Find a missing copy',
          'Return tags present at origin and entirely absent from copy.',
          'SELECT tag FROM origin;',
          'SELECT tag FROM origin EXCEPT SELECT tag FROM copy;',
          'A stale row still exists.',
          'Subtract the copy tags from the origin tags.',
          'EXCEPT identifies gaps in coverage without comparing revision numbers.',
        ),
        lead(
          'both',
          'Find cross-region tags',
          'List each distinct tag seen on both event shards.',
          'SELECT tag FROM west;',
          'SELECT tag FROM east INTERSECT SELECT tag FROM west;',
          'Both sides must contain the tag.',
          'INTERSECT finds the shared values.',
          'A shared tag can have several distinct events in each shard.',
        ),
        lead(
          'global',
          'Calculate global traffic',
          'Give tag and total event count per tag across both shards.',
          'SELECT tag, COUNT(*) FROM east GROUP BY tag;',
          'WITH events AS (SELECT tag FROM east UNION ALL SELECT tag FROM west) SELECT tag,COUNT(*) FROM events GROUP BY tag;',
          'Combine individual events before grouping.',
          'Use UNION ALL inside a CTE, then count by tag.',
          'The group includes all events regardless of which office recorded them.',
        ),
        lead(
          'fresh',
          'Check synchronisation',
          'List tag and place for rows with the same tag, place and revision in origin and copy.',
          'SELECT tag, place FROM copy;',
          'SELECT tag, place FROM origin JOIN copy USING(tag,place,rev);',
          'Matching location alone does not establish freshness.',
          'Join on all three fields with USING(tag, place, rev).',
          'Matching all the fields rules out both missing and older records.',
        ),
      ],
    },
    {
      id: 'bindings',
      title: 'Keep inputs separate',
      question: 'How can a name like O’Neil remain data in a query?',
      keywords:
        'parameter prepared statement bind access control permissions grant revoke mysql postgresql exact cents',
      outcome: 'Bind a supplied value to a prepared query and limit the fields returned',
      misconception: 'A parameter needs quotation marks around its placeholder',
      file: {
        tables: [
          table(
            'dispatch',
            ['tag TEXT', 'agent TEXT', 'dock TEXT', 'cents INTEGER', 'public INTEGER'],
            [
              ['K9', "O'Neil", 'N4', 320, 1],
              ['K9', 'Mina', 'N2', 110, 0],
              ['F2', 'Mina', 'W1', 250, 1],
              ['R4', "O'Neil", 'E2', 130, 0],
              ['B4', 'Jae', 'W2', 98, 1],
            ],
          ),
        ],
        change:
          "INSERT INTO dispatch VALUES('F2','Mina','W3',175,0),('F2','Mina','W4',205,1),('L2','Mina','N9',190,1);",
      },
      note: 'The desk binds the supplied value to :value after preparing your SQL. Use the placeholder without quotes. Checks change the input as well as the data. The public flag models a sharing policy inside this exercise.',
      clue: 'O’Neil signed the public K9 slip for dock N4. There is a box of emergency transfer cards there.',
      takeaway:
        'Bind values separately and select only the fields the reader needs. Test with a different input before relying on a query.',
      deeper:
        'Parameter binding separates data from SQL syntax. It does not grant permissions. On a server such as PostgreSQL or MySQL, an administrator can GRANT or REVOKE privileges. SQLite has no equivalent user system. Integer cents here avoid floating-point rounding. Server databases also offer exact decimal types.',
      bridge: 'Can you reconstruct the final journey using the transfer cards at N4?',
      follow: 'Reuse a parameter in a report that needs a total instead of a name.',
      steps: [
        lead(
          'quote',
          'Read the signed slips',
          'Return tag for every slip signed by the supplied agent. The starter treats the placeholder as literal text.',
          "SELECT tag FROM dispatch WHERE agent=':value';",
          'SELECT tag FROM dispatch WHERE agent=:value;',
          'The value already contains its own punctuation.',
          'Remove the single quotes around :value.',
          'SQLite binds the entire name, apostrophe included, as one text value.',
          person,
        ),
        lead(
          'restrict',
          'Limit the public search',
          'For the supplied tag, return just the dock for each public slip. Public rows have public=1.',
          'SELECT * FROM dispatch WHERE tag=:value;',
          'SELECT dock FROM dispatch WHERE tag=:value AND public=1;',
          'A valid search can still reveal too much.',
          'Select dock and require public=1 after matching the tag.',
          'The filter restricts rows. The column list excludes agent and cost.',
          location,
        ),
        lead(
          'proof',
          'Find the dispatch witness',
          'Using the supplied agent, return the tag and dock for every public slip they signed. Exclude private rows even if the name matches.',
          'SELECT tag, dock FROM dispatch;',
          'SELECT tag,dock FROM dispatch WHERE agent=:value AND public=1;',
          'The next name might match several public slips.',
          'Use agent=:value together with a separate flag condition.',
          'Binding handles the name as data. The explicit sharing condition keeps private slips out of the result.',
          person,
        ),
      ],
      reviews: [
        lead(
          'cost',
          'Add a parcel’s fees',
          'Return one integer total in cents across all slips for the supplied tag.',
          'SELECT cents FROM dispatch WHERE tag=:value;',
          'SELECT SUM(cents) FROM dispatch WHERE tag=:value;',
          'A parcel can have several charges.',
          'Sum cents after filtering on tag.',
          'Integer minor units keep these additions exact.',
          location,
        ),
        lead(
          'private',
          'Count the private slips',
          'For the supplied agent return only the count of private slips, where public=0.',
          'SELECT COUNT(*) FROM dispatch;',
          'SELECT COUNT(*) FROM dispatch WHERE agent=:value AND public=0;',
          'Do not expose details from private rows.',
          'Combine the agent test with public=0, then count.',
          'The aggregate returns a number without listing individual records.',
          person,
        ),
        lead(
          'minimum',
          'Set a fee threshold',
          'Return tag and cents for each slip charging at least the supplied number of cents.',
          'SELECT tag,cents FROM dispatch WHERE cents>100;',
          'SELECT tag,cents FROM dispatch WHERE cents>=:value;',
          'Equality belongs at the boundary.',
          'Use >= with the numeric placeholder.',
          'A bound number works in a range condition just as text works in an equality test.',
          { bind: [130, 205] },
        ),
        lead(
          'dispatch',
          'Filter a dock prefix',
          'The supplied value is the first letter of a dock. Return distinct dock names beginning with it. In SQLite, || joins strings.',
          'SELECT dock FROM dispatch WHERE dock=:value;',
          "SELECT DISTINCT dock FROM dispatch WHERE dock LIKE :value || '%';",
          'Append a wildcard to the bound prefix.',
          "Use LIKE with :value || '%' and remove duplicates.",
          'The percent sign matches the rest of the dock code. The input remains a separate value.',
          { bind: ['N', 'W'] },
        ),
      ],
    },
  ],
}
