import { lead, table, type Chapter, type Rules } from '../model'

const indexes = `SELECT k.seqno AS position, k.name AS field, i."unique" AS is_unique, i.partial
  FROM pragma_index_list('scans') AS i JOIN pragma_index_info(i.name) AS k
  ORDER BY i.seq, k.seqno`
const index: Rules = { inspect: indexes, terms: ['CREATE', 'INDEX'], ordered: false }
const stock = 'SELECT * FROM lockers'
const commit: Rules = { inspect: stock, transaction: 'COMMIT' }
const rollback: Rules = { inspect: stock, transaction: 'ROLLBACK' }
const start = 'BEGIN;\nUPDATE lockers SET count=count-1 WHERE id=1;\n'

export const optimizing: Chapter = {
  topic: 'Optimizing',
  title: 'Race against time',
  lessons: [
    {
      id: 'scans',
      title: 'Read a query plan',
      question: 'Can SQLite find one tag without walking the entire pier?',
      keywords: 'index b tree explain query plan search scan covering partial unique composite vacuum',
      outcome: 'Use a query plan to choose an index for a lookup and sort',
      misconception: 'Every index speeds up every read and costs nothing to maintain',
      file: {
        tables: [
          table(
            'scans',
            ['id INTEGER PRIMARY KEY', 'tag TEXT', 'pier TEXT', 'hour INTEGER', 'verified INTEGER'],
            [
              [1, 'F2', 'East', 18, 1],
              [2, 'K9', 'East', 21, 0],
              [3, 'B4', 'West', 21, 0],
              [4, 'K9', 'North', 22, 1],
              [5, 'N1', 'East', 17, 1],
            ],
          ),
        ],
        change: "INSERT INTO scans VALUES (6,'K9','South',23,0),(7,'F2','East',20,1);",
      },
      note: 'The harbour has a small sample of its scan log. EXPLAIN QUERY PLAN shows the strategy without fetching records. SCAN can visit every row. SEARCH uses a lookup. After creating an index, try the plan again in the same run.',
      clue: 'The indexed log shows an unverified K9 scan at East pier at 21, then a verified scan at North at 22.',
      takeaway:
        'Start a composite index with the equality filter, then add the ordering field. Check the plan for the actual query.',
      deeper:
        'SQLite typically uses ordered B-trees. A covering index holds every value the query needs. Extra indexes cost storage and writes. Deleting data can leave reusable space. VACUUM rebuilds a database to reclaim space and is outside this lab.',
      bridge: 'Can two locker totals stay consistent if a handoff fails?',
      follow: 'Try a different starting column when the question changes from a tag to a pier.',
      steps: [
        lead(
          'explain',
          'Look behind the search',
          'Show SQLite’s query plan for the starter lookup of all columns where tag is K9. Leave the SELECT intact.',
          "SELECT * FROM scans WHERE tag='K9';",
          "EXPLAIN QUERY PLAN SELECT * FROM scans WHERE tag='K9';",
          'A result row is different from a strategy.',
          'Prefix the query with EXPLAIN QUERY PLAN.',
          'SCAN scans means SQLite plans to walk the scans table. This output describes the work rather than running it.',
          { plan: true },
        ),
        lead(
          'lookup',
          'Replace a scan with a search',
          'Create one ordinary index on just tag. Run the plan below to see the effect. The checker inspects the index even if you remove the plan.',
          "CREATE INDEX lookup ON scans(pier);\nEXPLAIN QUERY PLAN SELECT * FROM scans WHERE tag='K9';",
          "CREATE INDEX lookup ON scans(tag); EXPLAIN QUERY PLAN SELECT * FROM scans WHERE tag='K9';",
          'The WHERE condition looks up a tag.',
          'Put tag inside the index parentheses instead of pier.',
          'The planner can now search by tag without visiting unrelated entries.',
          index,
        ),
        lead(
          'cover',
          'Follow one tag in time',
          "For SELECT hour FROM scans WHERE tag='K9' ORDER BY hour, create a single ordinary covering index on exactly the two columns in useful order.",
          'CREATE INDEX route ON scans(hour);',
          'CREATE INDEX route ON scans(tag,hour);',
          'Keep all entries for one tag together, then sort inside that group.',
          'Put the equality field before the time in the index definition.',
          'Within each tag, the index already holds hour in order. No separate table column is needed.',
          index,
        ),
      ],
      reviews: [
        lead(
          'pier',
          'Switch to a pier lookup',
          'Build one ordinary two-column index for filtering by pier and sorting those rows by hour.',
          'CREATE INDEX by_pier ON scans(hour,pier);',
          'CREATE INDEX by_pier ON scans(pier,hour);',
          'An equality lookup should narrow the range first.',
          'Put pier first, then hour.',
          'The pier prefix puts all its times into one range.',
          index,
        ),
        lead(
          'pending',
          'Index only pending scans',
          'Create a partial index called pending on tag for rows where verified=0. Use that exact condition so SQLite can match the search.',
          'CREATE INDEX pending ON scans(tag);',
          'CREATE INDEX pending ON scans(tag) WHERE verified=0;',
          'Only a subset of the log needs this index.',
          'Append WHERE verified=0 after the indexed columns.',
          'A partial index omits verified rows, reducing the number of entries to maintain.',
          {
            ...index,
            probes: [
              {
                sql: "SELECT * FROM scans INDEXED BY pending WHERE verified=0 AND tag='K9'",
                reason: 'Check the name pending and make sure the unverified search can use it.',
              },
            ],
          },
        ),
        lead(
          'scan',
          'Inspect an unindexed sort',
          'Show the plan for SELECT pier FROM scans ORDER BY hour. Look for the extra sorting step.',
          'SELECT pier FROM scans ORDER BY hour;',
          'EXPLAIN QUERY PLAN SELECT pier FROM scans ORDER BY hour;',
          'No index stores hour in this file.',
          'Keep ORDER BY and put EXPLAIN QUERY PLAN first.',
          'A temporary B-tree in this plan tells you SQLite must arrange the rows.',
          { plan: true },
        ),
        lead(
          'full',
          'Cover a three-field report',
          'Build one ordinary covering index for a pier lookup ordered by hour that also returns tag. Keep tag last.',
          'CREATE INDEX report ON scans(pier);',
          'CREATE INDEX report ON scans(pier,hour,tag);',
          'The index needs enough information to return the tag too.',
          'List pier, the sort field and the output field in that order.',
          'The last column supplies the output without another table lookup.',
          index,
        ),
      ],
    },
    {
      id: 'handoff',
      title: 'Transfer stock atomically',
      question: 'What if a parcel leaves one locker but never enters the next?',
      keywords: 'transaction begin commit rollback atomicity acid concurrency race lock',
      file: {
        tables: [
          table(
            'lockers',
            ['id INTEGER PRIMARY KEY', 'place TEXT', 'count INTEGER NOT NULL CHECK(count>=0)'],
            [
              [1, 'East', 4],
              [2, 'North', 2],
              [3, 'West', 1],
            ],
          ),
        ],
        change: 'UPDATE lockers SET count=count+3;',
      },
      outcome: 'Commit a complete transfer or roll back an interrupted one',
      misconception: 'Separate successful statements always make a safe transfer',
      note: 'Each run starts with the same stock. BEGIN groups changes. COMMIT makes the group stick for this run. ROLLBACK cancels it. Use a SELECT before and after a rollback to see the difference.',
      clue: 'The locker totals balance. A sealed package really did travel from East to North. The overseas office still lists it at East.',
      takeaway:
        'One transaction can keep several changes together. Roll it back if a required step fails.',
      deeper:
        'ACID describes atomicity, consistency, isolation and durability. Real connections may contend for locks. A read followed by a stale write can lose a change. This lab uses one connection, so it does not simulate simultaneous writers or durable storage.',
      bridge: 'Why would two offices disagree about the same parcel?',
      follow: 'Transfer stock in the reverse direction and check that the total stays constant.',
      steps: [
        lead(
          'cancel',
          'Stop a broken handoff',
          'One item left East, but the next locker refused it. Keep the deduction in the script and roll back the transaction.',
          `${start}COMMIT;`,
          `${start}ROLLBACK;`,
          'The original counts should survive.',
          'Replace COMMIT with ROLLBACK after the update.',
          'The deduction happened inside the transaction and was undone.',
          rollback,
        ),
        lead(
          'move',
          'Balance both lockers',
          'Move one item from East (1) to North (2). Keep both updates inside one committed transaction.',
          `${start}COMMIT;`,
          `${start}UPDATE lockers SET count=count+1 WHERE id=2; COMMIT;`,
          'A transfer keeps the total unchanged.',
          'Before COMMIT add one to count for id 2.',
          'The two changes become visible together when the transaction commits.',
          commit,
        ),
        lead(
          'split',
          'Complete a split shipment',
          'In one transaction move two items out of East (1), one each to North (2) and West (3). Commit only after both destinations receive their share.',
          'BEGIN;\n\nCOMMIT;',
          'BEGIN; UPDATE lockers SET count=count-2 WHERE id=1; UPDATE lockers SET count=count+1 WHERE id IN (2,3); COMMIT;',
          'A single UPDATE can target both destinations.',
          'Subtract two at id 1 and add one where id IN (2,3).',
          'Both recipients get one item. The overall stock stays constant.',
          commit,
        ),
      ],
      reviews: [
        lead(
          'return',
          'Reverse a journey',
          'Move one item from North (2) back to East (1) in one committed transaction.',
          'BEGIN; COMMIT;',
          'BEGIN; UPDATE lockers SET count=count-1 WHERE id=2; UPDATE lockers SET count=count+1 WHERE id=1; COMMIT;',
          'This time North gives up an item.',
          'Decrease id 2 and increase id 1 before committing.',
          'The same transaction pattern works in the other direction.',
          commit,
        ),
        lead(
          'arrival',
          'Register an outside delivery',
          'Add two items to every locker in one committed transaction.',
          'UPDATE lockers SET count=count+2;',
          'BEGIN; UPDATE lockers SET count=count+2; COMMIT;',
          'All three lockers should increase.',
          'Wrap the update in BEGIN and COMMIT.',
          'A single statement can change every matching row, here every locker.',
          commit,
        ),
        lead(
          'closed',
          'Cancel a temporary closure',
          'Temporarily change the place name West to Closed using UPDATE, then undo it with ROLLBACK. Keep both steps in one script.',
          "BEGIN; UPDATE lockers SET place='Closed' WHERE id=3; COMMIT;",
          "BEGIN; UPDATE lockers SET place='Closed' WHERE id=3; ROLLBACK;",
          'The final place name should remain West.',
          'Roll back after assigning place, without committing.',
          'ROLLBACK restores the earlier name without a second UPDATE.',
          rollback,
        ),
        lead(
          'redistribute',
          'Empty the West locker',
          'Move the entire count of West (3) into North (2), leaving West at zero. Commit as one transaction. The amount can vary.',
          'BEGIN; UPDATE lockers SET count=0 WHERE id=3; COMMIT;',
          'BEGIN; UPDATE lockers SET count=count+(SELECT count FROM lockers WHERE id=3) WHERE id=2; UPDATE lockers SET count=0 WHERE id=3; COMMIT;',
          'Read the old stock before zeroing it.',
          'Add a scalar SELECT of locker 3 to the count at locker 2.',
          'The source count is read before it changes, even if the shipment grows.',
          commit,
        ),
      ],
    },
  ],
}
