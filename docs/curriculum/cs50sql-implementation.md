# CS50 SQL lesson map

30 December 2026 · [Expansion plan](cs50sql.md) · [Coverage](../../COVERAGE.md#cs50-sql) · [Course guide](../COURSES.md#expand-an-existing-course)

**62 lessons, 186 steps and 248 reviews.** The 16 original Tide Atlas lessons keep their versions, task IDs, eight evidence decisions and clue board. The 46 additions contain 129 tasks that run SQLite and 193 decisions about the evidence. Several SQL answers also need an interpretation. Each lesson has four reviews covering a boundary, another representation, an error and a fresh application.

## Try the course

- Start with the [missing book](http://127.0.0.1:5173/#/cs50sql). Returning detectives can follow **Explore new lessons** from a completed original case. The [notebook](http://127.0.0.1:5173/#/cs50sql/tools/desk) still holds its own script, notes and 16 clues.
- At [the duplicate inspection](http://127.0.0.1:5173/#/learn/cs50sql-totals), predict the number of pairs before running a join. Repair the total for each boat. Test the rule against an empty boat, another inspection and two equally large groups.
- Preview a [CSV log](http://127.0.0.1:5173/#/learn/cs50sql-stage), [restore a mooring](http://127.0.0.1:5173/#/learn/cs50sql-restore) and check a [two-index budget](http://127.0.0.1:5173/#/learn/cs50sql-budget). Local CSV edits stay separate from the fixed exercise data.
- Begin a [case database](http://127.0.0.1:5173/#/cs50sql/tools/casebook) after Designing. Finish the Tide Atlas first if you prefer. The six final lessons rehearse the steps with a radio club. Use your own question and invented records for your handover.

The links use the default development server. The sequence below follows the numbered proposals in each section. The full order includes original clues. Each row links to the source of a new lesson.

## Week 0 · Querying · 8 lessons

`cs50sql-library` → `cs50sql-manifest` → `cs50sql-tickets` → `cs50sql-cargo` → `cs50sql-labels` → `cs50sql-courier` → `cs50sql-podium` → `cs50sql-gauge`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Open the harbour manifest](../../src/courses/cs50sql/practice/querying.ts) | What does a row in the harbour manifest stand for? | Give the dock and unit count for shipment 8. |
| 2 | [Print a ticket](../../src/courses/cs50sql/practice/querying.ts) | Why can adding one column bring duplicates back? | Print unique combinations of dock and total price. Name the columns dock and price. |
| 3 | [Clear a cargo gate](../../src/courses/cs50sql/practice/querying.ts) | Which dock rule accidentally admits an unapproved load? | Return ids from E or W only when cleared and carrying 4 through 6 units inclusive. |
| 4 | [Read a torn label](../../src/courses/cs50sql/practice/querying.ts) | Can a wildcard match a label with no characters? | Return id and dock for labels beginning with A followed by exactly one character. |
| 5 | [Report a tie](../../src/courses/cs50sql/practice/querying.ts) | When does the fastest boat win without a tie-break? | Return boat and minutes for every fastest finisher. |
| 6 | [Audit a tide gauge](../../src/courses/cs50sql/practice/querying.ts) | Does a reading of zero belong in the mean? | Report the number of actual readings and their mean, in that order. |

## Week 1 · Relating · 9 lessons

`cs50sql-edges` → `cs50sql-pairs` → `cs50sql-passes` → `cs50sql-outer` → `cs50sql-placement` → `cs50sql-groups` → `cs50sql-parcels` → `cs50sql-nested` → `cs50sql-totals`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Read both ends of a link](../../src/courses/cs50sql/practice/relating.ts) | Can a call exist without a boat in the register? | Report call id and boat name for every assigned call. |
| 2 | [Count the pairs](../../src/courses/cs50sql/practice/relating.ts) | How many matches can one key create? | Return total matched pairs then the number of distinct boats represented. |
| 3 | [Keep the unmatched side](../../src/courses/cs50sql/practice/relating.ts) | Which rows disappear when the register changes sides? | Return boat id then call id, preserving unmatched rows on both sides. |
| 4 | [Move the filter](../../src/courses/cs50sql/practice/relating.ts) | Can a port filter erase a boat that never visited? | List every boat id and its A call ids. Keep a NULL for boats without A calls. |
| 5 | [Set a group threshold](../../src/courses/cs50sql/practice/relating.ts) | When do you count calls before filtering? | Give port and count for ports with at least two assigned calls. |
| 6 | [A missing member](../../src/courses/cs50sql/practice/relating.ts) | Why can NOT IN lose every unlisted boat? | Return id and name of boats with no call at A. Handle unassigned calls. |
| 7 | [The duplicate inspection](../../src/courses/cs50sql/practice/relating.ts) | Why did six passengers turn into twelve? | Return boat id, name and total passengers for every boat. Include zero. An inspection can repeat without a new boarding. |

## Week 2 · Designing · 8 lessons

`cs50sql-entities` → `cs50sql-addresses` → `cs50sql-affinity` → `cs50sql-seals` → `cs50sql-rules` → `cs50sql-custody` → `cs50sql-loan-key` → `cs50sql-loan-change`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [One row per repair](../../src/courses/cs50sql/practice/designing.ts) | Is a second visit a new tool or a new event? | For each yard id in the log show the number of repairs and number of different tool names. |
| 2 | [Preserve the signed slip](../../src/courses/cs50sql/practice/designing.ts) | Which address should change when the yard moves? | Move yard 1 to East without changing any signed slip. |
| 3 | [Keep the leading zeroes](../../src/courses/cs50sql/practice/designing.ts) | Is 007 a quantity or a label? | Return tag, reading and the actual storage class of reading. |
| 4 | [Defaults and refusals](../../src/courses/cs50sql/practice/designing.ts) | Does a range check reject an unknown count? | Create crates(label,qty) matching every rule in the brief. |
| 5 | [Allow repeat loans](../../src/courses/cs50sql/practice/designing.ts) | Which key allows the same tool to be borrowed twice? | Create loans with required person, tool and day columns. Reference both parent ids and forbid duplicate events. Any additional key must populate automatically. |
| 6 | [Change the loan register](../../src/courses/cs50sql/practice/designing.ts) | How do you add a return condition without losing old loans? | Add condition to loans. Allow NULL, 'good' or 'worn'. Keep old loans and all key rules. |

## Week 3 · Writing · 7 lessons

`cs50sql-repair` → `cs50sql-stage` → `cs50sql-rejects` → `cs50sql-replay` → `cs50sql-audit` → `cs50sql-retire` → `cs50sql-maintenance`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Preview a lighthouse file](../../src/courses/cs50sql/practice/writing.ts) | How many fields are in a record with a quoted comma? | Create staging with text columns job, site and qty. Copy all data rows, even incomplete and repeated ones. |
| 2 | [Account for rejected readings](../../src/courses/cs50sql/practice/writing.ts) | Can a bad reading become a plausible zero? | Return line and reason for every rejected reading. Use 'blank' for empty text and 'invalid' for other errors. |
| 3 | [Replay a clean import](../../src/courses/cs50sql/practice/writing.ts) | How can yesterday’s file arrive twice safely? | Load valid records into jobs once. The checker runs your import twice. Preserve every original raw record. |
| 4 | [Retain the visit history](../../src/courses/cs50sql/practice/writing.ts) | What remains after a job is retired? | Retire job 1 and correct the site of job 2 to Bay. Preserve all visits and other jobs. |
| 5 | [Audit the second delivery](../../src/courses/cs50sql/practice/writing.ts) | How many changes did a batch update really make? | Create an update trigger for edits, import valid jobs twice, then set job 02 to 1. Preserve raw. Keep just one copy per job. A repeated assignment must leave no trace. |

## Week 4 · Viewing · 7 lessons

`cs50sql-views` → `cs50sql-bulletin` → `cs50sql-district` → `cs50sql-brief` → `cs50sql-temporary` → `cs50sql-withdraw` → `cs50sql-restore`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Name the bulletin](../../src/courses/cs50sql/practice/viewing.ts) | What happens to a view when its source changes? | Create board(id,district) for all active moorings. It must follow later changes. |
| 2 | [Separate the districts](../../src/courses/cs50sql/practice/viewing.ts) | Can a short public list replace access controls? | Create bay_list and hill_list from board. Each exposes only id for its district. |
| 3 | [Two reports, one session](../../src/courses/cs50sql/practice/viewing.ts) | How long must the shared result remain available? | Create a temporary view today(id,district) over board for two reports in one connection. |
| 4 | [Retire through a view](../../src/courses/cs50sql/practice/viewing.ts) | Can removing a notice keep its history? | Create a trigger so deleting a row of board retires that berth while keeping its complete record. |
| 5 | [Bring back a mooring](../../src/courses/cs50sql/practice/viewing.ts) | Can one notice return without a second base row? | Create counts(district,total) for active districts. Add an INSTEAD OF INSERT trigger to board that restores a retired berth by id. The checker withdraws and restores two notices. |

## Week 5 · Optimizing · 7 lessons

`cs50sql-scans` → `cs50sql-equivalent` → `cs50sql-join-plan` → `cs50sql-budget` → `cs50sql-handoff` → `cs50sql-contention` → `cs50sql-office`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Check before tuning](../../src/courses/cs50sql/practice/optimizing.ts) | Do two faster-looking queries return the same trips? | Inspect the plan of that East list. Use EXPLAIN QUERY PLAN with the same projection and ordering. |
| 2 | [Trace the access paths](../../src/courses/cs50sql/practice/optimizing.ts) | Which side of the join needs the ordered lookup? | Show the plan for trip id and pier name, joined by code, filtered to W on trips and ordered by minute. |
| 3 | [Spend two indexes](../../src/courses/cs50sql/practice/optimizing.ts) | Which index can serve two requests without another write cost? | Index both requests within the budget. Serve trips by pier ordered by minute then id and ids by exact minute. Keep all data. |
| 4 | [The last seat](../../src/courses/cs50sql/practice/optimizing.ts) | When does the second request become stale? | Use one UPDATE to reserve a seat on trip 1 only if available. A full trip must match zero rows. The checker repeats your update. Never oversell. |
| 5 | [Reopen the ticket office](../../src/courses/cs50sql/practice/optimizing.ts) | What can a failed reservation tell us about atomicity? | Create one index for East departures ordered by minute then id. Use two conditional UPDATEs in a transaction for trip 1. A full trip must match zero rows. Roll back. Leave all trip data unchanged. Show the plan with Run SQL. |

## Week 6 · Scaling · 8 lessons

`cs50sql-mysql` → `cs50sql-postgres` → `cs50sql-procedure` → `cs50sql-replicas` → `cs50sql-islands` → `cs50sql-roles` → `cs50sql-bindings` → `cs50sql-client`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Translate the register](../../src/courses/cs50sql/practice/scaling.ts) | How should a MySQL register store an exact fee? | Choose the MySQL design with generated ids, exact fractional fees and calendar dates. |
| 2 | [Compare generated keys](../../src/courses/cs50sql/practice/scaling.ts) | What happens when a caller supplies a generated id? | Keep generated ids and widen just the PostgreSQL fee. Choose the matching change. |
| 3 | [Trace a procedure call](../../src/courses/cs50sql/practice/scaling.ts) | Which part of a procedure call comes from the caller? | Reproduce the procedure’s result locally. Return only waiting ids in the supplied region using :value. |
| 4 | [A missing island](../../src/courses/cs50sql/practice/scaling.ts) | Can a quick East report claim to cover both islands? | Return island and count of waiting repairs for every island with waiting repairs. Use the current source. |
| 5 | [A clerk and an auditor](../../src/courses/cs50sql/practice/scaling.ts) | Does seeing a report require permission to edit it? | A temporary booking grant was added for the auditor. Which change restores independent review? |
| 6 | [Connect the repair search](../../src/courses/cs50sql/practice/scaling.ts) | Can a quoted name travel separately from a query? | Return id, island and current status from the source for the supplied customer, ordered by id. Use :value. |

## Final project · 8 lessons

`cs50sql-trail` → `cs50sql-verdict` → `cs50sql-scope` → `cs50sql-sketch` → `cs50sql-schema` → `cs50sql-operations` → `cs50sql-revision` → `cs50sql-handover`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Define a decision](../../src/courses/cs50sql/practice/project.ts) | Which question can this database actually answer? | Give each radio id still out exactly once. |
| 2 | [Describe the links](../../src/courses/cs50sql/practice/project.ts) | How can one radio have several slips without a new identity? | Report each radio id with the number of slips, even zero. |
| 3 | [Build from an empty file](../../src/courses/cs50sql/practice/project.ts) | What evidence shows that a constraint works? | Create checks(id,radio) with a unique required id and a required radio reference. In your own schema explain one constraint in a comment. |
| 4 | [Rehearse daily operations](../../src/courses/cs50sql/practice/project.ts) | How can a correction keep earlier evidence intact? | Correct slip 8 to Tue, close slip 9 on Wed and add open slip 20 for radio 3. Keep every earlier slip. |
| 5 | [Change one clue](../../src/courses/cs50sql/practice/project.ts) | Which prediction would disprove the report? | Create collect(radio) listing each outstanding id once. It must update after a return. |
| 6 | [Hand over a case](../../src/courses/cs50sql/practice/project.ts) | Can a reader reproduce the finding from the exported files? | Produce a handover report of each open slip id and radio model in ascending slip order. |

## Project handover

The [case database](../../src/courses/cs50sql/Casebook.tsx) saves a separate version 1 draft on the device. Use My data for a private backup including review marks. Download the uncompressed ZIP for handover. All entered files are shared in that ZIP. Reopening requires confirmation and runs nothing. Read the scripts before testing.

1. Explain the audience, decision, exclusions and original model in DESIGN.md. Add diagram.txt with one parent key → child key per line. Describe optional and many-to-many links in words.
2. Annotate schema.sql. Include a linked pair, a correction and a retention decision in sample.sql. Provide two inserts that violate different constraints in invalid-1.sql and invalid-2.sql.
3. Annotate the read-only queries.sql. Predict the effect of changed.sql in prediction.txt. Compare the report on two fresh databases. The worker checks a populated relationship, constraint failures, a changed report and comments. It cannot verify the meaning of the prediction or the quality of the design.
4. Reopen the ZIP and repeat the comparison. Ask a reader to explain a constraint, a trade-off and one claim the records cannot support. Check scope, diagram, explanation and originality separately. An optional private walkthrough needs no identity or recording. [Harvard’s project](https://cs50.harvard.edu/sql/project/) has separate video, submission and credit requirements.

## Execution boundaries

The SQLite worker uses a fresh database for each run. Each SQL activity checks two sets of records. A file set is limited to 24 statements, 12,000 SQL characters and 100 rows per result. Query plans are evidence of access paths. They do not measure elapsed time. The [portable Python example](../../src/courses/cs50sql/practice/client.ts) uses the standard sqlite3 driver. Browser progress records the binding exercise only.

The supplied dialect comparisons follow MySQL 8.4 [generated keys](https://dev.mysql.com/doc/refman/8.4/en/example-auto-increment.html) and [table changes](https://dev.mysql.com/doc/refman/8.4/en/alter-table.html), PostgreSQL 17 [identity columns](https://www.postgresql.org/docs/17/ddl-identity-columns.html) and [table changes](https://www.postgresql.org/docs/17/sql-altertable.html), and the MySQL [procedure syntax](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html). The comparisons, access rules, replica delays and concurrent timelines are teaching models. No MySQL or PostgreSQL server runs here. Independent server reproduction and [beginner observation](../PLAYTEST.md) remain open.
