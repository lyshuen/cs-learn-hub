import { p, q, study, table } from './model'
const orders = {
  note: 'One manifest row is one shipment. Units cost 3 credits each. A permit is 1 for cleared cargo and 0 otherwise. Blank labels were inspected. NULL means unknown.',
  file: {
    tables: [
      table(
        'cargo',
        ['id INTEGER PRIMARY KEY', 'label TEXT', 'dock TEXT', 'units INTEGER', 'permit INTEGER'],
        [
          [8, 'A2', 'E', 4, 1],
          [2, 'A2', 'W', 4, 0],
          [3, 'A12', 'E', 6, 1],
          [4, '', 'N', 3, 1],
          [5, null, 'W', 6, 1],
          [6, 'A', 'N', 7, 0],
        ],
      ),
    ],
    change:
      "INSERT INTO cargo VALUES(9,'AB','N',5,1),(10,'BA','W',8,1),(11,'','E',4,0),(12,NULL,'E',6,0),(13,'A2','E',4,1);",
  },
}
const order = { ordered: true }
export const querying = [
  study(
    'manifest',
    'Open the harbour manifest',
    'What does a row in the harbour manifest stand for?',
    'library',
    {
      ...orders,
      dialect: [
        [
          'SQLite shell · example',
          '.open harbour.db\n.tables\ncargo\n.schema cargo\nCREATE TABLE cargo(id INTEGER PRIMARY KEY,label TEXT,dock TEXT,units INTEGER,permit INTEGER);',
        ],
        ['SQL in the editor', 'SELECT * FROM cargo LIMIT 2;'],
      ],
    },
    'Use the table structure for declared types. Follow the primary key to identify a shipment.',
    [
      p(
        'Two lines say A2. How many shipments are these?',
        'Two',
        'One',
        'The IDs differ even though the labels match.',
      ),
      q(
        'Return id and label for each shipment.',
        'SELECT id,label FROM cargo',
        'Each result row pairs an identifier with a possibly shared label.',
        {},
        'SELECT * FROM cargo;',
      ),
      q(
        'Give the dock and unit count for shipment 8.',
        'SELECT dock,units FROM cargo WHERE id=8',
        'Filter by the unique key to get just one shipment.',
      ),
      p(
        'Does an absent label erase a shipment?',
        'No, its id is present',
        'Yes, it loses its row',
        'Only the label is unknown.',
      ),
      p(
        'Which shell instruction reveals declared types?',
        '.schema cargo',
        '.tables',
        'The schema lists declarations. The table list gives names.',
      ),
      p(
        'A clerk calls units a text field. Which declaration settles it?',
        'units INTEGER',
        'label TEXT',
        'The declaration belongs to its named column.',
      ),
      q(
        'Find the shipment IDs for all A2 labels.',
        "SELECT id FROM cargo WHERE label='A2'",
        'Quotes distinguish text from a column name.',
      ),
    ],
  ),
  study(
    'tickets',
    'Print a ticket',
    'Why can adding one column bring duplicates back?',
    'manifest',
    orders,
    'DISTINCT compares the entire selected row. AS names a result without editing the source.',
    [
      p(
        'Select distinct labels for the two A2 shipments. How many lines?',
        'One',
        'Two',
        'Both project to the same text.',
      ),
      q(
        'List each different dock once.',
        'SELECT DISTINCT dock FROM cargo',
        'Project the dock alone before removing repeats.',
        {},
        'SELECT dock FROM cargo',
      ),
      q(
        'Print unique combinations of dock and total price. Name the columns dock and price.',
        'SELECT DISTINCT dock,units*3 AS price FROM cargo',
        'Three credits per unit. DISTINCT drops only an identical pair.',
        { names: true },
      ),
      p(
        'Two tickets have identical prices but different docks. Keep how many pairs?',
        'Two pairs',
        'One pair',
        'The dock is part of each pair.',
      ),
      p(
        'Where does price exist after the query?',
        'In the result heading',
        'As a stored column',
        'AS labels the result of this calculation.',
      ),
      p(
        'Adding id stops duplicates collapsing. Why?',
        'Every id is unique',
        'Multiplication stopped working',
        'A key makes every selected tuple different.',
      ),
      q(
        'Return each unit count and its doubled value once, headed units and doubled.',
        'SELECT DISTINCT units,units*2 AS doubled FROM cargo',
        'Deduplicate the projected pair, without the shipment id.',
        { names: true },
      ),
    ],
  ),
  study(
    'cargo',
    'Clear a cargo gate',
    'Which dock rule accidentally admits an unapproved load?',
    'tickets',
    orders,
    'AND binds more tightly than OR. Group alternatives before applying a shared limit.',
    [
      p('Is 4 inside BETWEEN 4 AND 6?', 'Yes', 'No', 'BETWEEN includes both bounds.'),
      q(
        'Return ids for quantities 4 through 6 inclusive.',
        'SELECT id FROM cargo WHERE units BETWEEN 4 AND 6',
        'The lower and upper tests include equality.',
        {},
        'SELECT id FROM cargo WHERE units > 4',
      ),
      q(
        'Return ids from E or W only when cleared and carrying 4 through 6 units inclusive.',
        "SELECT id FROM cargo WHERE (dock='E' OR dock='W') AND permit=1 AND units BETWEEN 4 AND 6",
        'Apply both shared conditions to both docks.',
      ),
      p(
        'A cleared W shipment has 6 units. Does it qualify?',
        'Yes, exactly at the limit',
        'No, too many',
        'Equality is allowed at the upper end.',
      ),
      p(
        'Which expression groups E and W in one membership test?',
        "dock IN ('E','W')",
        "dock='E' AND dock='W'",
        'One shipment has only one dock.',
      ),
      p(
        'Why does E OR W AND cleared let an uncleared E pass?',
        'AND applies only to W',
        'OR requires both docks',
        'Parenthesise the two dock tests.',
      ),
      q(
        'List ids outside the 4–6 range or lacking a permit.',
        'SELECT id FROM cargo WHERE units NOT BETWEEN 4 AND 6 OR permit=0',
        'Either reason is sufficient for a refusal.',
      ),
    ],
  ),
  study(
    'labels',
    'Read a torn label',
    'Can a wildcard match a label with no characters?',
    'cargo',
    orders,
    'An underscore consumes one character. Percent can consume none. A NULL comparison is unknown.',
    [
      p("Does A match LIKE 'A%'?", 'Yes', 'No', 'The suffix may have zero characters.'),
      q(
        'Return ids for known labels starting with A.',
        "SELECT id FROM cargo WHERE label LIKE 'A%'",
        'The prefix is fixed. The remaining length is open.',
        {},
        "SELECT id FROM cargo WHERE label='A'",
      ),
      q(
        'Return id and dock for labels beginning with A followed by exactly one character.',
        "SELECT id,dock FROM cargo WHERE label LIKE 'A_'",
        'One wildcard consumes one following character.',
      ),
      p(
        "Which value matches LIKE '%'?",
        'Empty text',
        'NULL',
        'An empty string still has a known length.',
      ),
      p(
        'How do you recognise an unknown label?',
        'label IS NULL',
        'label = NULL',
        'An equality comparison with NULL does not become true.',
      ),
      p(
        "Why does LIKE '%A%' find BA?",
        'It allows characters before A',
        'It ignores all letters',
        'Percent on both sides permits any surrounding text.',
      ),
      q(
        'Return ids of both blank and unknown labels.',
        "SELECT id FROM cargo WHERE label='' OR label IS NULL",
        'Test empty text and missing data separately.',
      ),
    ],
  ),
  study(
    'podium',
    'Report a tie',
    'When does the fastest boat win without a tie-break?',
    'courier',
    {
      note: 'Lower minutes are faster. NULL means no finish. Use boat id for a deterministic tie-break only when one result is needed.',
      file: {
        tables: [
          table(
            'race',
            ['boat INTEGER PRIMARY KEY', 'minutes INTEGER'],
            [
              [5, 8],
              [2, 8],
              [4, 12],
              [3, null],
            ],
          ),
        ],
        change: 'INSERT INTO race VALUES(7,6),(1,6),(6,8);',
      },
    },
    'For all winners compare with the extreme value. For one winner define the complete sort order.',
    [
      p(
        'How many boats share the best recorded time?',
        'Two',
        'One',
        'Boats 2 and 5 both took eight minutes.',
      ),
      q(
        'Return one fastest finisher, smallest id first on ties. Show boat only.',
        'SELECT boat FROM race WHERE minutes IS NOT NULL ORDER BY minutes,boat LIMIT 1',
        'Exclude missing times before sorting.',
        order,
        'SELECT boat FROM race ORDER BY minutes LIMIT 1',
      ),
      q(
        'Return boat and minutes for every fastest finisher.',
        'SELECT boat,minutes FROM race WHERE minutes=(SELECT MIN(minutes) FROM race)',
        'The minimum is a value. More than one boat can share it.',
      ),
      p(
        'All times are NULL. How many winners satisfy minutes = MIN(minutes)?',
        'None',
        'All boats',
        'No comparison with an unknown minimum is true.',
      ),
      p(
        'What measure ranks the slowest finisher first?',
        'Descending minutes',
        'Ascending minutes',
        'A longer elapsed time ranks first in descending order.',
      ),
      p(
        'Why is LIMIT 1 alone unreliable?',
        'It defines no ranking',
        'It forces alphabetical order',
        'Rows have no promised order without ORDER BY.',
      ),
      q(
        'List all finishers by time then boat id, both ascending. Show boat only.',
        'SELECT boat FROM race WHERE minutes IS NOT NULL ORDER BY minutes,boat',
        'The second key breaks equal-time ties.',
        order,
      ),
    ],
  ),
  study(
    'gauge',
    'Audit a tide gauge',
    'Does a reading of zero belong in the mean?',
    'podium',
    {
      note: 'Gauge values measure centimetres. A working gauge can report zero. The changed station sends readings in another order and loses a zero.',
      file: {
        tables: [
          table(
            'levels',
            ['seq INTEGER', 'cm INTEGER'],
            [
              [1, 6],
              [2, 0],
              [3, null],
              [4, 9],
            ],
          ),
        ],
        change: 'DELETE FROM levels; INSERT INTO levels VALUES(4,9),(3,NULL),(2,NULL),(1,6);',
      },
    },
    'COUNT(column) and AVG(column) ignore NULL. COUNT(*) measures records even when the measurement is missing.',
    [
      p('How many actual measurements arrived?', 'Three', 'Four', 'Six, zero and nine are observed.'),
      q(
        'Return row count then measurement count.',
        'SELECT count(*),count(cm) FROM levels',
        'The gap counts missing measurements.',
        {},
        'SELECT count(*) FROM levels',
      ),
      q(
        'Report the number of actual readings and their mean, in that order.',
        'SELECT COUNT(cm),AVG(cm) FROM levels',
        'AVG divides by the count of known values.',
        {},
        '',
        p(
          'A zero becomes NULL. Which denominator changes?',
          'Known readings fall from three to two',
          'Rows fall from four to three',
          'The record remains while its measurement disappears.',
        ),
      ),
      p('What does AVG return for only unknown readings?', 'NULL', '0', 'There is no denominator.'),
      p(
        'Which quantity stays at 15 after losing the zero?',
        'Sum',
        'Mean',
        'Removing zero does not change the numerator.',
      ),
      p(
        'Why is WHERE cm > 0 misleading?',
        'It loses valid zeroes',
        'It includes unknowns',
        'A zero is a measured height.',
      ),
      q(
        'Return missing count then maximum known height.',
        'SELECT COUNT(*)-COUNT(cm),MAX(cm) FROM levels',
        'The count difference measures gaps independently of the highest tide.',
      ),
    ],
  ),
]
