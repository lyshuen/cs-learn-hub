import { lead, table, type Chapter, type FileData, type Rules } from '../model'

const log: FileData = {
  tables: [
    table(
      'log',
      ['id INTEGER PRIMARY KEY', 'tag TEXT', 'hour INTEGER', 'active INTEGER DEFAULT 1'],
      [
        [2, 'K9', 19, 1],
        [5, 'F2', 19, 1],
        [6, 'K9', 21, 1],
        [8, 'TEST', 10, 0],
        [9, 'R4', 14, 0],
      ],
    ),
    table(
      'slips',
      ['tag TEXT', 'hour INTEGER'],
      [
        ['N2', 17],
        ['L5', 22],
      ],
    ),
  ],
  change: `INSERT INTO log VALUES(11,'K9',20,1),(13,'TEST',14,0),(15,'TEST',15,1),(16,'R4',21,0);
    INSERT INTO slips VALUES ('R4',23);`,
}
const inspect = 'SELECT * FROM log'
const edit: Rules = { inspect }
const audit: FileData = {
  ...log,
  tables: [...log.tables, table('audit', ['entry INTEGER', 'note TEXT'], [])],
}
function trace(events: string, reason: string): Rules {
  return {
    inspect: 'SELECT * FROM audit',
    demo: events,
    terms: ['CREATE', 'TRIGGER'],
    probes: [{ sql: events, reason }],
  }
}
const updates =
  "UPDATE log SET hour=20 WHERE id=2; UPDATE log SET hour=22 WHERE id=6; UPDATE log SET tag='Box' WHERE id=5;"
const insert = "INSERT INTO log(tag,hour) VALUES('B4',15),('L5',23);"

export const writing: Chapter = {
  topic: 'Writing',
  title: 'The altered records',
  lessons: [
    {
      id: 'repair',
      title: 'Repair the handoff log',
      question: 'Can you fix one entry without rewriting the entire night?',
      keywords: 'insert into values update set where delete soft delete import csv bulk',
      outcome: 'Insert, correct and retire records while preserving the other rows',
      misconception: 'An UPDATE without a condition changes only the selected row',
      file: log,
      note: 'Someone copied the night shift by hand. Try a SELECT with the same WHERE before editing. An id is assigned automatically. A new entry defaults to active = 1. Every run starts from the original log.',
      clue: 'The corrected time is 20. The original 19 was the gallery arrival, copied into the wrong line.',
      takeaway:
        'Use a condition that identifies exactly the rows you intend to change. Check the rest of the table too.',
      deeper:
        'An UPDATE or DELETE without WHERE affects every row. A flag can hide retired rows while preserving them for review. Import tools often load a CSV into a staging table like slips before moving the checked rows.',
      bridge: 'How could the log remember its previous values automatically?',
      follow: 'Try a reversible retirement instead of permanently removing a row.',
      steps: [
        lead(
          'insert',
          'File a late slip',
          'Add one log entry for tag B4 at hour 18. Let the database assign its id and active flag.',
          "INSERT INTO log(tag, hour) VALUES ('B4', 8);",
          "INSERT INTO log(tag, hour) VALUES ('B4', 18);",
          'Read the hour on the late slip.',
          'Supply one value for each listed column, in order.',
          'The omitted id and active fields receive the automatic key and default flag.',
          edit,
        ),
        lead(
          'cleanup',
          'Clear the practice scans',
          'Delete only inactive TEST rows. Keep every other entry, including real inactive records.',
          'DELETE FROM log WHERE active=0;',
          "DELETE FROM log WHERE active=0 AND tag='TEST';",
          'The log also contains real retired records.',
          "Combine the flag with tag='TEST' using AND.",
          'Both conditions must hold for a row to be removed.',
          edit,
        ),
        lead(
          'time',
          'Correct one handoff',
          'The signed ticket places entry 2 at hour 20. Change only that entry and preserve all other values.',
          'UPDATE log SET hour=20;',
          'UPDATE log SET hour=20 WHERE id=2;',
          'A tag can occur several times. The ticket names one entry.',
          'Use WHERE on the primary key after SET.',
          'The key limits the correction to a single handoff, even when other parcels share its time.',
          edit,
        ),
      ],
      reviews: [
        lead(
          'retire',
          'Keep a paper trail',
          'Mark all K9 entries inactive by setting active to 0. Leave the rows available to auditors.',
          "DELETE FROM log WHERE tag='K9';",
          "UPDATE log SET active=0 WHERE tag='K9';",
          'The records must remain in the log.',
          'Change the flag with UPDATE and filter by tag.',
          'This is a soft deletion. A later query can still recover the history.',
          edit,
        ),
        lead(
          'bulk',
          'Import the night batch',
          'Copy every tag and hour from slips into log. Use one INSERT with SELECT. Let id and active fill in automatically.',
          'SELECT tag, hour FROM slips;',
          'INSERT INTO log(tag,hour) SELECT tag,hour FROM slips;',
          'New slips may arrive before the import.',
          'Put the source query where VALUES would normally go.',
          'Each selected row supplies one new entry.',
          { inspect, terms: ['INSERT', 'SELECT'] },
        ),
        lead(
          'delay',
          'Adjust the late clock',
          'Add one hour to every active entry from hour 19 onward. Leave inactive records alone.',
          'UPDATE log SET hour=hour+1;',
          'UPDATE log SET hour=hour+1 WHERE active=1 AND hour>=19;',
          'Use each entry’s own previous time.',
          'Filter on the flag and include hour 19.',
          'The expression on the right reads each matching row before the change.',
          edit,
        ),
        lead(
          'restore',
          'Undo a retirement',
          'Reactivate the R4 records while keeping all other flags unchanged.',
          'UPDATE log SET active=1;',
          "UPDATE log SET active=1 WHERE tag='R4';",
          'The test entries should stay retired.',
          'Choose R4 using a text comparison in WHERE.',
          'The soft deletion can be reversed without recreating any rows.',
          edit,
        ),
      ],
    },
    {
      id: 'audit',
      title: 'Watch for changes',
      question: 'Can the register write its own correction slips?',
      keywords: 'trigger after update insert delete old new when audit trail',
      outcome: 'Use triggers to capture a change with the correct old or new values',
      misconception: 'A trigger runs once for the entire statement regardless of row count',
      file: audit,
      note: 'Create a trigger, then try an edit and SELECT * FROM audit in the same run. Within the trigger, OLD means the row before a change and NEW means the row after it. Check evidence simulates several edits on fresh copies.',
      clue: 'The archived tag for entry 2 reads K9. The correction was signed by the records office, which keeps a confidential address list.',
      takeaway:
        'A trigger reacts to each affected row. Choose the event and the version of the row your history needs.',
      deeper:
        'An INSERT has only NEW. A DELETE has only OLD. UPDATE OF hour fires when the assignment names hour, even if the value stays the same. WHEN can limit the action to genuine changes.',
      bridge: 'What can the office share without printing private addresses?',
      follow: 'Switch from tracking updates to tracking a deleted row.',
      steps: [
        lead(
          'arrivals',
          'Log arrivals automatically',
          'Create an AFTER INSERT trigger on log. For every new row, insert its id and tag into audit. The starter saves the wrong field.',
          'CREATE TRIGGER arrived AFTER INSERT ON log\nBEGIN\n INSERT INTO audit VALUES(NEW.id, NEW.hour);\nEND;',
          'CREATE TRIGGER arrived AFTER INSERT ON log BEGIN INSERT INTO audit VALUES(NEW.id, NEW.tag); END;',
          'The second audit column needs a tag.',
          'Read NEW.tag after insertion.',
          'Each new row contributes its own id and tag to the audit.',
          trace(insert + updates, 'The trigger must accept new entries and record their id and tag.'),
        ),
        lead(
          'previous',
          'Recover the earlier hour',
          'Create an AFTER UPDATE OF hour trigger on log. Record id and the old hour in audit each time hour is assigned.',
          'CREATE TRIGGER previous AFTER UPDATE OF hour ON log\nBEGIN INSERT INTO audit VALUES(NEW.id, NEW.hour); END;',
          'CREATE TRIGGER previous AFTER UPDATE OF hour ON log BEGIN INSERT INTO audit VALUES(OLD.id,OLD.hour); END;',
          'Which value would disappear during an overwrite?',
          'Read OLD.hour in the trigger body.',
          'The earlier hour survives even after the row changes. Tag-only edits do not fire this trigger.',
          trace(`${updates}UPDATE log SET hour=hour WHERE id=6;`, 'Check repeated assignments too.'),
        ),
        lead(
          'rename',
          'Catch a relabelled parcel',
          'Record id and the old tag in audit only when a tag actually changes. Use IS NOT to compare OLD.tag and NEW.tag, including NULL.',
          'CREATE TRIGGER relabel AFTER UPDATE OF tag ON log\nBEGIN INSERT INTO audit VALUES(OLD.id, OLD.tag); END;',
          'CREATE TRIGGER relabel AFTER UPDATE OF tag ON log WHEN OLD.tag IS NOT NEW.tag BEGIN INSERT INTO audit VALUES(OLD.id,OLD.tag); END;',
          'Some updates assign the original tag again.',
          'Place WHEN OLD.tag IS NOT NEW.tag before BEGIN.',
          'The guard skips identical assignments while still detecting a change to or from NULL.',
          trace(
            "UPDATE log SET tag=tag; UPDATE log SET tag=NULL WHERE id=2; UPDATE log SET tag='Z' WHERE id=2;" +
              updates,
            'Test repeated assignments and a missing tag.',
          ),
        ),
      ],
      reviews: [
        lead(
          'gone',
          'Preserve a removed tag',
          'After each DELETE on log, record the deleted id and tag in audit.',
          'CREATE TRIGGER gone AFTER DELETE ON log BEGIN INSERT INTO audit VALUES(OLD.id,OLD.hour); END;',
          'CREATE TRIGGER gone AFTER DELETE ON log BEGIN INSERT INTO audit VALUES(OLD.id,OLD.tag); END;',
          'No new row exists after a deletion.',
          'Read both values from OLD.',
          'The trigger can still read the deleted row during the operation.',
          trace(
            `${insert}DELETE FROM log WHERE active=0;`,
            'The trigger must run for each deleted row.',
          ),
        ),
        lead(
          'late',
          'Flag late arrivals',
          'After INSERT on log, record the new id and tag in audit only for hours 20 or later.',
          'CREATE TRIGGER late AFTER INSERT ON log BEGIN INSERT INTO audit VALUES(NEW.id,NEW.tag); END;',
          'CREATE TRIGGER late AFTER INSERT ON log WHEN NEW.hour>=20 BEGIN INSERT INTO audit VALUES(NEW.id,NEW.tag); END;',
          'Some arrivals in the same batch are early.',
          'Check NEW.hour in a WHEN clause.',
          'A single batch can produce different trigger decisions for different rows.',
          trace(`${insert}INSERT INTO log(tag,hour) VALUES('X',20);`, 'Include the boundary hour.'),
        ),
        lead(
          'changed',
          'Track the destination time',
          'After UPDATE OF hour on log, save id and the new hour in audit, including repeated assignments.',
          'CREATE TRIGGER moved AFTER UPDATE ON log BEGIN INSERT INTO audit VALUES(NEW.id,NEW.hour); END;',
          'CREATE TRIGGER moved AFTER UPDATE OF hour ON log BEGIN INSERT INTO audit VALUES(NEW.id,NEW.hour); END;',
          'Ignore assignments that only name tag.',
          'Use UPDATE OF hour and NEW.hour.',
          'Naming a column narrows which updates fire the trigger.',
          trace(`${updates}UPDATE log SET hour=hour WHERE id=6;`, 'Watch assignments to hour only.'),
        ),
        lead(
          'archive',
          'Record a retirement',
          'On a change from active 1 to 0 in log, write the id and the text retired into audit.',
          'SELECT * FROM audit;',
          "CREATE TRIGGER archive AFTER UPDATE OF active ON log WHEN OLD.active=1 AND NEW.active=0 BEGIN INSERT INTO audit VALUES(NEW.id,'retired'); END;",
          'Retiring an already inactive entry is not a transition.',
          'Use WHEN with conditions on both OLD.active and NEW.active.',
          'Comparing both states records the transition once.',
          trace(
            'UPDATE log SET active=0; UPDATE log SET active=1;',
            'Check the direction of the transition.',
          ),
        ),
      ],
    },
  ],
}
