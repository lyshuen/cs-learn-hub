import type { PracticeCase } from '../../engine/types'

type Pair = [hint: string, guide: string]
interface Coaching {
  practice: PracticeCase & { code: string }
  hint: string
  guide: string
  project: string
  // Opening, guided exercise, then four reviews. The challenge has its own pair above.
  steps?: [Pair, Pair, Pair, Pair, Pair, Pair]
}

export const coaching: Record<string, Coaching> = {
  'cs50sql-library': {
    practice: {
      code: "SELECT id FROM loans\nWHERE title='Map' AND hour IS NULL;",
      prompt: 'Which single loan ID survives both tests?',
      answer: '2',
      misconception: '1',
      feedback: 'Zero records a real return at midnight. Look for an absent hour.',
      reason: 'Row 2 has the requested title and no hour. Row 3 lacks an hour but has the wrong title.',
      cue: 'NULL means no return was recorded. Zero is a real hour, midnight. Check the title and the return field separately.',
      tables: [
        {
          name: 'loans',
          columns: ['id', 'title', 'hour'],
          rows: [
            [1, 'Map', 0],
            [2, 'Map', null],
            [3, 'Sky', null],
          ],
        },
      ],
    },
    hint: 'Which entry records midnight, and which has no observation?',
    guide:
      'Make two yes/no columns for the title and the missing hour. Keep an ID only where both marks are yes.',
    project:
      'Make a lost-book list for a different title. Test a midnight return, an open loan and an unrelated open loan. Only one belongs on the list.',
  },
  'cs50sql-manifest': {
    practice: {
      code: 'SELECT units FROM loads WHERE id=8;',
      prompt: 'How many units does the selected shipment carry?',
      answer: '6',
      misconception: '10',
      feedback: 'Sharing a dock does not combine these shipments.',
      reason: 'The id selects the second row. Its units cell contains 6.',
      cue: 'Use the header to name the fields, then follow one row sideways to read a shipment.',
      tables: [
        {
          name: 'loads',
          columns: ['id', 'dock', 'units'],
          rows: [
            [7, 'E', 4],
            [8, 'E', 6],
          ],
        },
      ],
    },
    hint: 'Which field distinguishes two shipments at the same dock?',
    guide:
      'Find row 8 by its identifier. Cover every column except the two requested fields and read them in ticket order.',
    project:
      'Write a lookup for a dispatcher who knows a shipment ID. Add another shipment with the same label and verify the lookup still returns one row.',
    steps: [
      ['Compare the IDs.', 'Count separate records even when their labels agree.'],
      ['Which headings are requested?', 'Keep both fields in order and leave all rows eligible.'],
      ['Look past the empty cell.', 'Check whether an ID still identifies that row.'],
      ['Look for a definition.', 'Choose the shell command that prints table creation SQL.'],
      ['Locate units in the schema.', 'Read its declared type beside the field name.'],
      ['Can a label repeat?', 'Filter by the exact label but keep each matching identifier.'],
    ],
  },
  'cs50sql-tickets': {
    practice: {
      code: 'SELECT COUNT(*) FROM (\n SELECT DISTINCT d,n*3 FROM sales);',
      prompt: 'How many different tickets remain?',
      answer: '2',
      misconception: '1',
      feedback: 'The dock is printed alongside the price. Compare both fields.',
      reason:
        'The two East tickets match completely. The West ticket has the same price but a different dock.',
      cue: 'Compute each printed field before comparing whole rows for duplicates.',
      tables: [
        {
          name: 'sales',
          columns: ['d', 'n'],
          rows: [
            ['E', 2],
            ['E', 2],
            ['W', 2],
          ],
        },
      ],
    },
    hint: 'Could two tickets show the same price but belong to different docks?',
    guide:
      'Sketch the finished ticket headings first. Calculate a price for each load, then cross out repeated pairs.',
    project:
      'Build a fare board with a new unit price. Show that identical fares at different docks survive while duplicate tickets at one dock collapse.',
    steps: [
      ['Cover the shipment IDs.', 'Compare only the visible label cells.'],
      ['Which field belongs on the list?', 'Project the location alone before removing repeats.'],
      ['Compare the complete ticket.', 'Mark a duplicate only when every displayed field agrees.'],
      ['Inspect the original schema.', 'Contrast a result heading with a column added to storage.'],
      ['What differs between the records?', 'Compare the full output tuples after adding the key.'],
      [
        'Start with one sample quantity.',
        'Compute its double alongside it and label the expression before deduplicating.',
      ],
    ],
  },
  'cs50sql-cargo': {
    practice: {
      code: "SELECT COUNT(*) FROM crates\nWHERE d IN ('E','W') AND ok=1\n AND n BETWEEN 4 AND 6;",
      prompt: 'How many crates pass the gate?',
      answer: '1',
      misconception: '2',
      feedback: 'An eligible dock alone cannot clear an unapproved or oversized crate.',
      reason: 'Only West passes all three tests. The lower endpoint counts.',
      cue: 'Treat the dock choices as one gate. Every accepted row must also pass the other gates.',
      tables: [
        {
          name: 'crates',
          columns: ['d', 'ok', 'n'],
          rows: [
            ['E', 0, 5],
            ['W', 1, 4],
            ['E', 1, 7],
          ],
        },
      ],
    },
    hint: 'Would an uncleared East shipment get through your expression?',
    guide:
      'Mark dock, permit and size separately. Try an East row with no permit and a West row exactly at the upper bound.',
    project:
      'Write a clearance list for a new size band. Test both endpoints and one shipment with no permit at each accepted dock.',
    steps: [
      ['Locate the lower bound.', 'Compare the value with both endpoints using inclusive tests.'],
      ['Mark the range on a number line.', 'Include the two endpoints and copy only the IDs.'],
      ['Inspect the upper endpoint.', 'Test dock, clearance and size independently.'],
      ['Which field has alternatives?', 'Look for one comparison against a list of permitted docks.'],
      [
        'Check operator precedence.',
        'Group the tighter operation first and see which dock skips clearance.',
      ],
      [
        'Try a cleared crate of size three.',
        'Either a failed size test or a failed permit test is enough to include it.',
      ],
    ],
  },
  'cs50sql-labels': {
    practice: {
      code: "SELECT t FROM tags WHERE t LIKE 'A_';",
      prompt: 'Which label matches? Enter the letters only.',
      answer: 'AX',
      misconception: 'AX9',
      feedback: 'Count how many characters the underscore can consume.',
      reason:
        'The A occupies the first position and the underscore consumes exactly one more. NULL cannot confirm a match.',
      cue: 'Draw a box for each required character. A percent sign can span any number of boxes, including none.',
      tables: [
        {
          name: 'tags',
          columns: ['t'],
          rows: [['A'], ['AX'], ['AX9'], [null]],
        },
      ],
    },
    hint: 'How long may the entire label be?',
    guide:
      'Try the shortest label, one with a suffix of length one, and a longer one. Choose a pattern that accepts only the middle length.',
    project: 'Find labels beginning with B and exactly two more characters. Check B, B7, B72 and B721.',
    steps: [
      ['Count characters after A.', 'Try a suffix of length zero against the percent wildcard.'],
      ['Where must A occur?', 'Anchor the literal at the beginning and leave room for any suffix.'],
      [
        'Distinguish empty from unknown.',
        'Try the wildcard against a string with no characters and a missing cell.',
      ],
      ['Is there a value to compare?', 'Look for a missing-value test instead of a text comparison.'],
      ['Read both wildcards.', 'Assign the leading B to the wildcard before A.'],
      [
        'Make two piles of labels.',
        'Combine the explicit empty-string test with the absent-value test.',
      ],
    ],
  },
  'cs50sql-courier': {
    practice: {
      code: 'SELECT id FROM stops WHERE h>17\nORDER BY h,id LIMIT 1;',
      prompt: 'Which stop ID wins?',
      answer: '2',
      misconception: '5',
      feedback: 'Two stops share the earliest eligible hour. Check the second sort key.',
      reason: 'Hour 17 is excluded. At 18 the smaller ID comes first, regardless of insertion order.',
      cue: 'Filter the candidate stops before sorting. A second key settles equal times.',
      tables: [
        {
          name: 'stops',
          columns: ['id', 'h'],
          rows: [
            [8, 17],
            [5, 18],
            [2, 18],
          ],
        },
      ],
    },
    hint: 'What happens to a stop exactly at the cutoff?',
    guide:
      'Cross out other routes and ineligible hours. Sort the survivors by time, settle ties, then read just the requested field.',
    project:
      'Build a next-departure lookup. Reverse the insertion order of two simultaneous stops and confirm the same stop wins.',
  },
  'cs50sql-podium': {
    practice: {
      code: 'SELECT COUNT(*) FROM race\nWHERE t=(SELECT MIN(t) FROM race);',
      prompt: 'How many finishers share first place?',
      answer: '2',
      misconception: '1',
      feedback: 'One winning time can belong to several boats.',
      reason: 'The minimum is 8. Both rows with that time pass the comparison.',
      cue: 'A summary finds a value. Comparing every original row with that value recovers all winners.',
      tables: [
        {
          name: 'race',
          columns: ['t'],
          rows: [[8], [8], [9]],
        },
      ],
    },
    hint: 'Is the winning time itself the entire report?',
    guide:
      'Find the smallest time on a separate line. Mark every original row equal to it before choosing the output fields.',
    project: 'Make a slowest-finisher report. Add a tie at the maximum and confirm both names appear.',
    steps: [
      ['Ignore missing times.', 'Tally every boat at the lowest recorded number.'],
      [
        'How is the tie broken?',
        'Sort by the measurement and then the identifier before taking one boat.',
      ],
      [
        'What is the minimum of no known times?',
        'Check whether equality with a missing value can ever be true.',
      ],
      ['Which boat took longer?', 'Compare the largest elapsed time with the smallest one.'],
      ['Inspect the order before truncation.', 'Imagine the records inserted in reverse order.'],
      [
        'Separate displayed and sorting fields.',
        'Print the requested boat field while sorting by time and then identity.',
      ],
    ],
  },
  'cs50sql-gauge': {
    practice: {
      code: 'SELECT AVG(h) FROM tide;',
      prompt: 'What mean does SQLite return? Enter the number without decimals.',
      answer: '3',
      misconception: '2',
      feedback: 'Check the denominator. A missing measurement contributes no observation.',
      reason: 'The sum is 6 across two readings. Zero counts, so the mean is 3.',
      cue: 'Separate the number of rows from the number of measurements. Count the same observations you average.',
      tables: [
        {
          name: 'tide',
          columns: ['h'],
          rows: [[0], [6], [null]],
        },
      ],
    },
    hint: 'Which denominator includes the missing measurements?',
    guide:
      'Mark every numeric cell, including zero. Count the marks and divide their sum by that count before choosing aggregates.',
    project:
      'Audit a sensor with zero, a gap and a positive reading. Then remove both real readings. Check that the count becomes zero and the mean is missing.',
    steps: [
      ['Mark every known reading.', 'Include the zero when counting observations.'],
      [
        'What can be counted on a blank row?',
        'Put a whole-row count beside a count of populated cells.',
      ],
      ['Can you divide by zero observations?', 'Distinguish an undefined mean from an observed zero.'],
      [
        'Compare sum and denominator.',
        'Remove zero from each calculation and see which quantity stays fixed.',
      ],
      [
        'Trace a real zero.',
        'Compare the observations kept by a positivity test with all measured ones.',
      ],
      [
        'Count the gaps first.',
        'Subtract known readings from all rows and inspect the highest real reading separately.',
      ],
    ],
  },
  'cs50sql-edges': {
    practice: {
      code: 'SELECT calls.id FROM calls JOIN boats\n ON calls.boat=boats.id;',
      prompt: 'Which call ID appears?',
      answer: '3',
      misconception: '7',
      feedback: 'The linking value identifies a boat. Check which table owns the requested ID.',
      reason: 'Call 3 points to boat 7. The join adds its name without replacing the call identity.',
      cue: 'Draw an arrow from the reference to the parent key. Read the output fields from the correct ends.',
      tables: [
        {
          name: 'boats',
          columns: ['id', 'name'],
          rows: [[7, 'Kite']],
        },
        {
          name: 'calls',
          columns: ['id', 'boat'],
          rows: [[3, 7]],
        },
      ],
    },
    hint: 'Do the two columns named id describe the same thing?',
    guide:
      'Start at a call, follow its boat reference, and write the original call number alongside the matched name.',
    project:
      'Produce a service sheet with two calls to one boat and an unassigned call. Explain which two rows have a boat name.',
    steps: [
      ['Can a name repeat?', 'Look for the stable parent key on both Bee records.'],
      ['Inspect the reference field.', 'Return the identity of each call that lacks a boat reference.'],
      ['Which end owns the reference?', 'Imagine inserting a boat before any call is made.'],
      [
        'Follow arrows into boat 1.',
        'Count the call rows pointing there rather than the single boat row.',
      ],
      ['Try assigning a second call.', 'Check whether the same parent value could appear twice.'],
      ['Start with all boat IDs.', 'Remove each ID for which you can find a matching call.'],
    ],
  },
  'cs50sql-pairs': {
    practice: {
      code: 'SELECT COUNT(*) FROM a JOIN b USING(k);',
      prompt: 'How many matching pairs form?',
      answer: '6',
      misconception: '3',
      feedback: 'Each left row gets its own full set of matches.',
      reason: 'Both left rows match three right rows, giving two groups of three.',
      cue: 'Write one line per matching pair before counting identities. Repeated keys can multiply the result.',
      tables: [
        {
          name: 'a',
          columns: ['k'],
          rows: [[1], [1]],
        },
        {
          name: 'b',
          columns: ['k'],
          rows: [[1], [1], [1]],
        },
      ],
    },
    hint: 'Can a single boat contribute several pairs?',
    guide:
      'Draw a tick for every match. In a second column tick a boat only the first time its ID appears.',
    project:
      'Join registrations and visits for a two-day event. Make one person visit three times and explain the difference between visits and visitors.',
    steps: [
      ['Trace each assigned call.', 'Count one line for every successful link to a boat.'],
      [
        'Which ID comes from which table?',
        'Follow the reference but display the two record identifiers.',
      ],
      ['How many parent rows share that ID?', 'Count the matching parents for the new call alone.'],
      [
        'Imagine two copies of the roster.',
        'Give each side a different role so two boat rows can be compared.',
      ],
      ['Can two IDs share a name?', 'Separate counting labels from counting identities.'],
      [
        'Draw a two-way pair.',
        'Require equal names and increasing IDs to remove self-pairs and mirror images.',
      ],
    ],
  },
  'cs50sql-passes': {
    practice: {
      code: 'SELECT id FROM passes LEFT JOIN visits\n ON id=p WHERE p IS NULL;',
      prompt: 'Which pass has no visit?',
      answer: '2',
      misconception: '1',
      feedback: 'Repeated visits still count as evidence of a match.',
      reason: 'Pass 1 has two real matches. Pass 2 gets an empty right side and survives the filter.',
      cue: 'A left join keeps an unmatched left row with missing right fields. Check a right field guaranteed present on a real match.',
      tables: [
        {
          name: 'passes',
          columns: ['id'],
          rows: [[1], [2]],
        },
        {
          name: 'visits',
          columns: ['p'],
          rows: [[1], [1]],
        },
      ],
    },
    hint: 'Which side must survive when the visit list is empty?',
    guide:
      'Draw a placeholder for each pass without a visit. Test the visit side for that placeholder, then read the pass ID from the preserved side.',
    project:
      'List members who never checked in. Empty the check-in table and verify that every member appears once.',
  },
  'cs50sql-outer': {
    practice: {
      code: 'SELECT COUNT(*) FROM a FULL JOIN b USING(k);',
      prompt: 'How many rows are in the reconciliation?',
      answer: '3',
      misconception: '2',
      feedback: 'Look for a key that occurs only in the right list.',
      reason: 'One shared key produces one pair. The two unmatched keys each contribute a separate row.',
      cue: 'Reconcile in three piles. Keep the matches, the left leftovers and the right leftovers.',
      tables: [
        {
          name: 'a',
          columns: ['k'],
          rows: [[1], [2]],
        },
        {
          name: 'b',
          columns: ['k'],
          rows: [[2], [3]],
        },
      ],
    },
    hint: 'Where would an unassigned call go if you kept only boats?',
    guide:
      'Sketch one example in each pile. Keep separate identifiers so a missing partner is visible on either side.',
    project:
      'Reconcile a roster with badge scans. Include one visitor outside the roster and one absent member. Show both exceptions.',
    steps: [
      ['Search the calls for Ray.', 'If no partner exists, inspect the empty fields beside the boat.'],
      ['Which side must survive?', 'Start from the boat list and allow a missing call ID.'],
      [
        'Evaluate equality with missing operands.',
        'Distinguish preserving a row from successfully pairing it.',
      ],
      [
        'Swap the table positions.',
        'Reverse the preserved direction so the same original table survives.',
      ],
      [
        'Ignore the key condition.',
        'Multiply the two table sizes because each row pairs with every other.',
      ],
      [
        'Start from the call register.',
        'Attach a name when the reference resolves and retain the call ID either way.',
      ],
    ],
  },
  'cs50sql-placement': {
    practice: {
      code: "SELECT COUNT(*) FROM boats LEFT JOIN calls\n ON id=b AND port='A';",
      prompt: 'How many boat rows survive?',
      answer: '2',
      misconception: '0',
      feedback: 'The port test limits matches. It does not discard boats.',
      reason: 'Neither boat matches an A call, so each gets one placeholder row.',
      cue: 'A match condition chooses partners. A result filter can remove an already preserved row.',
      tables: [
        {
          name: 'boats',
          columns: ['id'],
          rows: [[1], [2]],
        },
        {
          name: 'calls',
          columns: ['b', 'port'],
          rows: [[1, 'B']],
        },
      ],
    },
    hint: 'Should a boat with only B calls disappear?',
    guide:
      'Trace a B-only boat. Reject its unsuitable partner while forming pairs, then confirm the boat itself remains.',
    project:
      'List all staff alongside Monday shifts. Compare filtering during and after matching for a worker scheduled only on Tuesday.',
    steps: [
      [
        'When should unsuitable partners disappear?',
        'Contrast filtering candidate matches with filtering final rows.',
      ],
      ['Are unmatched boats requested here?', 'Build matched pairs and retain only the A calls.'],
      ['Inspect boat 2’s ports.', 'Decide what fills the call field when no eligible partner remains.'],
      [
        'When does the subquery run logically?',
        'Imagine passing an already shortened call list into the join.',
      ],
      [
        'Did the original join find a partner?',
        'A real B match prevents creation of a missing row before filtering.',
      ],
      [
        'Search specifically for B evidence.',
        'Exclude a boat if any B call exists even when another call is elsewhere.',
      ],
    ],
  },
  'cs50sql-groups': {
    practice: {
      code: 'SELECT p FROM calls WHERE b IS NOT NULL\nGROUP BY p HAVING COUNT(*)>=2;',
      prompt: 'Which port reaches the threshold?',
      answer: 'W',
      misconception: 'E',
      feedback: 'One East call has no assigned boat. Remove it before tallying.',
      reason: 'East has one assigned call. West has two, even though the boat repeats.',
      cue: 'Filter individual records first. Test a group total only after grouping.',
      tables: [
        {
          name: 'calls',
          columns: ['p', 'b'],
          rows: [
            ['E', 1],
            ['E', null],
            ['W', 2],
            ['W', 2],
          ],
        },
      ],
    },
    hint: 'Are you counting calls or unique boats?',
    guide:
      'Remove unassigned calls on paper. Make a tally per port and compare each finished tally with the minimum.',
    project:
      'Make a busy-port report with a threshold of three. Include one port with two assigned calls and one unassigned call.',
    steps: [
      ['Tally by boat ID.', 'Discard unassigned records before marking groups of two or more.'],
      ['Which rows have a real owner?', 'Group assigned calls by their reference and count each group.'],
      ['Read the threshold literally.', 'Compare exactly two with the smallest permitted size.'],
      ['Can one boat visit twice?', 'Within each port count different populated boat references.'],
      ['Inspect the placeholder row.', 'Choose a field populated only by a real call.'],
      [
        'Include the silent boats first.',
        'For each identity count distinct known ports on the call side.',
      ],
    ],
  },
  'cs50sql-parcels': {
    practice: {
      code: "SELECT c FROM sent INTERSECT SELECT c FROM seen\nEXCEPT SELECT 'C';",
      prompt: 'Which code remains?',
      answer: 'B',
      misconception: 'A',
      feedback: 'A sent code also needs a sighting.',
      reason: 'Only B belongs to both sets. Repeated entries collapse and the exclusion removes no B.',
      cue: 'Use one column with the same meaning in every list. Intersect the required evidence before subtracting exclusions.',
      tables: [
        {
          name: 'sent',
          columns: ['c'],
          rows: [['A'], ['B'], ['B']],
        },
        {
          name: 'seen',
          columns: ['c'],
          rows: [['B'], ['C']],
        },
      ],
    },
    hint: 'Would an unsighted parcel qualify simply because it lacks a receipt?',
    guide:
      'Circle codes present in both required lists. Strike through each circled code with a receipt and report each survivor once.',
    project:
      'Reconcile dispatch, camera and delivery records. Duplicate a camera sighting and then add a receipt. Predict the two successive results.',
  },
  'cs50sql-nested': {
    practice: {
      code: 'SELECT id FROM boats WHERE NOT EXISTS\n (SELECT 1 FROM calls WHERE b=id);',
      prompt: 'Which boat has no matching call?',
      answer: '2',
      misconception: '1',
      feedback: 'The inner search succeeds for boat 1. The outer test reverses it.',
      reason: 'Boat 2 has no equal reference. A missing reference does not match either ID.',
      cue: 'Ask whether a matching row exists for this particular boat. A missing value can make a list comparison unknown.',
      tables: [
        {
          name: 'boats',
          columns: ['id'],
          rows: [[1], [2]],
        },
        {
          name: 'calls',
          columns: ['b'],
          rows: [[1], [null]],
        },
      ],
    },
    hint: 'Can an unassigned call prove that a particular boat visited A?',
    guide:
      'For each boat, search only for its own A calls. Keep the boat when that search finds no evidence. Test with a NULL reference.',
    project:
      'List customers without a paid invoice. Insert an invoice with an unknown customer and verify the list stays stable.',
    steps: [
      [
        'Try the comparison with NULL.',
        'Combine the failed matches and the unknown result before negating.',
      ],
      ['Which query supplies IDs?', 'Make a list from B calls and test boat identities against it.'],
      ['List the candidates explicitly.', 'Decide whether any equality can succeed with no candidates.'],
      [
        'Check the known match first.',
        'A successful comparison can settle membership even with a missing candidate.',
      ],
      ['Inspect the inner list for gaps.', 'Remove missing references before testing exclusions.'],
      [
        'Which identity earns eligibility?',
        'Qualify by call count per boat first and collapse repeated names only at the end.',
      ],
    ],
  },
  'cs50sql-totals': {
    practice: {
      code: 'SELECT SUM(n) FROM board CROSS JOIN checks;',
      prompt: 'What inflated sum does this query produce?',
      answer: '12',
      misconception: '6',
      feedback: 'Each boarding is paired with both checks. Trace the query as written.',
      reason:
        'Four pairs each carry 3. The real total is 6, and deduplicating the amount would incorrectly give 3.',
      cue: 'Identify what one row represents before adding. Repeated events and repeated amounts are different problems.',
      tables: [
        {
          name: 'board',
          columns: ['n'],
          rows: [[3], [3]],
        },
        {
          name: 'checks',
          columns: ['k'],
          rows: [[1], [2]],
        },
      ],
    },
    hint: 'Which records actually add passengers?',
    guide:
      'Total boarding events by boat identity before considering other records. Start the final report from all boats and decide how an absent total should display.',
    project:
      'Audit a ferry with two equal boardings, three inspections and a second idle ferry. Prove that adding an inspection changes neither total.',
    steps: [
      ['Draw a boarding by inspection grid.', 'Count all intersections for boat 1.'],
      [
        'Which keys identify the events?',
        'Match by boat and display one identifier from each event table.',
      ],
      ['Did a passenger board?', 'Check which source supplies the quantity being summed.'],
      ['Could the same badge recur?', 'Count separate badge identities rather than scan events.'],
      [
        'Look at the grouping key.',
        'Compare the number of different boat IDs with the number of names.',
      ],
      ['Prepare two independent tallies.', 'Attach each by boat ID and fill absent tallies with zero.'],
    ],
  },
  'cs50sql-entities': {
    practice: {
      code: 'SELECT COUNT(DISTINCT tool) FROM repairs;',
      prompt: 'How many tool names are represented?',
      answer: '2',
      misconception: '3',
      feedback: 'Two repairs share one name.',
      reason: 'Three events use just saw and awl. Distinct applies to the tool field only.',
      cue: 'Name the event represented by one row before counting different things within those events.',
      tables: [
        {
          name: 'repairs',
          columns: ['tool'],
          rows: [['saw'], ['saw'], ['awl']],
        },
      ],
    },
    hint: 'Can one tool appear in several repairs at one yard?',
    guide:
      'Make two tallies per yard. Tick each job in one and tick only the first use of a name in the other.',
    project:
      'Report visits and different vehicles per garage. Repeat a visit in one garage and predict which tally grows.',
    steps: [
      ['Compare the two event IDs.', 'Decide whether similar details make them the same occurrence.'],
      [
        'Which attributes describe the pairing?',
        'Hide event identifiers before eliminating repeated combinations.',
      ],
      [
        'Can an address exist before a repair?',
        'Put the fact with the entity it describes independently.',
      ],
      [
        'Which value changes on a repeat visit?',
        'Look for an identifier belonging to the event itself.',
      ],
      [
        'Imagine repairing the same tool tomorrow.',
        'Test the second visit against the proposed unique pair.',
      ],
      ['Count visits by combination.', 'Keep only groups where the same yard and tool recur.'],
    ],
  },
  'cs50sql-addresses': {
    practice: {
      code: "CREATE TABLE yard(addr TEXT);\nINSERT INTO yard VALUES ('West');\nCREATE TABLE slip AS SELECT * FROM yard;\nUPDATE yard SET addr='East';\nSELECT addr FROM slip;",
      prompt: 'Which address remains on the signed copy?',
      answer: 'West',
      misconception: 'East',
      feedback: 'The copied row has its own storage. Which table received the update?',
      reason:
        'The slip captured West at signing. Changing the current address leaves the snapshot alone.',
      cue: 'Decide whether a field describes the present or records a fact at signing.',
    },
    hint: 'Which record is allowed to change after a move?',
    guide:
      'Trace a current address lookup separately from a signed slip. Target the yard by its stable key and compare both records afterward.',
    project:
      'Model a billing address and an invoice snapshot. Move the customer and show the old invoice still prints the original address.',
    steps: [
      [
        'Which document was signed earlier?',
        'Separate the address at signing from the current directory entry.',
      ],
      [
        'Follow each yard reference.',
        'Display the log key beside the address from the live yard record.',
      ],
      ['What does the new reference point to?', 'Resolve the ID using the directory after the move.'],
      ['Check the yard definition.', 'Identify fields that cannot be missing when a row is inserted.'],
      [
        'Could the old text describe another yard?',
        'Check the owning ID and whether historical evidence may be edited.',
      ],
      [
        'Put both addresses side by side.',
        'Follow the yard link and keep log identifiers where the two texts disagree.',
      ],
    ],
  },
  'cs50sql-affinity': {
    practice: {
      code: "CREATE TABLE tag(code TEXT,n INTEGER);\nINSERT INTO tag VALUES ('007','007');\nSELECT typeof(n) FROM tag;",
      prompt: 'Which storage class does n have?',
      answer: 'integer',
      misconception: 'text',
      feedback: 'Quoted input can be converted when inserted. Check the destination affinity.',
      reason: 'The integer column stores 7 while the text code keeps its zeros.',
      cue: 'SQLite column affinity influences conversion. Inspect the stored value to learn its actual class.',
    },
    hint: 'Does the column declaration describe every stored cell?',
    guide:
      'Compare a numeric-looking input with a word. Put the class of the measurement beside that value in each result row.',
    project:
      'Load 004, 4 and unknown into text and integer columns. Record where the labels remain distinguishable.',
    steps: [
      ['Which value is an identifier?', 'Try removing the padding and see which labels collide.'],
      [
        'Inspect the value after storage.',
        'Place the type inspection of the tag beside the original tag.',
      ],
      ['Is the fraction preserved?', 'Compare the available numeric classes for a nonintegral value.'],
      ['Look for schema metadata.', 'Separate what the table declares from what a cell holds today.'],
      ['Where could the original width be stored?', 'Compare the saved numeric forms of 7 and 007.'],
      [
        'Read the first character as text.',
        'Test the prefix and return the original spelling without conversion.',
      ],
    ],
  },
  'cs50sql-seals': {
    practice: {
      code: 'CREATE TABLE pack(n INTEGER\n CHECK(n>0));\nINSERT INTO pack VALUES (NULL);\nSELECT COUNT(*) FROM pack;',
      prompt: 'How many rows did the check admit?',
      answer: '1',
      misconception: '0',
      feedback: 'A missing comparison is unknown. SQLite rejects a CHECK when its result is zero.',
      reason: 'NULL passes this check. Presence must be required separately.',
      cue: 'Test presence, stored type and range independently. A positive fraction passes a positivity test.',
    },
    hint: 'Which rule would refuse a missing count, and which would refuse half a piece?',
    guide:
      'Try a missing key, duplicate key, missing count, word, zero and fraction. Assign a constraint to each failure before writing the table.',
    project:
      'Design a box register. Accept a single whole unit and demonstrate rejection of duplicate codes, empty counts and fractional units.',
  },
  'cs50sql-rules': {
    practice: {
      code: 'CREATE TABLE bin(q INTEGER DEFAULT 4);\nINSERT INTO bin DEFAULT VALUES;\nINSERT INTO bin VALUES (NULL);\nSELECT COUNT(q) FROM bin;',
      prompt: 'How many rows have a known quantity?',
      answer: '1',
      misconception: '2',
      feedback: 'An explicit NULL does not request the default.',
      reason: 'Only the omitted field received 4. Counting the field skips the stored NULL.',
      cue: 'An omitted field, an explicit NULL and an empty string are three separate test cases.',
    },
    hint: 'What happens when a clerk omits quantity versus providing a blank label?',
    guide:
      'Build an acceptance table for a repeated label, missing label, empty label, omitted quantity and values just outside each limit.',
    project:
      'Design a stock form with a default of two. Verify an omitted count, explicit zero and duplicate product each behave as intended.',
    steps: [
      ['Was a value supplied at all?', 'Find the fallback stated in the crate specification.'],
      ['Which stocks exceed zero?', 'Filter by quantity and keep label before count in the output.'],
      ['Check the lower boundary.', 'Distinguish a nonnegative count from a strictly positive one.'],
      ['Compare two identical labels.', 'Look for a rule that compares one row with another.'],
      [
        'Evaluate the expression for missing input.',
        'Recall which truth value makes SQLite reject a check.',
      ],
      [
        'Is empty stock still a record?',
        'Copy both named fields without the earlier positive-only filter.',
      ],
    ],
  },
  'cs50sql-custody': {
    practice: {
      code: "CREATE TABLE link(p TEXT,h INTEGER,\n PRIMARY KEY(p,h));\nINSERT OR IGNORE INTO link VALUES\n ('A',1),('A',2),('A',1);\nSELECT COUNT(*) FROM link;",
      prompt: 'How many distinct custody links remain?',
      answer: '2',
      misconception: '1',
      feedback: 'The parcel can have more than one handler.',
      reason: 'The last pair duplicates the first. Changing the handler creates a different link.',
      cue: 'A relationship table can repeat either parent while keeping each pairing unique.',
    },
    hint: 'Can two employees handle the same parcel without duplicating a relationship?',
    guide:
      'Draw an arrow from each required field to its own parent. Underline the two fields together and test a repeated pair and an unknown parent.',
    project:
      'Link volunteers to shifts. Allow both shared shifts and repeat volunteers, then demonstrate that an exact duplicate pair is refused.',
  },
  'cs50sql-loan-key': {
    practice: {
      code: 'SELECT COUNT(*) FROM (\n SELECT DISTINCT p,t FROM loans);',
      prompt: 'How many rows remain when the date is left out?',
      answer: '1',
      misconception: '2',
      feedback: 'Compare only the projected fields. The dates are gone.',
      reason:
        'Both events reduce to the same borrower and tool. A key using only those fields would block the repeat loan.',
      cue: 'Find the smallest set of facts that separates two legitimate events while rejecting a duplicate.',
      tables: [
        {
          name: 'loans',
          columns: ['p', 't', 'd'],
          rows: [
            [1, 4, 'Mon'],
            [1, 4, 'Tue'],
          ],
        },
      ],
    },
    hint: 'Which detail changes when the same person borrows the same tool tomorrow?',
    guide:
      'Sketch two valid repeat loans and an exact copy. Require every identifying field and verify the two references against their own parents.',
    project:
      'Design a room-booking key. Allow repeat use on different dates and reject a second copy of the same reservation.',
    steps: [
      ['Compare the dates.', 'Count separate events even when the first two fields agree.'],
      ['Is a prior loan needed?', 'Pair each borrower with every tool regardless of history.'],
      ['Which field changed in the triple?', 'Compare the entire identity against the uniqueness rule.'],
      ['Where are the two IDs stored together?', 'Follow each reference from the event to its parent.'],
      [
        'Imagine submitting the same event twice.',
        'A new row number can differ while all business facts coincide.',
      ],
      [
        'How does a permanent link differ from a loan?',
        'Require both references and prevent repetition of the two fields together.',
      ],
    ],
  },
  'cs50sql-loan-change': {
    practice: {
      code: 'CREATE TABLE loan(id INTEGER PRIMARY KEY);\nINSERT INTO loan VALUES (7);\nALTER TABLE loan ADD COLUMN note TEXT;\nSELECT COUNT(note) FROM loan;',
      prompt: 'How many old loans have a known note?',
      answer: '0',
      misconception: '1',
      feedback: 'There is still one loan. Count only populated notes.',
      reason: 'The added field has no default, so the existing row reads as NULL.',
      cue: 'Plan a schema change against existing rows. Decide what a new field means for records that predate it.',
    },
    hint: 'What evidence is there about the condition of yesterday’s loans?',
    guide:
      'Keep the original table and keys. Extend one field and test both allowed descriptions, an unknown state and an invented word.',
    project:
      'Add an optional inspection result to an occupied table. Verify the old IDs and duplicate protection survive.',
    steps: [
      [
        'Has anyone inspected the returned tool?',
        'Leave room for the difference between no evidence and a positive assessment.',
      ],
      [
        'Read the existing schema first.',
        'Select the three original fields without assuming the new one exists.',
      ],
      [
        'How is an absent observation represented?',
        'Test for the missing state directly on the optional field.',
      ],
      [
        'Could the count stay fixed while values changed?',
        'Compare all original field combinations before and after migration.',
      ],
      ['Check the link to tools.', 'Try inserting an ID absent from the parent register.'],
      [
        'Start from the borrower list.',
        'Attach loan history by person and count different tool keys for each borrower.',
      ],
    ],
  },
  'cs50sql-repair': {
    practice: {
      code: 'CREATE TABLE log(id,h);\nINSERT INTO log VALUES (1,9),(2,9);\nUPDATE log SET h=10 WHERE id=2;\nSELECT h FROM log WHERE id=1;',
      prompt: 'Which hour is still on entry 1?',
      answer: '9',
      misconception: '10',
      feedback: 'Read the update condition separately from the final lookup.',
      reason: 'Only entry 2 changed. Sharing the old hour did not make entry 1 a target.',
      cue: 'Preview the exact rows a change would touch. A shared value is rarely a safe identifier.',
    },
    hint: 'Could another entry have the same incorrect hour?',
    guide:
      'Locate the signed ticket by its key, mark the one cell to replace and compare every other cell afterward.',
    project:
      'Correct one invoice among two with equal totals. Record a before and after comparison proving only one cell changed.',
  },
  'cs50sql-stage': {
    practice: {
      code: "CREATE TABLE raw(q TEXT);\nINSERT INTO raw VALUES ('04'),('04'),('');\nCREATE TABLE stage AS SELECT q FROM raw;\nSELECT COUNT(*) FROM stage;",
      prompt: 'How many lines reach staging?',
      answer: '3',
      misconception: '2',
      feedback: 'Neither duplicates nor empty fields have been filtered.',
      reason: 'Staging preserves both copies and the blank for later inspection.',
      cue: 'Capture raw fields as text before checking validity. Reconciliation needs every original line.',
    },
    hint: 'Which information disappears if you convert quantities immediately?',
    guide:
      'Compare the first and last raw lines, count repetitions and locate a blank. All must still be identifiable in the copy.',
    project:
      'Stage a delivery containing 02, 2, a duplicate and a blank. Verify the row count and the original spellings before cleaning.',
    steps: [
      ['Is every comma a separator?', 'Trace the quotation marks before counting boundaries.'],
      [
        'Check the requested column order.',
        'Locate the original first data row and leave both spellings intact.',
      ],
      [
        'Inspect the characters between separators.',
        'Distinguish a present empty field from a missing record.',
      ],
      [
        'Look inside the field boundaries.',
        'Decode the doubled mark as an escape in the quoted content.',
      ],
      ['Compare 02 with 2.', 'Decide whether losing the leading character would merge two job labels.'],
      [
        'Search the parsed site text.',
        'Allow characters on either side of the literal comma and preserve the line identifier.',
      ],
    ],
  },
  'cs50sql-rejects': {
    practice: {
      code: "SELECT COUNT(*) FROM raw WHERE q GLOB '[0-9]';",
      prompt: 'How many fields are exactly one digit?',
      answer: '1',
      misconception: '2',
      feedback: 'A string of two digits is a different shape, even if it represents the same number.',
      reason: 'Only 5 matches one digit. The other three rows need an explanation.',
      cue: 'Validate the original spelling before converting. A cast can hide malformed input.',
      tables: [
        {
          name: 'raw',
          columns: ['q'],
          rows: [['5'], ['05'], [''], ['x']],
        },
      ],
    },
    hint: 'How do you distinguish a blank from a badly formed nonempty field?',
    guide:
      'Mark valid lines first. Sort the remainder into empty and malformed piles and retain the source line number in both.',
    project:
      'Build a rejection list for one-digit ratings. Check that valid and rejected line counts add back to the source count.',
    steps: [
      [
        'Try separating conversion from validation.',
        'Compare the numeric result for a word with the result for a genuine zero.',
      ],
      ['Read the entire quantity field.', 'Match exactly one digit before copying the source line.'],
      ['Inspect the permitted character range.', 'Distinguish a written zero from an empty field.'],
      ['Count positions in the pattern.', 'One bracket expression consumes exactly one character.'],
      ['Find the literal zero in raw.', 'Check its source line against the accepted digit rule.'],
      [
        'Keep repeated valid records for now.',
        'Filter by spelling before computing both the row count and numeric total.',
      ],
    ],
  },
  'cs50sql-replay': {
    practice: {
      code: "CREATE TABLE jobs(k TEXT PRIMARY KEY,n);\nINSERT OR IGNORE INTO jobs VALUES ('A',4);\nINSERT OR IGNORE INTO jobs VALUES ('A',7);\nSELECT n FROM jobs;",
      prompt: 'What quantity survives the repeat delivery?',
      answer: '4',
      misconception: '7',
      feedback: 'A conflicting insert is skipped here. It does not replace the stored row.',
      reason: 'The first A occupies the key and the later A is ignored. Input order therefore matters.',
      cue: 'An import is repeatable when running it twice leaves the same state. Define which valid source row wins first.',
    },
    hint: 'Which duplicate should win if line 10 and line 2 disagree?',
    guide:
      'Reject invalid quantities, order by numeric line, then protect existing job keys. Compare the destination after each run and leave raw untouched.',
    project:
      'Replay a shipment file with conflicting duplicates on lines 2 and 10. Verify the earliest valid quantity survives both runs.',
    steps: [
      [
        'Which lines pass validation?',
        'Cross off repeat job IDs only after discarding malformed readings.',
      ],
      ['Look for repeated keys.', 'Group valid lines by job and compare the group count with one.'],
      [
        'Is the key already present?',
        'Compare the destination size before and after a conflict is skipped.',
      ],
      ['Follow the first identifier down the file.', 'Locate its next valid occurrence by source line.'],
      [
        'Compare the source line numbers.',
        'A difference outside the job key makes whole records distinct.',
      ],
      [
        'Account for each line once.',
        'Split invalid from valid and subtract unique valid keys from valid rows to get extras.',
      ],
    ],
  },
  'cs50sql-audit': {
    practice: {
      code: 'SELECT COUNT(*) FROM edits WHERE a IS NOT b;',
      prompt: 'How many changes deserve a log entry?',
      answer: '1',
      misconception: '0',
      feedback: 'Trace the transition from a known tag to a missing one.',
      reason: 'Only K becoming NULL differs. Two missing tags are unchanged under this comparison.',
      cue: 'An update can touch a row without changing its value. Compare its before and after images, including missing values.',
      tables: [
        {
          name: 'edits',
          columns: ['a', 'b'],
          rows: [
            ['K', 'K'],
            ['K', null],
            [null, null],
          ],
        },
      ],
    },
    hint: 'Which tag must the audit preserve once the original is overwritten?',
    guide:
      'Draw columns for the old tag, new tag and audit entry. Fill them for equal tags, removal and replacement before placing the guard.',
    project:
      'Audit an optional phone number. Set it, repeat the assignment and clear it. Check that only the two changes preserve their prior values.',
  },
  'cs50sql-retire': {
    practice: {
      code: 'CREATE TABLE jobs(id,active);\nINSERT INTO jobs VALUES (1,1),(2,1);\nUPDATE jobs SET active=0 WHERE id=1;\nSELECT COUNT(*) FROM jobs;',
      prompt: 'How many job records still exist?',
      answer: '2',
      misconception: '1',
      feedback: 'The query counts stored rows, including inactive jobs.',
      reason: 'Retirement flips a flag. Both identities remain available for historical references.',
      cue: 'Separate visibility in the current list from physical existence in the history.',
    },
    hint: 'Would removing a job also remove evidence needed by an old visit?',
    guide:
      'Write a change list with one target ID per line. Mark the status on one and the corrected site on the other, then verify the visit links.',
    project:
      'Retire a former supplier while preserving deliveries. Compare the active supplier list with a historical delivery report.',
    steps: [
      [
        'Look for dependent visits.',
        'Inspect the parent removal rule before deciding whether deletion is allowed.',
      ],
      ['Locate the status flag.', 'Keep identifiers whose flag marks current work.'],
      [
        'Which table retains the old identity?',
        'Compare the stored job list with a report filtered to active work.',
      ],
      ['Is this a new event?', 'Look for a field edit that leaves the original key intact.'],
      ['Could two jobs share a location?', 'Preview the IDs selected by the site test alone.'],
      [
        'Check jobs one at a time.',
        'Retain the original job details only when no visit references the key.',
      ],
    ],
  },
  'cs50sql-maintenance': {
    practice: {
      code: 'CREATE TABLE j(id PRIMARY KEY,q);\nCREATE TABLE log(q);\nCREATE TRIGGER edit AFTER UPDATE ON j\nWHEN OLD.q<>NEW.q BEGIN\n INSERT INTO log VALUES(OLD.q); END;\nINSERT OR IGNORE INTO j VALUES (2,4),(2,4);\nUPDATE j SET q=1;\nUPDATE j SET q=1;\nSELECT COUNT(*) FROM log;',
      prompt: 'How many edits were recorded?',
      answer: '1',
      misconception: '2',
      feedback: 'The last assignment repeats the current quantity. Check the trigger guard.',
      reason:
        'The initial insert and ignored duplicate produce no update log. Only 4 becoming 1 fires the guarded action.',
      cue: 'Track stored jobs and audit entries separately after each import and correction.',
    },
    hint: 'Which operations actually change an existing quantity?',
    guide:
      'Draw four lines for first import, replay, correction and repeated correction. Record the prior and next quantity on each, then mark where a log entry belongs.',
    project:
      'Run a stock delivery twice, correct one quantity and repeat that correction. Compare the job count and the exact before-and-after log after each step.',
    steps: [
      ['Pair each old and new quantity.', 'Count differences rather than matched records.'],
      [
        'Which raw rows qualify?',
        'Validate the spelling and process by numeric line while protecting the job key.',
      ],
      ['Mark only unequal pairs.', 'Check the trigger condition independently for both rows.'],
      ['Read the job before the edit.', 'Follow the original quantity into the historical field.'],
      [
        'Inspect a no-op assignment.',
        'Place a comparison between the two row images before the logging action.',
      ],
      [
        'Work only from valid raw rows.',
        'Convert line identifiers to numbers before selecting the minimum per job.',
      ],
    ],
  },
  'cs50sql-views': {
    practice: {
      code: "CREATE TABLE reports(zone,active);\nINSERT INTO reports VALUES ('N',1),('N',1);\nCREATE VIEW areas AS SELECT DISTINCT zone\n FROM reports WHERE active=1;\nSELECT COUNT(*) FROM areas;",
      prompt: 'How many zones appear on the public list?',
      answer: '1',
      misconception: '2',
      feedback: 'The same zone occurs in two reports. The view exposes just the zone.',
      reason: 'Both rows qualify but their visible zone values coincide, producing one result.',
      cue: 'A view names a stored query. Restrict the qualifying rows and the visible columns separately.',
    },
    hint: 'Could an inactive sighting or a different tag introduce a false zone?',
    guide:
      'Sketch a one-column public report. Check eligibility on the original records before collapsing repeated public values.',
    project:
      'Publish a district list that hides reporter details. Close the last active report for one district and verify the list changes.',
  },
  'cs50sql-bulletin': {
    practice: {
      code: 'CREATE TABLE stalls(id,active);\nINSERT INTO stalls VALUES (1,1);\nCREATE VIEW board AS SELECT id FROM stalls\n WHERE active=1;\nUPDATE stalls SET active=0;\nSELECT COUNT(*) FROM board;',
      prompt: 'How many rows are now on the board?',
      answer: '0',
      misconception: '1',
      feedback: 'The query runs when the view is read. Inspect the latest status.',
      reason: 'The only stall is now inactive. The stored query returns an empty list.',
      cue: 'Test a live view by changing the underlying fact after creating it.',
    },
    hint: 'Where does a berth get its district name?',
    guide:
      'Trace one active berth through its zone link. Keep its own ID and the district text, then predict the result if the berth closes.',
    project:
      'Build a current room directory. Rename a building once and check that all linked active rooms show the new name.',
    steps: [
      ['Is the definition or the result saved?', 'Think through a fresh read after the status changes.'],
      [
        'Find where district is stored.',
        'Follow the zone key and keep only currently eligible berth records.',
      ],
      [
        'Read the new zone reference.',
        'Resolve the district from the updated parent link at query time.',
      ],
      [
        'Which option writes a separate copy?',
        'Imagine changing the source after the operation completes.',
      ],
      [
        'Imagine adding a private column.',
        'Compare a wildcard with explicitly listing the fields meant for readers.',
      ],
      [
        'Reverse the eligibility rule.',
        'Reuse the district lookup but expose only the two requested fields for closed records.',
      ],
    ],
  },
  'cs50sql-district': {
    practice: {
      code: "SELECT COUNT(*) FROM board WHERE d='Bay';",
      prompt: 'How many IDs belong on the Bay list?',
      answer: '2',
      misconception: '3',
      feedback: 'The shared board covers more territory than this report.',
      reason:
        'IDs 1 and 3 belong to Bay. The district can filter a report without appearing in its output.',
      cue: 'Build narrow reports from a common rule so they agree on which rows are eligible.',
      tables: [
        {
          name: 'board',
          columns: ['id', 'd'],
          rows: [
            [1, 'Bay'],
            [2, 'Hill'],
            [3, 'Bay'],
          ],
        },
      ],
    },
    hint: 'Which rule has the shared board already enforced?',
    guide:
      'Start both reports from the same board. Change only the district test and verify that each result exposes just IDs.',
    project:
      'Make two branch lists from one staff directory. Transfer a worker and check that the worker appears on exactly one list.',
    steps: [
      [
        'What else can the reader open?',
        'Check access to the original table independently of the view.',
      ],
      ['Inspect the board headings.', 'Restrict the district before displaying only identifiers.'],
      [
        'Is the record even on the board?',
        'Evaluate the shared activity rule before either branch filter.',
      ],
      ['Which heading contains Bay and Hill?', 'Separate the location name from the berth identifier.'],
      ['Did the cell contents change?', 'Inspect what the reader can learn under the new heading.'],
      [
        'Hide individual identities.',
        'Keep only district names and remove repeats from the resulting list.',
      ],
    ],
  },
  'cs50sql-brief': {
    practice: {
      code: "WITH costs(z,n) AS (\n VALUES ('N',3),('N',4),('S',6)),\n totals AS (SELECT z,SUM(n) AS t\n FROM costs GROUP BY z)\nSELECT z FROM totals WHERE t=(SELECT MAX(t) FROM totals);",
      prompt: 'Which zone has the highest total?',
      answer: 'N',
      misconception: 'S',
      feedback: 'South has the largest single charge. Compare zone sums.',
      reason: 'North combines 3 and 4 into 7, exceeding the single South charge of 6.',
      cue: 'Use a named intermediate result to change the unit of comparison from individual charges to zones.',
    },
    hint: 'Do you need the biggest record or the biggest group total?',
    guide:
      'First make a table of active totals by zone. Find the largest number in that table and retain every row equal to it.',
    project:
      'Rank branch expenses by combined cost. Create a tie for the largest sum and verify both branches remain visible.',
  },
  'cs50sql-temporary': {
    practice: {
      code: "CREATE TEMP VIEW today AS SELECT 7 AS id;\nSELECT COUNT(*) FROM sqlite_temp_master\n WHERE name='today';",
      prompt: 'How many objects named today are in this connection’s temporary catalogue?',
      answer: '1',
      misconception: '0',
      feedback: 'Temporary objects persist across statements in the same connection.',
      reason:
        'The view is registered in this connection until dropped or disconnected. It is available to another statement here.',
      cue: 'Choose a lifetime before choosing a SQL object. One statement, one connection and future connections are different scopes.',
    },
    hint: 'Do both reports run on the same open connection?',
    guide:
      'Trace creation, first report, second report and disconnect. Mark when the name must exist and when it should vanish.',
    project:
      'Create a session-only shortlist for two summaries. Run both, reconnect to the database and check whether the shortlist name still resolves.',
    steps: [
      ['Find the statement boundary.', 'A name introduced by WITH belongs to its containing statement.'],
      ['Name the intermediate board rows.', 'Count them from the named result in the same statement.'],
      ['Has the connection changed?', 'Check which objects were stored only in the earlier session.'],
      [
        'How long must the definition survive?',
        'Eliminate names limited to one statement or one connection.',
      ],
      [
        'Imagine editing only one copy.',
        'Compare where the eligibility rule is maintained in each approach.',
      ],
      [
        'Start with the active records.',
        'Group the named result by district and compare each group size with one.',
      ],
    ],
  },
  'cs50sql-withdraw': {
    practice: {
      code: 'CREATE TABLE base(id,active);\nINSERT INTO base VALUES (7,1);\nCREATE VIEW board AS SELECT id FROM base WHERE active=1;\nCREATE TRIGGER hide INSTEAD OF DELETE ON board BEGIN\n UPDATE base SET active=0 WHERE id=OLD.id; END;\nDELETE FROM board WHERE id=7;\nSELECT COUNT(*) FROM base;',
      prompt: 'How many stored rows survive the withdrawal?',
      answer: '1',
      misconception: '0',
      feedback: 'Follow the trigger body to the base table. Which operation actually runs there?',
      reason: 'The trigger changes a flag. The entry disappears from the view but survives in storage.',
      cue: 'A view trigger translates a requested action into a different operation on stored data.',
    },
    hint: 'Which row image is available when a visible entry is removed?',
    guide:
      'Follow the old visible ID to its base record. Change only its eligibility and check both the public board and the private history.',
    project:
      'Implement a withdrawal for a public event list. Remove one listing and show its original details still exist for the organiser.',
    steps: [
      [
        'Where would SQLite write the change?',
        'Check whether the view defines a translation to a base operation.',
      ],
      [
        'Compare stored and visible identifiers.',
        'Look for stored rows that fail the board’s eligibility rule.',
      ],
      ['Is the requested row visible?', 'Count matching view rows before considering trigger actions.'],
      ['What exists before the removal?', 'Choose the image containing the former identifier.'],
      [
        'Check the historical record afterward.',
        'Physical removal and withdrawal have different effects on retained details.',
      ],
      [
        'Preserve every represented zone.',
        'Count only inactive entries within each group so an all-active group still appears.',
      ],
    ],
  },
  'cs50sql-restore': {
    practice: {
      code: 'CREATE TABLE rooms(id,active);\nINSERT INTO rooms VALUES (1,0),(2,1);\nCREATE VIEW open AS SELECT id FROM rooms WHERE active=1;\nUPDATE rooms SET active=1 WHERE id=1;\nSELECT COUNT(*) FROM open;',
      prompt: 'How many rooms are visible after reopening?',
      answer: '2',
      misconception: '1',
      feedback: 'Reevaluate the view after changing the stored flag.',
      reason: 'The restored room joins the other active room. No additional base row was created.',
      cue: 'Restoration should recover an existing identity. Compare both detail and summary views with the stored rows.',
    },
    hint: 'What must stay fixed when a retired berth comes back?',
    guide:
      'Use the incoming identifier to find a retired base row. Reopen it there and derive district totals from the live board, then try the request again.',
    project:
      'Reopen a cancelled listing twice. Confirm its original location survives, the district total grows once and the base row count never changes.',
    steps: [
      ['Read the current board.', 'Count only visible Bay entries before performing any restoration.'],
      [
        'Which rows already satisfy eligibility?',
        'Group the board by district and give the tally its specified heading.',
      ],
      [
        'Did the berth acquire a new identity?',
        'Compare the number of stored copies of its key before and after.',
      ],
      [
        'Which district owns the restored berth?',
        'Compare its visible membership before and after a single reopening.',
      ],
      [
        'When was the total calculated?',
        'Compare a saved number with a query reevaluated after each edit.',
      ],
      [
        'Locate inactive records in storage.',
        'Resolve their districts and group only those hidden rows.',
      ],
    ],
  },
  'cs50sql-scans': {
    practice: {
      code: "CREATE TABLE scans(tag,hour);\nCREATE INDEX route ON scans(tag,hour);\nSELECT name FROM pragma_index_info('route')\n WHERE seqno=0;",
      prompt: 'Which field leads this index?',
      answer: 'tag',
      misconception: 'hour',
      feedback: 'Read the index declaration from the left. Position zero is first.',
      reason: 'Equal tags sit together. Within one tag the entries are ordered by hour.',
      cue: 'Think of a sorted directory. Fixing the first key reveals the order of the next key within that section.',
    },
    hint: 'Which value is fixed before the scanner walks the hours?',
    guide:
      'Sketch two tags with two hours each. Choose an order that collects one tag into a continuous block and already supplies the requested field.',
    project:
      'Index a device history filtered by device and ordered by time. Inspect its plan for an extra sort and confirm the readings stay identical.',
  },
  'cs50sql-equivalent': {
    practice: {
      code: 'SELECT id FROM trips ORDER BY m,id LIMIT 1;',
      prompt: 'Which ID starts the ordered report?',
      answer: '3',
      misconception: '7',
      feedback: 'Insertion order cannot settle this tie. Check the second sort field.',
      reason: 'Both trips share minute 2. Sorting by ID next puts 3 first.',
      cue: 'Freeze the expected columns, filters and ordering before comparing plans. A faster different report is a failed comparison.',
      tables: [
        {
          name: 'trips',
          columns: ['id', 'm'],
          rows: [
            [7, 2],
            [3, 2],
          ],
        },
      ],
    },
    hint: 'Did the statement being explained change the East list?',
    guide:
      'Copy the working report intact. Verify the minute tie by ID, then request the plan for that exact statement.',
    project:
      'Compare a timetable before and after indexing. Save the ordered rows and plans separately and check every tie.',
    steps: [
      ['Compare the selection rules.', 'Adding an access path leaves the logical predicate intact.'],
      [
        'Which trip wins a minute tie?',
        'Select both fields for E and sort first by time, then by identifier.',
      ],
      [
        'What does a plan omit?',
        'Compare two searches that use the same index but different literal values.',
      ],
      ['Look beyond the search line.', 'Inspect whether a temporary structure is built for ordering.'],
      [
        'Would a second run start equally cold?',
        'Compare repeated timings, data sizes and the work shown in the plan.',
      ],
      [
        'Filter to West before ranking.',
        'Use time and identity in that order and take the first identifier.',
      ],
    ],
  },
  'cs50sql-join-plan': {
    practice: {
      code: 'SELECT name FROM trips JOIN piers ON p=code;',
      prompt: 'Which pier name does the lookup supply?',
      answer: 'Oak',
      misconception: 'W',
      feedback: 'The short code finds the row. The report asks for a different field.',
      reason: 'W matches the pier code and Oak is the stored display name.',
      cue: 'Separate the work of finding eligible trips from looking up the name for each trip.',
      tables: [
        {
          name: 'trips',
          columns: ['id', 'p'],
          rows: [[9, 'W']],
        },
        {
          name: 'piers',
          columns: ['code', 'name'],
          rows: [['W', 'Oak']],
        },
      ],
    },
    hint: 'Which table supplies the filter and sort, and which supplies the display text?',
    guide:
      'Trace one W trip to its pier by key. Preserve the trip ID and minute ordering when you ask for both access paths.',
    project:
      'Inspect a delivery-to-depot join plan. Annotate which step finds deliveries and which step retrieves a depot name.',
    steps: [
      ['Which record has a departure minute?', 'Find the table with one row per journey.'],
      [
        'Trace the pier code.',
        'Select the original journey ID alongside the linked name and restrict the East key.',
      ],
      [
        'Imagine time restarting in each pier block.',
        'Compare the last time in one block with the first in the next.',
      ],
      [
        'Which field is fixed?',
        'Place the equality lookup before the field that supplies ordering within its range.',
      ],
      [
        'Where is the display text stored?',
        'Separate the foreign key in the trip from the label on its parent.',
      ],
      [
        'Match each departure to its location.',
        'Group by pier identity and pick the lowest minute for each name.',
      ],
    ],
  },
  'cs50sql-budget': {
    practice: {
      code: "CREATE TABLE trips(pier,minute);\nCREATE INDEX by_pier ON trips(pier,minute);\nCREATE INDEX by_time ON trips(minute);\nSELECT COUNT(*) FROM sqlite_master\n WHERE type='index' AND tbl_name='trips';",
      prompt: 'How many indexes must an insert maintain here?',
      answer: '2',
      misconception: '1',
      feedback: 'Both structures contain the minute, but their leading fields differ.',
      reason: 'One index groups times by pier. The other starts with time and serves a separate search.',
      cue: 'List the leading lookup field for each workload. Every extra index also costs storage and write work.',
    },
    hint: 'Can a minute-only request supply the pier prefix?',
    guide:
      'Sketch one sorted list per request. Check which tie order the integer row key already supplies before adding more columns.',
    project:
      'Design two indexes for store-specific sales by time and store-independent time lookups. Check both plans and identify the write cost.',
    steps: [
      ['Separate file size from live rows.', 'Look at allocated pages before any compaction step.'],
      [
        'What stays constant for East?',
        'Place that field first, then time, and check how row IDs break ties.',
      ],
      ['Read the existing left edge.', 'A shorter key may already be searchable as a prefix.'],
      [
        'Which request has disappeared?',
        'Identify the structure maintained only for the removed lookup.',
      ],
      [
        'Where can freed pages go?',
        'Compare space available for reuse with space returned to the operating system.',
      ],
      [
        'Fix the minute before ordering.',
        'Arrange the remaining pier values together within that minute.',
      ],
    ],
  },
  'cs50sql-handoff': {
    practice: {
      code: 'CREATE TABLE bins(id,n);\nINSERT INTO bins VALUES (1,5),(2,0);\nBEGIN;\nUPDATE bins SET n=n-2 WHERE id=1;\nUPDATE bins SET n=n+2 WHERE id=2;\nROLLBACK;\nSELECT n FROM bins WHERE id=1;',
      prompt: 'How many units remain at the source after rollback?',
      answer: '5',
      misconception: '3',
      feedback: 'The tentative debit was inside the cancelled transaction.',
      reason: 'Rollback restores both original balances, including the five at the source.',
      cue: 'Track the total across all locations and identify the point at which every change should become permanent.',
    },
    hint: 'Could an interruption leave stock missing between the debit and credits?',
    guide:
      'Write a three-location balance sheet. Apply each delta once inside one boundary, verify conservation and only then finish the transfer.',
    project:
      'Move three books between branches. Demonstrate cancellation halfway through and a complete transfer with the same overall stock.',
  },
  'cs50sql-contention': {
    practice: {
      code: 'CREATE TABLE ride(n);\nINSERT INTO ride VALUES (1);\nUPDATE ride SET n=n-1 WHERE n>0;\nUPDATE ride SET n=n-1 WHERE n>0;\nSELECT changes();',
      prompt: 'How many rows did the second attempt change?',
      answer: '0',
      misconception: '1',
      feedback: 'The second update tests the remaining capacity again.',
      reason: 'The first attempt takes the final seat. The second sees zero and matches no row.',
      cue: 'A condition inside the write is evaluated against the current row. A prior observation can become stale.',
    },
    hint: 'What should the second traveller see after the first takes the last seat?',
    guide:
      'Trace the same write twice, starting with one seat. The target and remaining capacity must both qualify when the change runs.',
    project:
      'Reserve the final workshop place twice. Check each affected-row count, then try a different workshop and verify its capacity is independent.',
    steps: [
      ['Are the desks looking at separate stock?', 'Trace both observations to the same trip record.'],
      ['Which trip owns the balance?', 'Read just the capacity field for the specified identity.'],
      ['Which changes became permanent?', 'Return to the state just before the cancelled reservation.'],
      [
        'Compare B’s observation with the later stored value.',
        'Find the intervening event that made the observation obsolete.',
      ],
      [
        'Can the second write repeat the first value?',
        'Compare confirmed bookings with the final balance alone.',
      ],
      [
        'Test the threshold on remaining capacity.',
        'Include an exact fit for two and return only trip identifiers.',
      ],
    ],
  },
  'cs50sql-office': {
    practice: {
      code: 'CREATE TABLE trips(seats);\nINSERT INTO trips VALUES (1);\nBEGIN;\nUPDATE trips SET seats=seats-1 WHERE seats>0;\nUPDATE trips SET seats=seats-1 WHERE seats>0;\nROLLBACK;\nSELECT seats FROM trips;',
      prompt: 'How many seats are available after this rehearsal?',
      answer: '1',
      misconception: '0',
      feedback: 'The last line reads the database after cancellation.',
      reason: 'The temporary sequence is 1 to 0 to 0. Cancelling the transaction restores 1.',
      cue: 'Separate the durable index from the temporary booking rehearsal. Observe the state both inside and after the transaction.',
    },
    hint: 'Which work should still exist after the rehearsal is cancelled?',
    guide:
      'Prepare the departure lookup first. Inside the rehearsal repeat a guarded booking, note the tentative balance, then undo only the rehearsal.',
    project:
      'Run a dry booking exercise with one seat. Record the balance before, during and after rollback, then confirm the timetable still uses its index.',
    steps: [
      [
        'Compare the starting and ending balances.',
        'Decide whether a failed request should leave any partial debit.',
      ],
      [
        'Mark the transaction boundaries.',
        'Locate the one trip, apply the tentative change and undo it before leaving the block.',
      ],
      [
        'Does zero capacity cancel a trip?',
        'Distinguish a timetable record from its availability for sale.',
      ],
      [
        'Look for a before-and-after pair.',
        'Compare the tentative count with the restored value after cancellation.',
      ],
      [
        'When was capacity last checked?',
        'Inspect whether the write itself still requires an available seat.',
      ],
      [
        'Target the requested trip only.',
        'Guard the debit with a capacity check and make the successful change durable.',
      ],
    ],
  },
  'cs50sql-mysql': {
    practice: {
      code: 'SELECT SUM(cents) FROM fees;',
      prompt: 'In this SQLite money model, how many cents are due?',
      answer: '400',
      misconception: '4',
      feedback: 'Keep the requested unit throughout the calculation.',
      reason:
        'The sum is four whole credits, expressed here as 400 cents. Exact minor units avoid rounding a stored fee.',
      cue: 'Port a schema by preserving behavior. Compare who generates IDs, which fee increments survive and what counts as a date.',
      tables: [
        {
          name: 'fees',
          columns: ['cents'],
          rows: [[375], [25]],
        },
      ],
    },
    hint: 'Which design can distinguish fees one cent apart without approximate storage?',
    guide:
      'Make a three-column checklist for generated keys, exact cents and calendar dates. Reject a design as soon as one example loses information.',
    project:
      'Translate a rental register to MySQL on paper. Walk through a missing ID, a 3.75 charge and a calendar date and justify each type.',
    steps: [
      ['Find the unit used for money.', 'Convert hundredths to whole credits before comparing fees.'],
      ['Is a clock reading needed?', 'Compare types that store a day alone with those including time.'],
      [
        'Count the digits before the point.',
        'Subtract the fractional places from the total precision to find the available width.',
      ],
      [
        'Check the target dialect.',
        'Preserve the scale and required status when restating the wider column definition.',
      ],
      [
        'Can every cent be expressed exactly in binary?',
        'Consider rounding after adding many small charges.',
      ],
      [
        'Would a calculation preserve padding?',
        'Choose storage that treats each printed character as part of the identifier.',
      ],
    ],
  },
  'cs50sql-postgres': {
    practice: {
      code: 'SELECT COUNT(*) FROM fees WHERE cents>9999;',
      prompt: 'In this SQLite model, how many fees exceed a 99.99 limit?',
      answer: '1',
      misconception: '2',
      feedback: 'The amount at the limit still fits. Count only larger values.',
      reason: '9999 cents is exactly 99.99. Only the second amount needs more whole-number digits.',
      cue: 'Precision counts all digits and scale counts fractional digits. Changing capacity need not change identity generation.',
      tables: [
        {
          name: 'fees',
          columns: ['cents'],
          rows: [[9999], [10000]],
        },
      ],
    },
    hint: 'Which part of the amount needs more digits?',
    guide:
      'Keep the fractional places fixed and increase room to the left. Check that explicit ID handling and key uniqueness stay as specified.',
    project:
      'Draft a PostgreSQL fee migration. Compare ordinary inserts with omitted and explicit IDs and test old and new maximum fees on paper.',
    steps: [
      [
        'Inspect the identity declaration.',
        'Trace what an insert requests when the key column is absent.',
      ],
      [
        'Compare the two generation policies.',
        'Look for the stricter rule about explicit values on ordinary inserts.',
      ],
      [
        'Is a substitute amount declared?',
        'Check whether a missing fee can satisfy the required field rule.',
      ],
      [
        'Separate generating and validating.',
        'Identify the key rule that compares an inserted value with existing rows.',
      ],
      [
        'Imagine a deletion between two keys.',
        'Check whether the remaining row count must equal the largest number.',
      ],
      [
        'Does the caller sometimes supply a key?',
        'Choose generation that applies when a value is omitted but permits ordinary explicit values.',
      ],
    ],
  },
  'cs50sql-procedure': {
    practice: {
      code: "SELECT COUNT(*) FROM jobs\nWHERE region='W' AND state='open';",
      prompt: 'How many rows would this West request return?',
      answer: '1',
      misconception: '2',
      feedback: 'Check the work state as well as the supplied region.',
      reason: 'One West row is already done. The other open job belongs to East.',
      cue: 'Trace what a procedure call supplies separately from what its query reads. The local rehearsal executes the query only.',
      tables: [
        {
          name: 'jobs',
          columns: ['region', 'state'],
          rows: [
            ['W', 'open'],
            ['W', 'done'],
            ['E', 'open'],
          ],
        },
      ],
    },
    hint: 'Which value comes from the caller and which rule stays fixed?',
    guide:
      'Substitute two different islands on paper. Keep the waiting test constant and use the supplied placeholder where the island varies.',
    project:
      'Write a parameterized pickup list for a depot. Change only the supplied depot and check that completed jobs never appear.',
    steps: [
      [
        'Inspect the parentheses in CALL.',
        'Match the supplied literal to the named input in the definition.',
      ],
      [
        'Find the field corresponding to region.',
        'Compare that field with the unquoted placeholder before selecting IDs.',
      ],
      [
        'Could the region exist without matching work?',
        'Distinguish a successful empty list from a failed call.',
      ],
      [
        'Separate input from instructions.',
        'Compare the saved definition with the argument passed on each invocation.',
      ],
      [
        'Which database actually executed the check?',
        'Distinguish testing equivalent query behavior from creating a server object.',
      ],
      [
        'Which two conditions define eligible jobs?',
        'Apply both to the records and count the whole result without grouping.',
      ],
    ],
  },
  'cs50sql-replicas': {
    practice: {
      code: 'SELECT source-copy FROM versions;',
      prompt: 'How many revisions behind is the copy?',
      answer: '3',
      misconception: '-3',
      feedback: 'Measure the distance from the older copy up to the source.',
      reason: 'The copy needs revisions 7, 8 and 9 to reach the source.',
      cue: 'Compare revisions of the same item. Lag and absence are different observations.',
      tables: [
        {
          name: 'versions',
          columns: ['source', 'copy'],
          rows: [[9, 6]],
        },
      ],
    },
    hint: 'Should a missing tag or an equal revision appear as positive lag?',
    guide:
      'Pair rows by tag first. Mark only older copies and compute the positive distance for each pair.',
    project:
      'Compare inventory snapshots containing current, stale and missing products. Report lag and absences separately.',
  },
  'cs50sql-islands': {
    practice: {
      code: "SELECT place FROM jobs WHERE state='waiting'\nGROUP BY place;",
      prompt: 'Which island appears in the waiting report?',
      answer: 'S',
      misconception: 'N',
      feedback: 'North has a record but no waiting work.',
      reason: 'Only South has a surviving row. Grouping a filtered list creates no North group.',
      cue: 'Choose a source fresh enough for the decision before calculating the report.',
      tables: [
        {
          name: 'jobs',
          columns: ['place', 'state'],
          rows: [
            ['N', 'done'],
            ['S', 'waiting'],
          ],
        },
      ],
    },
    hint: 'What happens to an island whose last waiting job was just completed?',
    guide:
      'Read current repairs, mark only waiting rows and tally by island. Compare the totals with what a delayed copy would have shown.',
    project:
      'Create a dispatch summary from a current list and a stale copy. Close a job on the source and explain the scheduling risk of the older report.',
    steps: [
      ['Locate the original write.', 'Compare its timing with the copy refresh in the trace.'],
      ['Pair each repair with its copy.', 'Compare status values only after matching by identifier.'],
      [
        'Are freshness and availability the same?',
        'Check whether a successful refresh also proves the other office accepts requests.',
      ],
      [
        'Count the machines before and after.',
        'Decide whether capacity grew within a machine or through additional nodes.',
      ],
      [
        'Trace a recent change before copying.',
        'Compare the answer a delayed reader might return with the current record.',
      ],
      [
        'Group by customer across the current source.',
        'Count different islands rather than repeat jobs at the same office.',
      ],
    ],
  },
  'cs50sql-roles': {
    practice: {
      code: "SELECT act FROM rights WHERE role='audit'\n AND act<>'book';",
      prompt: 'In this permissions model, which action remains?',
      answer: 'read',
      misconception: 'book',
      feedback: 'The excluded action is the one being withdrawn.',
      reason:
        'Removing booking leaves report access intact. This query models permissions and does not grant or revoke them.',
      cue: 'List each role’s duties and compare allowed actions before and after a proposed change.',
      tables: [
        {
          name: 'rights',
          columns: ['role', 'act'],
          rows: [
            ['audit', 'read'],
            ['audit', 'book'],
          ],
        },
      ],
    },
    hint: 'Which temporary power conflicts with independent review?',
    guide:
      'Cross out only the unexpected permission. Verify that report reading still works and the clerk’s duties stay intact.',
    project:
      'Design a permission matrix for a ticket seller and reviewer. Test one allowed and one refused action per role.',
    steps: [
      [
        'Read the starting permission matrix.',
        'Look at the auditor’s booking cell before the temporary change.',
      ],
      ['List the clerk’s required tasks.', 'Reject any option that adds an unrelated permission.'],
      [
        'Is correcting a mistake the same as removing a row?',
        'Inspect the permission for the precise action.',
      ],
      ['What does a reader need to change?', 'Look for access limited to viewing the report.'],
      [
        'Think beyond the interface.',
        'Identify where permission must be checked when a request reaches the data service.',
      ],
      [
        'Which details are unnecessary?',
        'Restrict the reviewer to the summary they need without exposing the underlying records.',
      ],
    ],
  },
  'cs50sql-bindings': {
    practice: {
      code: "SELECT COUNT(*) FROM slips\nWHERE agent='O''Neil' AND public=1;",
      prompt: 'How many public slips match the exact name?',
      answer: '1',
      misconception: '2',
      feedback: 'Matching the name alone would include a private slip.',
      reason:
        'Both rows have the same apostrophe in the name. Only one is public. A bound value passes the name as data.',
      cue: 'Keep the query structure fixed and supply the whole input separately. A visibility rule must still apply.',
      tables: [
        {
          name: 'slips',
          columns: ['agent', 'public'],
          rows: [
            ["O'Neil", 1],
            ["O'Neil", 0],
          ],
        },
      ],
    },
    hint: 'Does a matching signature imply the slip is public?',
    guide:
      'Mark public rows independently of names. Compare the agent field with the supplied parameter and check an apostrophe as ordinary data.',
    project:
      'Build a public directory lookup. Try a name with an apostrophe, an absent name and a matching private record. Check what each can reveal.',
  },
  'cs50sql-client': {
    practice: {
      code: "SELECT id FROM jobs WHERE customer='Jo'\nORDER BY id LIMIT 1;",
      prompt: 'Which job ID appears first for Jo?',
      answer: '3',
      misconception: '1',
      feedback: 'Filter by customer before comparing identifiers.',
      reason: 'Jo has IDs 8 and 3. The smaller matching ID is 3, even though Sam has ID 1.',
      cue: 'Describe a client request in four parts. Choose the source, bound input, returned fields and stable order.',
      tables: [
        {
          name: 'jobs',
          columns: ['id', 'customer'],
          rows: [
            [8, 'Jo'],
            [3, 'Jo'],
            [1, 'Sam'],
          ],
        },
      ],
    },
    hint: 'Could an older copy return the right customer but the wrong status?',
    guide:
      'Trace one request from the bound customer to the current records. Sketch the three output columns and compare adjacent IDs.',
    project:
      'Create a status lookup for a help desk. Repeat it after a status change and with a customer who has no tickets.',
    steps: [
      [
        'Separate the name from the statement.',
        'Preserve the apostrophe as part of the supplied value.',
      ],
      [
        'Where does the supplied name enter?',
        'Compare the customer field with the parameter and project only identifiers.',
      ],
      [
        'Did the query fail or find nobody?',
        'Choose a representation of a successful collection with no entries.',
      ],
      [
        'Look at the Python container.',
        'Check what punctuation makes one item a tuple rather than a parenthesized string.',
      ],
      [
        'Follow the exception path.',
        'Find cleanup that runs whether the preceding work succeeds or raises.',
      ],
      [
        'What happens if no group exists?',
        'Count filtered rows as one aggregate without grouping by the absent name.',
      ],
    ],
  },
  'cs50sql-trail': {
    practice: {
      code: 'SELECT room FROM moves WHERE signed=1\nORDER BY h DESC LIMIT 1;',
      prompt: 'Which room has the latest confirmed arrival?',
      answer: 'Bay',
      misconception: 'Loft',
      feedback: 'The newest entry has no signature. Check which evidence is admissible.',
      reason: 'Filtering first leaves Bay at hour 8 as the newest confirmed room.',
      cue: 'Establish identity and admissible evidence before deciding which event is latest.',
      tables: [
        {
          name: 'moves',
          columns: ['room', 'h', 'signed'],
          rows: [
            ['Bay', 8, 1],
            ['Loft', 9, 0],
          ],
        },
      ],
    },
    hint: 'How do you connect the copy number to its moving box?',
    guide:
      'Trace the copy through its card, remove unsigned moves for that box and compare hours only among survivors.',
    project:
      'Reconstruct the last verified location of a crate. Add a later unsigned move and a signed move for a different crate. Neither should displace it.',
  },
  'cs50sql-verdict': {
    practice: {
      code: "CREATE TABLE moves(room,h);\nINSERT INTO moves VALUES ('Bay',8);\nCREATE VIEW latest AS SELECT room FROM moves\n ORDER BY h DESC LIMIT 1;\nINSERT INTO moves VALUES ('Pier',9);\nSELECT room FROM latest;",
      prompt: 'Which room does the saved report show now?',
      answer: 'Pier',
      misconception: 'Bay',
      feedback: 'The report is read after another arrival.',
      reason: 'A view reevaluates the latest move. The new hour 9 record supersedes Bay.',
      cue: 'Separate the evidence chain from the presentation. A live report should keep working when a stronger record arrives.',
    },
    hint: 'Which room determines the keeper and purpose?',
    guide:
      'Trace copy to box to signed destination, then look up that room’s details. Rehearse a later arrival before naming the report.',
    project:
      'Write a live chain-of-custody report. Add a later confirmed transfer and explain why the room and its responsible keeper must change together.',
  },
  'cs50sql-scope': {
    practice: {
      code: 'SELECT COUNT(DISTINCT r) FROM loans\nWHERE back IS NULL;',
      prompt: 'How many different radios need collection?',
      answer: '1',
      misconception: '2',
      feedback: 'The two open slips concern a single physical radio.',
      reason: 'Only radio 1 is outstanding. The collector needs one entry per object.',
      cue: 'State who will act on the report and what one row means to that person.',
      tables: [
        {
          name: 'loans',
          columns: ['r', 'back'],
          rows: [
            [1, null],
            [1, null],
            [2, 'Tue'],
          ],
        },
      ],
    },
    hint: 'Does the collector visit a radio once per object or once per document?',
    guide:
      'Set aside completed slips. Circle a radio identifier only on its first appearance in the remaining list.',
    project:
      'Write a DESIGN.md brief naming a reader, decision and excluded question. Include two sample records where counting documents would mislead the reader.',
    steps: [
      [
        'Identify the action this report supports.',
        'Pick the person responsible for obtaining outstanding equipment.',
      ],
      [
        'Where is completion recorded?',
        'Select the document key when the return field has no observation.',
      ],
      ['Is an unused device overdue?', 'Look for evidence that an issue actually happened.'],
      [
        'Could another reader verify it?',
        'Choose a requirement with explicit inputs and an observable outcome.',
      ],
      [
        'Can identical models identify physical objects?',
        'Choose a stable key assigned separately to each device.',
      ],
      ['What proves closure?', 'Count the slips that carry an actual return observation.'],
    ],
  },
  'cs50sql-sketch': {
    practice: {
      code: 'WITH radios(id) AS (VALUES (7)),\n slips(id,r) AS (SELECT 1,7 WHERE 0)\nSELECT COUNT(slips.id) FROM radios\nLEFT JOIN slips ON radios.id=slips.r;',
      prompt: 'How many real slips belong to radio 7?',
      answer: '0',
      misconception: '1',
      feedback: 'A placeholder produced by a join has no slip ID.',
      reason:
        'The radio survives even with an empty slip list. Counting a right-side identifier skips the placeholder.',
      cue: 'Draw relationships in both directions and ask whether zero partners are allowed at each end.',
    },
    hint: 'Which entity must appear even when it has no history?',
    guide:
      'Draw an unused radio beside a heavily borrowed one. Preserve both and tally only actual slip identifiers per radio.',
    project:
      'Draw your project relationships with optional ends marked. Invent a parent with no children and explain which report must still show it.',
    steps: [
      [
        'Which record can be created first?',
        'Imagine registering new equipment before any loan is made.',
      ],
      [
        'Trace one link from a document.',
        'Display the parent identity first and the matching document identity second.',
      ],
      [
        'Read the reference declaration.',
        'Check whether the child field may be absent as well as whether it must match.',
      ],
      [
        'Start where the reference is stored.',
        'Follow it to the identifier it names on the parent table.',
      ],
      ['Scan the radio column for repetition.', 'Look for the same device on two distinct documents.'],
      [
        'Begin with the entire equipment list.',
        'Keep devices with no matching history and display both key and model.',
      ],
    ],
  },
  'cs50sql-schema': {
    practice: {
      code: "PRAGMA foreign_keys=ON;\nCREATE TABLE radios(id INTEGER PRIMARY KEY);\nCREATE TABLE checks(id INTEGER PRIMARY KEY,\n radio INTEGER NOT NULL REFERENCES radios(id));\nSELECT COUNT(*) FROM pragma_foreign_key_list('checks');",
      prompt: 'How many parent references does checks declare?',
      answer: '1',
      misconception: '2',
      feedback: 'An identifier for the check itself is different from a reference to another table.',
      reason: 'Only radio points to a parent. The check ID identifies its own record.',
      cue: 'Give every table a clear identity. A child reference and a required field enforce different guarantees.',
    },
    hint: 'What would prevent a check for a nonexistent radio?',
    guide:
      'Test a duplicate check ID, a missing radio and an unknown radio separately. Make sure a linked row succeeds after the parent is created.',
    project:
      'Rebuild your schema from an empty file with foreign keys enabled. Record a valid linked pair and two rejected inserts, naming the constraint behind each rejection.',
    steps: [
      [
        'Inspect the existing table list.',
        'Choose the relation that can supply the referenced equipment key.',
      ],
      ['Can a model repeat?', 'Match the exact model text and return all corresponding keys.'],
      [
        'Start with an existing parent.',
        'Supply a fresh check identifier and verify the relationship can be stored.',
      ],
      [
        'Look beyond a restatement of syntax.',
        'Pick the note that explains which real-world mistake the rule prevents.',
      ],
      [
        'Did the operation reach validation?',
        'Repair the statement first and then change only the value under test.',
      ],
      [
        'What identifies retirement here?',
        'Require the device key, forbid a second entry for it and verify its parent exists.',
      ],
    ],
  },
  'cs50sql-operations': {
    practice: {
      code: "CREATE TABLE loan(id,back);\nINSERT INTO loan VALUES (1,NULL);\nUPDATE loan SET back='Wed' WHERE id=1;\nINSERT INTO loan VALUES (2,NULL);\nSELECT COUNT(*) FROM loan;",
      prompt: 'How many historical slips are now stored?',
      answer: '2',
      misconception: '1',
      feedback: 'Closing an existing loan leaves its document in place.',
      reason: 'One slip closed and one was added. Only the insertion increased the total.',
      cue: 'Classify each operation as correcting an event, completing it or recording a new event.',
    },
    hint: 'Which instruction creates a new slip identity?',
    guide:
      'Write the expected final row for each affected ID. Compare the number of stored rows and open rows separately after each operation.',
    project:
      'Add a daily project report and a correction script. Run a correction and a new event, showing which counts change and how history is preserved.',
    steps: [
      ['Could the same device appear again?', 'Choose the field unique to one document.'],
      [
        'Which row is new?',
        'Supply its own ID and the existing radio reference while leaving the return unknown.',
      ],
      [
        'Specify the intended failure.',
        'Keep the statement valid and violate just one documented rule.',
      ],
      [
        'Check for identifying information.',
        'Use fictional equipment and event details that reveal nothing about real borrowers.',
      ],
      [
        'Count documents per device.',
        'Compare the scope of a radio filter with a filter on a single slip.',
      ],
      [
        'Identify the still-open rows first.',
        'Assign the new day only to missing returns and compare all earlier dates afterward.',
      ],
    ],
  },
  'cs50sql-revision': {
    practice: {
      code: "CREATE TABLE loans(r,back);\nINSERT INTO loans VALUES (7,NULL),(7,NULL);\nCREATE VIEW due AS SELECT DISTINCT r FROM loans\n WHERE back IS NULL;\nUPDATE loans SET back='Fri' WHERE rowid=1;\nSELECT COUNT(*) FROM due;",
      prompt: 'How many IDs remain on the collection list?',
      answer: '1',
      misconception: '0',
      feedback: 'Check for another open slip on the same radio.',
      reason:
        'The second slip remains open. The radio leaves the list only when its last outstanding slip closes.',
      cue: 'Change one fact at a time. Predict which visible rows should change and which should remain stable.',
    },
    hint: 'Could two open slips refer to one radio?',
    guide:
      'Filter to open slips before collapsing repeated radio IDs. Compare the report after closing one slip and after closing the last.',
    project:
      'Revise your project with a view or index. Predict the effect of a data change and compare the revised and original report against that prediction.',
    steps: [
      [
        'Trace slip 9 to its device.',
        'Check whether any other open slip would still keep that device visible.',
      ],
      ['First remove completed loans.', 'Count unique equipment references among the remaining slips.'],
      [
        'Which thing is collected?',
        'Compare the number of physical devices with the number of documents.',
      ],
      [
        'Are you asking for data or execution details?',
        'Look for the instruction that describes how SQLite finds records.',
      ],
      [
        'Did the change affect an eligible row?',
        'Inspect the edited key and filter before blaming the reporting logic.',
      ],
      [
        'Write the original lookup first.',
        'Keep every slip field and the exact identifier while requesting a plan instead of data.',
      ],
    ],
  },
  'cs50sql-handover': {
    practice: {
      code: 'SELECT s.id FROM slips s JOIN radios r\n ON s.r=r.id ORDER BY s.id LIMIT 1;',
      prompt: 'Which slip ID starts the handover?',
      answer: '4',
      misconception: '2',
      feedback: 'The radio ID links the tables. It is not the slip identifier.',
      reason: 'The two documents share a radio. Ordering their own IDs places slip 4 before slip 8.',
      cue: 'Specify the report contract before testing a second dataset. The columns, eligibility rule and ordering must stay fixed even as values change.',
      tables: [
        {
          name: 'slips',
          columns: ['id', 'r'],
          rows: [
            [8, 2],
            [4, 2],
          ],
        },
        {
          name: 'radios',
          columns: ['id', 'model'],
          rows: [[2, 'Oak']],
        },
      ],
    },
    hint: 'Which identity must survive when two open slips share the same model?',
    guide:
      'Make one row per open slip. Trace the model through the radio key and order by the document ID. Repeat with an extra radio and compare the rule, not the row count.',
    project:
      'Reopen your exported files from scratch. Give a reader the setup order, sample question, expected rows and one limitation. Repeat with a new record and check the same report contract.',
    steps: [
      [
        'Locate the structure definitions.',
        'Identify the script that must run before data or reports can refer to tables.',
      ],
      [
        'Which field determines a repeatable order?',
        'Display both the slip identity and return state even for open slips.',
      ],
      [
        'Distinguish restoring text from running it.',
        'Find the step that gives the reader control over execution.',
      ],
      [
        'Can a checker determine whether the design is justified?',
        'Separate reproducible query evidence from written reasoning.',
      ],
      [
        'Imagine starting with an empty database.',
        'Look for setup or data that existed only in memory.',
      ],
      [
        'Which devices have evidence of issue?',
        'Group their documents by device and select the greatest document identifier per group.',
      ],
    ],
  },
}
