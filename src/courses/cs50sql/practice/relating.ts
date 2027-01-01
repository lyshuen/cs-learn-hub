import { study, table, p, q } from './model'
const fleet = {
  note: 'Two boats share a name. A boarding records a group size. Each inspection is an independent event. Compare the rows before you add anything.',
  diagram: ['boats.id → boardings.boat', 'boats.id → inspections.boat'],
  file: {
    tables: [
      table(
        'boats',
        ['id INTEGER PRIMARY KEY', 'name TEXT'],
        [
          [1, 'Gull'],
          [2, 'Gull'],
          [3, 'Swift'],
        ],
      ),
      table(
        'boardings',
        ['id INTEGER PRIMARY KEY', 'boat INTEGER NOT NULL REFERENCES boats(id)', 'people INTEGER'],
        [
          [1, 1, 3],
          [2, 1, 3],
          [3, 2, 5],
        ],
      ),
      table(
        'inspections',
        ['id INTEGER PRIMARY KEY', 'boat INTEGER NOT NULL REFERENCES boats(id)'],
        [
          [1, 1],
          [2, 1],
          [3, 3],
        ],
      ),
    ],
    change:
      "INSERT INTO inspections VALUES(4,1); INSERT INTO boats VALUES(4,'Kite'); INSERT INTO boardings VALUES(4,2,1); INSERT INTO inspections VALUES(5,3);",
  },
}
export const totals = study(
  'totals',
  'The duplicate inspection',
  'Why did six passengers turn into twelve?',
  'parcels',
  fleet,
  'Joining two event lists pairs every matching row. Sum at the level of a boat before attaching other totals.',
  [
    p(
      'Join boardings and inspections on boat. How many pairs for boat 1?',
      '4 pairs',
      '2 pairs',
      'Two groups each meet both inspection rows.',
      '1 pair',
    ),
    q(
      'Expose the pairs. Return boarding id and inspection id for boat 1.',
      'SELECT b.id,i.id FROM boardings b JOIN inspections i ON b.boat=i.boat WHERE b.boat=1',
      'The pair of event IDs exposes every repetition.',
      {},
      'SELECT * FROM boardings b JOIN inspections i ON b.boat=i.boat',
    ),
    q(
      'Return boat id, name and total passengers for every boat. Include zero. An inspection can repeat without a new boarding.',
      'SELECT b.id,b.name,COALESCE(SUM(x.people),0) FROM boats b LEFT JOIN boardings x ON x.boat=b.id GROUP BY b.id',
      'A boarding contributes once. COALESCE gives a missing sum a zero.',
      {},
      '',
      p(
        'Why would SUM(DISTINCT people) fail?',
        'Two real groups can have equal sizes',
        'Boat names must be unique',
        'Both three-person groups should count.',
      ),
    ),
    p(
      'Another inspection arrives for an empty boat. Its passenger total?',
      'Still zero',
      'One passenger',
      'An inspection supplies no passenger record.',
    ),
    p(
      'A visitor log has four scans for two distinct badges. Which count gives people if everyone has one badge?',
      'COUNT(DISTINCT badge)',
      'COUNT(*)',
      'Repeated observations do not imply new visitors.',
    ),
    p(
      'Two Gulls collapse into one row. What went wrong?',
      'Grouping by name',
      'Grouping by boat id',
      'Names are shared labels. Only the identifier separates the two boats.',
    ),
    q(
      'For every boat return its id, number of inspections and number of boarding events, including zeros.',
      'SELECT id,(SELECT count(*) FROM inspections WHERE boat=boats.id),(SELECT count(*) FROM boardings WHERE boat=boats.id) FROM boats',
      'Two independent counts avoid multiplying the event lists.',
    ),
  ],
)

const log = {
  note: 'An unassigned call has no boat. Left and right refer to table position in the query. The register still includes boats that never called.',
  diagram: ['boats.id → calls.boat (optional)'],
  file: {
    tables: [
      table(
        'boats',
        ['id INTEGER PRIMARY KEY', 'name TEXT'],
        [
          [1, 'Bee'],
          [2, 'Bee'],
          [3, 'Ray'],
        ],
      ),
      table(
        'calls',
        ['id INTEGER PRIMARY KEY', 'boat INTEGER REFERENCES boats(id)', 'port TEXT'],
        [
          [11, 1, 'A'],
          [12, 1, 'B'],
          [13, 2, 'B'],
          [14, null, 'A'],
        ],
      ),
    ],
    change:
      "INSERT INTO boats VALUES(4,'Sky');INSERT INTO calls VALUES(15,4,'A'),(16,1,'A'),(17,NULL,'B');",
  },
}
export const relating = [
  study(
    'edges',
    'Read both ends of a link',
    'Can a call exist without a boat in the register?',
    'gauge',
    log,
    'Each known foreign key points to one unique parent. Several children can share that parent. Nullable links may be absent.',
    [
      p(
        'Which column must distinguish two boats called Bee?',
        'boats.id',
        'boats.name',
        'The name repeats. The primary key cannot.',
      ),
      q(
        'List ids of calls with no boat assigned.',
        'SELECT id FROM calls WHERE boat IS NULL',
        'The optional link is on the child.',
        {},
        'SELECT * FROM calls',
      ),
      q(
        'Report call id and boat name for every assigned call.',
        'SELECT c.id,b.name FROM calls c JOIN boats b ON c.boat=b.id',
        'Follow the reference from the child to its parent.',
      ),
      p(
        'Can a known boat have zero calls?',
        'Yes, even if every call needs a boat',
        'No, every boat must call',
        'The foreign key constrains each child.',
      ),
      p(
        'Read backwards from boat 1. How many calls?',
        'Two',
        'One',
        'Two call rows contain a 1 in boat.',
      ),
      p(
        'A clerk sets calls.boat UNIQUE. What becomes impossible?',
        'A second call by one boat',
        'A second boat with the same name',
        'Uniqueness on the child would limit each known parent to one call.',
      ),
      q(
        'List boat ids with no calls.',
        'SELECT id FROM boats b WHERE NOT EXISTS(SELECT 1 FROM calls WHERE boat=b.id)',
        'Check for the absence of a child, one parent at a time.',
      ),
    ],
  ),
  study(
    'pairs',
    'Count the pairs',
    'How many matches can one key create?',
    'edges',
    log,
    'Count one result for each matching pair. Matching display names is different from matching keys.',
    [
      p(
        'How many rows in a join of boats.id to calls.boat using only matches?',
        '3',
        '4',
        'Call 14 has no match.',
        '2',
      ),
      q(
        'Show the matched ids in pairs, boat id first.',
        'SELECT b.id,c.id FROM boats b JOIN calls c ON b.id=c.boat',
        'Trace one output per matching call.',
        {},
        'SELECT * FROM boats b JOIN calls c ON b.id=c.boat',
      ),
      q(
        'Return total matched pairs then the number of distinct boats represented.',
        'SELECT COUNT(*),COUNT(DISTINCT b.id) FROM boats b JOIN calls c ON b.id=c.boat',
        'Multiple calls count once for a distinct boat.',
      ),
      p(
        'A new call references boat 2. How many extra matches?',
        'One',
        'Two',
        'Only one parent has id 2.',
      ),
      p(
        'Which join can pair two different boats?',
        'A self-join on name',
        'A self-join on primary key',
        'Two boats can share a label.',
      ),
      p(
        'A count by distinct name says one boat called. What was lost?',
        'The second Bee',
        'The second port',
        'Both Bees share text but have separate ids.',
      ),
      q(
        'Find pairs of different boats with the same name. Show lower id then higher id, once per pair.',
        'SELECT a.id,b.id FROM boats a JOIN boats b ON a.name=b.name AND a.id<b.id',
        'A strict ordering drops self-pairs and mirror pairs.',
      ),
    ],
  ),
  study(
    'outer',
    'Keep the unmatched side',
    'Which rows disappear when the register changes sides?',
    'passes',
    log,
    'LEFT preserves the first side. RIGHT preserves the second. FULL keeps unmatched records from both.',
    [
      p(
        'Boats LEFT JOIN calls. What appears for Ray?',
        'A boat with a NULL call',
        'No row',
        'The left side survives.',
      ),
      q(
        'Keep every boat. Return boat id and matching call id.',
        'SELECT b.id,c.id FROM boats b LEFT JOIN calls c ON b.id=c.boat',
        'The unmatched boat receives NULL.',
        {},
        'SELECT b.id,c.id FROM boats b JOIN calls c ON b.id=c.boat',
      ),
      q(
        'Return boat id then call id, preserving unmatched rows on both sides.',
        'SELECT b.id,c.id FROM boats b FULL JOIN calls c ON b.id=c.boat',
        'FULL includes unassigned calls and silent boats.',
      ),
      p(
        'Does a FULL join match two NULL keys?',
        'No, both remain unmatched',
        'Yes, they merge',
        'Equality on missing values is unknown.',
      ),
      p(
        'Which is equivalent to boats LEFT JOIN calls with the same condition?',
        'calls RIGHT JOIN boats',
        'calls LEFT JOIN boats',
        'Swap both the sides and the direction.',
      ),
      p(
        'Replacing the join with CROSS produces how many rows here?',
        '12',
        '4',
        'Three boats times four calls.',
      ),
      q(
        'Keep all calls even if unassigned. Return call id then boat name.',
        'SELECT c.id,b.name FROM boats b RIGHT JOIN calls c ON c.boat=b.id',
        'A reversed left join is also valid.',
      ),
    ],
  ),
  study(
    'placement',
    'Move the filter',
    'Can a port filter erase a boat that never visited?',
    'outer',
    log,
    'ON limits the matches before missing rows are filled. WHERE filters the completed rows.',
    [
      p(
        "Keep all boats, matching only calls to A. Which clause gets port='A'?",
        'ON',
        'WHERE',
        'Filtering afterwards would discard a NULL-filled row.',
      ),
      q(
        'List boat id and call id only for matches at A.',
        "SELECT b.id,c.id FROM boats b JOIN calls c ON b.id=c.boat WHERE c.port='A'",
        'Here unmatched rows are unnecessary.',
        {},
        'SELECT b.id,c.id FROM boats b JOIN calls c ON b.id=c.boat',
      ),
      q(
        'List every boat id and its A call ids. Keep a NULL for boats without A calls.',
        "SELECT b.id,c.id FROM boats b LEFT JOIN calls c ON b.id=c.boat AND port='A'",
        'A B-only boat must survive alongside a silent boat.',
      ),
      p('Which value appears for boat 2 in the filtered join?', 'NULL', '13', 'Its only port is B.'),
      p(
        'Filter calls to A inside a subquery before joining. Which clause is this like?',
        'A port condition in ON',
        'A port condition in the final WHERE',
        'Either limits the right side first.',
      ),
      p(
        "Why does WHERE port='A' OR port IS NULL still lose boat 2?",
        'A B row already matched',
        'Its name was duplicated',
        'A matched B row prevents NULL filling.',
      ),
      q(
        'Show ids of boats with no B call, even if they called elsewhere.',
        "SELECT b.id FROM boats b LEFT JOIN calls c ON c.boat=b.id AND port='B' WHERE c.id IS NULL",
        'Limit the matches then test a non-null child key.',
      ),
    ],
  ),
  study(
    'groups',
    'Set a group threshold',
    'When do you count calls before filtering?',
    'placement',
    log,
    'WHERE selects rows. GROUP BY forms groups. HAVING selects groups after aggregation.',
    [
      p('How many boats have at least two assigned calls?', 'One', 'Two', 'Only id 1 appears twice.'),
      q(
        'Give boat id and call count for each assigned boat that called.',
        'SELECT boat,COUNT(*) FROM calls WHERE boat IS NOT NULL GROUP BY boat',
        'Filter unassigned calls before counting.',
        {},
        'SELECT boat FROM calls',
      ),
      q(
        'Give port and count for ports with at least two assigned calls.',
        'SELECT port,COUNT(*) FROM calls WHERE boat IS NOT NULL GROUP BY port HAVING COUNT(*)>=2',
        'A port qualifies on its group count.',
      ),
      p('Does a group with exactly two qualify?', 'Yes', 'No', 'At least includes equality.'),
      p(
        'Which expression counts known boats once per port?',
        'COUNT(DISTINCT boat)',
        'COUNT(port)',
        'Distinct ignores repeat visits by the same boat.',
      ),
      p(
        'COUNT(*) reports one call for a silent boat after a left join. What should be counted?',
        'The call id',
        'The boat id',
        'The preserved row has no call id.',
      ),
      q(
        'Return every boat id with its number of different ports.',
        'SELECT b.id,COUNT(DISTINCT port) FROM boats b LEFT JOIN calls c ON c.boat=b.id GROUP BY b.id',
        'The empty set of known ports counts as zero.',
      ),
    ],
  ),
  study(
    'nested',
    'A missing member',
    'Why can NOT IN lose every unlisted boat?',
    'parcels',
    log,
    'A NULL in a membership list can make a non-match unknown. NOT EXISTS tests whether a matching row exists.',
    [
      p(
        'Evaluate 3 NOT IN (1,2,NULL).',
        'Unknown',
        'True',
        'The absent value could represent 3.',
        'False',
      ),
      q(
        'Find ids of boats that called B using a nested lookup.',
        "SELECT id FROM boats WHERE id IN(SELECT boat FROM calls WHERE port='B')",
        'Membership keeps each parent once.',
        { terms: ['IN', 'SELECT'] },
        'SELECT id FROM boats',
      ),
      q(
        'Return id and name of boats with no call at A. Handle unassigned calls.',
        "SELECT id,name FROM boats b WHERE NOT EXISTS(SELECT 1 FROM calls c WHERE c.boat=b.id AND port='A')",
        'A missing foreign key cannot satisfy the correlation.',
      ),
      p(
        'A lookup returns no rows. Is 3 IN that set true?',
        'No',
        'Yes',
        'An empty relation contains no candidate.',
      ),
      p(
        'A list includes 2 and NULL. What is 2 IN that list?',
        'True',
        'Unknown',
        'One actual match settles the test.',
      ),
      p(
        'How can a NOT IN subquery over boat keys avoid poisoning the result?',
        'Remove NULL keys inside the subquery',
        'Sort NULL last',
        'Position never changes the truth value.',
      ),
      q(
        'Return each boat name once if some boat with that name has at least two calls.',
        'SELECT DISTINCT name FROM boats WHERE id IN (SELECT boat FROM calls GROUP BY boat HAVING COUNT(*)>=2)',
        'Group by identity first, then project distinct names.',
      ),
    ],
  ),
  totals,
]
