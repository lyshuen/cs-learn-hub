# CS50 SQL · From solving a case to designing a database

[Expansion overview](README.md) · [Coverage](../../COVERAGE.md#cs50-sql) · [Current course](../../src/courses/cs50sql/course.json) · [Harvard course outline](https://cs50.harvard.edu/sql/)

**Implementation update, 30 December 2026.** The [lesson map](cs50sql-implementation.md) records 62 lessons, the separate project workspace and the checks for returning detectives. The original 16-lesson audit and staged proposal are preserved below. Human observation and independent server reproduction are still open.

**Recommendation.** Keep the Tide Atlas investigations. Give beginners time to learn how to ask a precise question, choose a data model and test a claim on unfamiliar records. End with a database the learner designs and can rebuild from an empty file. The largest mismatch is the project. Solving a mystery on a supplied schema and designing a database exercise different skills.

## What the current path measures

The [catalogue](../../src/courses/cs50sql/catalog.ts) and [lesson builder](../../src/courses/cs50sql/content.ts) give each of eight sections two lessons. Each lesson has an exploration, a guided task, an independent challenge and four reviews. That gives **16 lessons, 48 lesson steps and 64 reviews**. The [grader](../../src/engine/sql/runtime.ts) runs SQL against both the displayed data and a changed copy, with extra checks for constraints, ordering and other techniques. [Eight conclusions](../../src/courses/cs50sql/findings.ts) also ask the learner to interpret evidence. Those strengths are worth keeping.

Harvard's [seven-week sequence](https://cs50.harvard.edu/sql/) sets the topic order. Below, each pair of links goes to the lecture notes and the assessed work. Problem titles identify the references, including alternatives. Each numbered item is **one proposed 5–10 minute lesson** with one main decision. Each independent check is the last new lesson's challenge or part of its project, counted once. All proposed stories and checks are Hub work. The [official submissions](https://cs50.harvard.edu/sql/project/) stay with Harvard.

| Section | Keep | Add | Proposed | First delivery |
| --- | ---: | ---: | ---: | --- |
| 0 · Querying | 2 | 6 | 8 | A |
| 1 · Relating | 2 | 7 | 9 | A |
| 2 · Designing | 2 | 6 | 8 | B |
| 3 · Writing | 2 | 5 | 7 | B |
| 4 · Viewing | 2 | 5 | 7 | B |
| 5 · Optimizing | 2 | 5 | 7 | C |
| 6 · Scaling | 2 | 6 | 8 | C |
| Final project | 2 | 6 | 8 | D |
| **Total** | **16** | **46** | **62** | |

Keep existing IDs, answers, review history and the first case. The numbers below give the order of the additions within each section. The section text places the existing lessons. Use the independent checks to decide where an explanation needs another example. The [playtest record](../PLAYTEST.md) has no beginner observations yet.

## 0 · Querying

[Lecture 0](https://cs50.harvard.edu/sql/notes/0/) · [Problem Set 0](https://cs50.harvard.edu/sql/psets/0/) covers Cyberchase, a choice between 36 Views and Normals, and Players. Learners must adapt selection, filtering, sorting and summaries to different datasets.

**Today.** [`cs50sql-library` and `cs50sql-courier`](../../src/courses/cs50sql/cases/querying.ts) cover choosing columns, missing values, patterns, ranges, tie-breaking and summaries. Some ideas first get practice in reviews. A novice needs more help distinguishing a record, a distinct value and a summary. The editor also hides the steps of opening and inspecting a database in a terminal.

**Sequence.** No prerequisite. Keep the library as a first success. Insert 1–4 before the courier and 5–6 after it.

1. Read a harbour manifest. Identify what one row means and match a column to its declared type. Compare the table viewer to a labelled SQLite shell transcript.
2. Choose which fields belong on a ticket. Alias a computed field and see how changing the selected columns changes which rows are distinct.
3. Decide which cargo is eligible under overlapping conditions. Use parentheses and test both ends of a range.
4. Look up a partial label. Compare single-character and variable-length wildcards, a blank label and an unknown label.
5. Choose between one winner and all tied winners. Sort by a second key only when the question calls for one deterministic answer.
6. Audit a tide gauge. Predict what happens to a count and an average if a reading is zero or absent.

**Independent check.** Give a second station's data in a different order. Require the number of actual readings and their mean, then change one zero to a missing reading. The result must match both files and the learner must explain which denominator changed.

## 1 · Relating

[Lecture 1](https://cs50.harvard.edu/sql/notes/1/) · [Problem Set 1](https://cs50.harvard.edu/sql/psets/1/) uses Packages, Please, DESE and Moneyball to move from a trail across tables to comparisons built from several sources.

**Today.** [`cs50sql-passes` and `cs50sql-parcels`](../../src/courses/cs50sql/cases/relating.ts) already exercise inner and left joins, grouping, set operations and subqueries. The main risk is a plausible total produced by multiplying rows. A join that returns the requested names can still count the same event twice.

**Sequence.** Needs filters and counts. Place 1–2 before passes, 3–5 between the two lessons and 6–7 after parcels.

1. Read a relationship diagram in both directions. Mark optional links and identify where a key must be unique.
2. Predict the number of joined rows before running a query. Compare a duplicate name with a duplicate key.
3. Preserve unmatched entries. Switch the left table, trace the nulls and compare the corresponding right and full join results.
4. Move a condition between the join and the final filter. Explain when an unmatched record disappears.
5. Group by identity. Decide whether a threshold applies to individual rows or to groups.
6. Follow a nested lookup. Test membership when the inner result is empty or contains a null.
7. Join two sets of events to one parent. Repair an inflated total and identify whether the question counts observations or distinct objects.

**Independent check.** Report every boat's passenger total despite multiple inspections per boat. Duplicate an inspection and add a boat with no passengers. Totals must remain stable, the empty boat must appear with zero and two boats sharing a name must remain separate.

## 2 · Designing

[Lecture 2](https://cs50.harvard.edu/sql/notes/2/) · [Problem Set 2](https://cs50.harvard.edu/sql/psets/2/) asks learners to model three domains in ATL, Happy to Connect and Union Square Donuts. The pressure shifts from querying a supplied schema to choosing what deserves a table or a constraint.

**Today.** [`cs50sql-seals` and `cs50sql-custody`](../../src/courses/cs50sql/cases/designing.ts) check column types, defaults, constraints, table alterations and a many-to-many link. SQLite affinity is explained, but the learner gets little practice discovering what an ambiguous type actually stored or defending a model from a short brief.

**Sequence.** Needs keys and join cardinality. Place 1–3 before seals, 4 before custody and 5–6 after custody.

1. Extract entities and events from a repair log. State what one row represents before naming columns.
2. Split a repeated address into its own table. Test a correction and explain which historical facts should stay unchanged.
3. Compare type affinity and actual storage with text that resembles a number. Preserve significant leading zeroes.
4. Decide which missing, duplicate and out-of-range entries to reject. Predict the interaction of nulls, defaults and checks.
5. Distinguish a permanent association from a repeated event. Choose a key that allows two legitimate visits by the same pair.
6. Revise a schema after a new requirement. Verify existing records survive and new relationships obey the revised rules.

**Independent check.** Design a tool-lending register. Allow a borrower to take the same tool on different dates, reject an unknown tool and a duplicated event, then add a return condition without losing old loans. Compare an entity diagram with actual links. Accept different key choices that meet the brief.

## 3 · Writing

[Lecture 3](https://cs50.harvard.edu/sql/notes/3/) · [Problem Set 3](https://cs50.harvard.edu/sql/psets/3/) pairs Don't Panic! with Meteorite Cleaning. The relevant skills here are understanding related changes and building a reproducible import from messy data.

**Today.** [`cs50sql-repair` and `cs50sql-audit`](../../src/courses/cs50sql/cases/writing.ts) include inserts, targeted corrections, deletions, retirement flags, importing from an existing table and triggers using old and new values. A preloaded staging table skips the problem of turning a raw file into reliable rows.

**Sequence.** Needs a constrained schema. Keep repair first. Follow it with 1–3, then audit, then 4–5.

1. Inspect a small fictional CSV with a header, quoted comma and empty field. Map it to text columns before converting values.
2. Separate invalid readings from genuine zeroes. Record a reason for every row left out.
3. Move checked rows into a constrained table. Decide which repeated observations are duplicates and make a second import safe.
4. Compare a correction, a retirement and a deletion when dependent rows exist. Predict what the history should show.
5. Follow a batch change through an audit trigger. Distinguish writing the current value again from a genuine state change.

**Independent check.** Import a lighthouse maintenance log twice in one run, then correct one entry. Verify accepted rows plus rejected or repeated rows account for every input, the second import adds no duplicates, and exactly one real correction is logged. Use a prepared local staging table until the file preview exists.

## 4 · Viewing

[Lecture 4](https://cs50.harvard.edu/sql/notes/4/) · [Problem Set 4](https://cs50.harvard.edu/sql/psets/4/) includes Census Taker, The Private Eye and Bed and Breakfast. The assignments call for reusable representations with particular columns, filters and summaries.

**Today.** [`cs50sql-views` and `cs50sql-brief`](../../src/courses/cs50sql/cases/viewing.ts) cover limited projections, aggregate views, active records and one-statement summaries. Linking view behaviour to an underlying write is a missing step. Choosing a view over a common table expression (CTE) needs an independent reason.

**Sequence.** Needs grouping, writes and triggers. Place 1–2 after views and 3–5 after brief.

1. Simplify a multi-table report into a named view with stable column names. Change the base rows and predict the new output.
2. Partition a bulletin by district. Verify that each public version exposes only the permitted columns, then explain who can still read the source table.
3. Run a two-report request. Decide when a CTE's single-statement lifetime is too short and when a temporary view is enough.
4. Give a view a retirement action using an `INSTEAD OF` trigger. Inspect both the visible list and historical records.
5. Restore a withdrawn notice without creating a duplicate. Compare the effect on detailed records and district summaries.

**Independent check.** Publish a list of active moorings and a total per district. Withdraw and restore one mooring through the view. Require a single preserved base row, correct recalculated totals and no contact details in either public result. The learner should explain why restricting columns alone cannot grant or revoke access.

## 5 · Optimizing

[Lecture 5](https://cs50.harvard.edu/sql/notes/5/) · [Problem Set 5](https://cs50.harvard.edu/sql/psets/5/) separates query choice with available indexes in In a Snap from designing a small effective index set in your.harvard.

**Today.** [`cs50sql-scans` and `cs50sql-handoff`](../../src/courses/cs50sql/cases/optimizing.ts) cover query plans, ordered lookups, partial and covering indexes, commit and rollback. The engine checks one database connection at a time. Storage reclamation and competing writers are explanatory text. The learner needs practice choosing across a workload.

**Sequence.** Needs multi-table queries and updates. Start with scans, insert 1–3, then handoff, then 4–5.

1. Compare equivalent lookups against existing indexes. Check result equality before discussing the plan.
2. Trace which side of a join each access step touches. Change the filter and inspect how a composite index's column order affects sorting.
3. Spend a two-index budget across a read-heavy and a write-heavy workload. Identify redundant indexes and distinguish free pages from a smaller file using a supplied storage trace.
4. Interleave two reservation requests on a timeline. Locate the stale read and predict which operation must wait or retry.
5. Test a reservation report during a failed update. Explain which observations show atomicity and which would require a second live connection.

**Independent check.** A ticket office needs a fast departure list and one remaining seat. Keep the list correct on changed records, show plan evidence for the chosen index and trace two requests so at most one seat is sold. Accept defensible alternative plans. Avoid elapsed-time thresholds and never claim a timeline proves real locking behaviour.

## 6 · Scaling

[Lecture 6](https://cs50.harvard.edu/sql/notes/6/) · [Problem Set 6](https://cs50.harvard.edu/sql/psets/6/) revisits Happy to Connect in MySQL, asks for distributed design reasoning in From the Deep and offers Python or Java for the database client exercise.

**Today.** [`cs50sql-replicas` and `cs50sql-bindings`](../../src/courses/cs50sql/cases/scaling.ts) use SQLite tables to represent revisions and regional partitions, then run queries with bound values. MySQL and PostgreSQL schema design, stored procedures, server permissions and a learner-written database client need dedicated practice.

**Sequence.** Needs design, transactions and indexes. Place 1–3 before replicas, 4–5 before bindings and 6 after it. Provide an annotated client skeleton for learners new to programming.

1. Translate an equipment register from SQLite to MySQL. Justify the identity, currency and date types and identify how to alter a field.
2. Compare the same design in PostgreSQL. Interpret supplied records showing how constraints and generated IDs behave.
3. Trace a parameterised stored procedure. Distinguish the input, the work performed and the caller's result.
4. Choose between a larger machine, read replicas and regional shards. Trace a delayed update and one unavailable region.
5. Assign a clerk and an auditor only the capabilities their roles need. Predict allowed and denied actions after a grant changes.
6. Connect a small catalogue search to a Python or Java client. Separate the supplied value from the statement, handle an empty result and release the connection.

**Independent check.** Recommend a design for a two-island repair service. Show which source can confirm a recent booking, identify a report that becomes incomplete when a region is unavailable, and demonstrate that an ordinary quoted name works as a bound value. Require a reason for the role boundary. Score explanations separately from client execution.

**Tool boundary.** Run the SQLite binding component locally. Use labelled dialect comparisons, transcripts and a role simulator for server concepts. The client task can begin with a trace and a portable exercise for a local driver. Award execution evidence only after the program has run against a real supported driver. Neither the Hub's Python interpreter nor a working SQLite query establishes MySQL, PostgreSQL or Java compatibility.

## Final project · An original case database

[Harvard's specification](https://cs50.harvard.edu/sql/project/) calls for an original database. It asks for annotated `schema.sql` and `queries.sql`, plus a `DESIGN.md` covering purpose, boundaries, entities, relationships, optimisation and limitations. The design includes an entity relationship diagram and a video overview of at most three minutes. Official submission, identifying information and certificate checks belong with Harvard.

**Today.** [`cs50sql-trail` and `cs50sql-verdict`](../../src/courses/cs50sql/cases/project.ts) reconstruct a sequence of signed events and test a conclusion against supplied evidence. The [notebook](../../src/courses/cs50sql/Editor.tsx) already invites learners to invent a case, change a clue and download a script. It has no separate schema, query, diagram and design deliverables or independent review of those choices.

**Sequence.** Complete the Tide Atlas pair as the guided finale. Add six short milestones for a separate project that learners can revisit over several sessions. Start sketching after section 2. Apply the later sections before the final review.

1. Pick an original question and an audience. Define one decision the database should support and one question outside its scope.
2. Sketch the entities and relationships, including optional links. Explain a design choice in a short note and offer a text equivalent to the diagram.
3. Write an annotated schema from an empty file. Test one valid relationship and two invalid records.
4. Build an invented sample dataset and annotated everyday operations. Include a correction and a way to retain or remove outdated records.
5. Change one clue. Predict what the report should now show, compare the actual output and justify a view or indexing decision using evidence.
6. Export the files and reopen them in a fresh environment. Give a short text walkthrough of the result, one trade-off and one limitation. A private spoken rehearsal is optional.

**Independent check.** Another reader should be able to rebuild the database, identify a meaningful constraint, rerun the report on both datasets and explain a conclusion the data cannot support. Check execution automatically where feasible. Review the diagram, scope, explanation and originality with a rubric. A runnable script alone cannot pass all four. Keep projects local, require no identity or recording and present the Hub assessment separately from Harvard credit.

## How to deliver this safely

| Stage | Work and dependencies | Evidence before expanding further |
| --- | --- | --- |
| A · 13 additions | Use the existing [evidence tables](../../src/courses/cs50sql/CaseFile.tsx), SQL editor and changed-file checks. Pilot the duplicate-join lesson first. | New learners should predict a row count, spot the inflated total and repair a different dataset without being told which join to use. Record assistance and later recall in the [playtest log](../PLAYTEST.md). |
| B · 16 additions | Add an accessible relationship diagram with text controls, then a local CSV preview using invented files. Extend existing schema and write probes to check multi-step changes. | Test malformed inputs and valid alternatives, retained history, failed writes, keyboard interaction and small-screen table headings. |
| C · 11 additions | Provide a labelled timeline and server comparison tool. Cross-check example traces against the named database and driver versions before publishing them. | Check plans against results and workload constraints. Have a reviewer reproduce each trace. Keep unexecuted examples explicitly labelled. |
| D · 6 additions | Provide a separate versioned project workspace. Save schema, sample data, queries, diagram and design as distinct drafts. Allow export, local re-import and a fresh rebuild. | Test an empty project, interrupted work, an invalid schema, a working alternative schema, a second dataset and a complete backup round trip. Ensure no restored file runs automatically. |

### Framework work to schedule before stage A

- **Protect returning learners.** [The first lesson](../../src/courses/cs50sql/course.json) stays `cs50sql-library`. [Prerequisites](../../src/courses/cs50sql/content.ts) currently follow array order. Declare actual dependencies and test old bookmarks, completed cases, pending reviews and newly inserted lessons against a pre-expansion backup. Clearly separate new work from an already earned case conclusion.
- **Keep the story legible.** The [clue board](../../src/courses/cs50sql/Editor.tsx) currently counts every lesson. Distinguish optional practice from story clues. Retain the eight current decisions and give the new investigations distinct IDs. Replace fixed assumptions of two lessons per section, 112 assignments and 16 clues in the [unit](../../tests/cs50sql.test.ts) and [browser](../../e2e/cs50sql.spec.ts) checks with reviewed expectations for each stage.
- **Match the assessment to the task.** The [current model](../../src/courses/cs50sql/model.ts) expects three SQL steps and four SQL reviews per lesson. Keep the changed-data checks for SQL. Use the [course framework](../COURSES.md) for new diagram, timeline and project activities. Require corresponding feedback and reviews before marking each concept verified. The [evidence map](../../src/courses/cs50sql/evidence.ts) currently assigns that status to every catalogue entry.
- **Respect runtime limits.** The [SQLite worker](../../src/engine/sql/runtime.ts) rebuilds each database per run. It allows 24 statements, 12,000 SQL characters and 100 rows per result, and blocks administrative operations such as `VACUUM`. The [notebook](../../src/courses/cs50sql/notebook.ts) holds one script and up to 4,000 characters of notes. Keep examples bounded, preserve the existing notebook on upgrade and give the project its own explicit limits and validation. Use [the SQL testing procedure](../TESTING.md) and rerun Web Studio checks whenever shared SQL behaviour changes.
