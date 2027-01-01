# Course review

## Beginner learning quality · 1 January 2027

See the [nine-course audit](LEARNING-QUALITY.md) and [lesson-level evidence](curriculum/learning-quality.csv) for teaching depth, progression, repeated exercises, hints and the proposed playtest.

## Data Science Studio · 31 December 2026

Use [the local course](http://127.0.0.1:5173/#/cs50r) to compare the original and altered expressions, justify a repair and transfer it to another setting. In [Studio](http://127.0.0.1:5173/#/cs50r/tools/studio) select lesson 15, inspect the new manifest and compare a wrong result with an equivalent computation. Stop a running script and retry. For lesson 57 compare counts with measured heights and inspect the saved PNG. Rehearse the three package sources with testthat, export the ZIP, then check it in a clean native environment following CHECK.md. The [implementation guide](curriculum/cs50r-implementation.md) explains limits on browser checks, third-party downloads and draft size.

## Cyber Defense Lab · 31 December 2026

The [84-lesson path](curriculum/cs50cyber-implementation.md) separates a decision from its supporting evidence. In [lesson 48](http://127.0.0.1:5173/#/learn/cs50cyber-reopen), check that a limited opening is justified when isolation and checkout pass but refunds are unavailable. If no accessible refund alternative exists, waiting for full service is also defensible. Try pairing a good response with the wrong evidence and verify the feedback directs attention to the reason.

The instruments are small policy models. Risk costs are invented and the advisory queue omits many factors that would affect a real service. Use synthetic examples only. Human review is essential for content accuracy, alternatives, real-world eligibility and presentation quality.

## CS50x expansion · 30 December 2026

The local [110-lesson path](curriculum/cs50x-implementation.md) retains the earlier models and adds 67 lessons with one experiment, one guided task, a new challenge and four reviews apiece. The earlier review below describes the original activities. Each section now also offers an optional independent build.

Try the [memory pilot](../src/curriculum/field/buffer.ts) with a fresh guest profile. Predict the effect of an edit, compare shared and independent storage and try an undersized allocation. On the third task, ask why changing one letter requires room for an extra byte. Return later with a different pair of labels. Record help, reasoning and delayed recall separately from task completion.

Python exercises use local CPython, SQL checks use fresh SQLite databases, and the web exercises use the shared restricted browser preview and QuickJS. C is a controlled model with compiler checks on author examples. Flask request sequences are modelled. Completing the project exercises demonstrates practice with planning and testing. Only an independent demonstration can establish whether someone else can use a learner’s creation.

## CS50P · 30 December 2026

The [Python path](../COVERAGE.md#cs50p) has 74 lessons across ten weeks of the [official sequence](https://cs50.harvard.edu/python/) followed by six project lessons. The [implementation map](curriculum/cs50p-implementation.md) lists the independent tasks. Try the garden survey with reordered plots, write return-desk tests against five different implementations and check a trail counter using a one-pass source. No CS50x knowledge is assumed. Each lesson ends with a transfer problem and offers four review variations. The [testing guide](TESTING.md#cs50p-the-workshop-and-course-switching) describes how the programs and saved answers are checked.

| Stage | Check to reproduce | Scope and limits |
| --- | --- | --- |
| 0 · Functions and variables | Print the value of `boat`, follow a reassignment, add two numeric strings as numbers, then distinguish a printed price from a returned price. | A variable name can refer to text or a number. The workshop reads prepared lines of input. |
| 1–2 · Decisions and loops | Try a group of exactly six. Follow the first matching branch. Compare a loop’s last item with its excluded stop value. | Try cases on both sides of a boundary and at the boundary itself. |
| 3–4 · Exceptions and libraries | Recover after a bad entry. Try a saved response with a plausible time but an error status. | The API examples use local response data. They require no network or credentials. |
| 5 · Unit tests | Find a bug missed by two examples and predict which test order exposes a shared list. | The workshop runs ordinary functions and Python assertions. It does not install pytest or discover fixtures. |
| 6–7 · Files and regular expressions | Read a quoted comma in a CSV field. Compare a match inside a note with checking the whole code. | Each workshop run gets a fresh scratch folder. Downloads preserve the editor’s source files. |
| 8–9 · Objects and other Python features | Give two instances different contents. Combine a filter with a transformation, then check the remaining values after advancing an iterator. | Recorded steps select useful values and events. They do not display every operation in the interpreter. |
| Project | Check a departure at exactly the requested time, an unsorted timetable and an empty list. In the separate project starter a group of 20 should fit on a ferry with 20 seats. | A passing test only covers its assertion. Finishing the guided lesson records practice. The open-ended design, explanation and any official submission are separate. |

## CS50x · 20 December 2026

The [coverage register](../COVERAGE.md) is the inventory of published outcomes. This review compares the independent tasks and optional explanations with the [roadmap](../CS-Learn-Hub-Roadmap.md), [2026 course outline](https://cs50.harvard.edu/x/2026/syllabus/) and [technical references](SOURCES.md#technical-references). It records specific checks and limits for maintainers. It is an implementation review. Independent subject specialists and beginning learners have yet to review it.

## What the learner has to figure out

| Area | Check to reproduce | Interpretation and limits |
| --- | --- | --- |
| 0 · Foundations | On the rain gauge, 10110 is 22. On the new radio, 011 100 000 101 gives DOCK. Row 3 of the sailboat reads 00111. On the window, row 3 starts on the right and sends 00110. The ribbon turns between rows and sends 11001110. Change the event, move a block outside the loop or compare charge < 3 with charge ≤ 2. | The same bits get their meaning from the chosen representation. The two inequalities agree for whole values and disagree at 2.5. The toy codebooks are local conventions. The courier runs one script at a time. |
| 1 · C | A copied 4 survives a later assignment of 7. Compare `7 / 2` with `7 / 2.0`. Slide through all depths 0–20. Try a countdown from zero. In the seed relay, compare two calls on 2 with passing 5 to the second call. | The print format rounds a stored approximation for display. The model bounds expressions, integers, calls and trace length. It handles selected C statements and pure numeric expressions. Trusted examples also run through a [C17 compiler](../tests/c-reference.test.ts). |
| 2 · Arrays | A one-element tune ends at index 0. Repair FOX while keeping the two following bytes intact. Update only the first element of each complete pair and compare a one-cell row with a two-cell row. | `strlen` counts bytes before the first null. The null uses space and the digit 0 has a different value. A copy of a pointer can still reach shared storage. The strip uses ASCII. Invalid array access is stopped instead of predicting what a real program would do. |
| 3 · Algorithms | Eliminate the gap between 11 and 13. Try merging right-hand ties first. Use 0 and 1 for a pair-counting base case. Replacing the 16-file archive changes the cost calculation from 89 versus 128 to 64 versus 48. | Elimination relies on sorted input. Stable merging preserves the earlier ticket on equal keys. A comparison is one probe in the [cost model](../src/engine/growth.ts). The estimate ignores wall time and memory. |
| 4 · Memory | Point both controls at x, then repair the write intended for y. Keep BAT and CAT live in separate allocations. Read offsets 2–5 while preserving the header and status byte. | Address, value and lifetime are separate. These [symbolic allocations](../src/engine/heap.ts) assume allocation succeeds. Reading after release has no dependable result in C. File formats and addresses are fictional. |
| 5 · Structures | Connect X to C before redirecting B. Undo Kite before adding Cloud. A key of 40 cannot belong on the right of 50 even if it fits under 70. Rebuild chains for 1, 6, 11 and 16 at four then five buckets. | The list preserves reachability at every step. The tree is unbalanced and uses distinct keys. All four keys collide modulo five. More space by itself cannot guarantee faster searches. |
| 6 · Python | Check a decreasing range that prints 10, 7, 4. A stop at either 2 or 3 works. Group durations by stage, then try “04”, “5” and “3.5” as boat counts. | A stop is excluded. A repeated key can accumulate a value. Conversion and range checking decide different things. [Reference runs](../tests/python-reference.test.ts) cover the trusted programs and list slices. The trial input uses short printable ASCII text. |
| 7 · SQL | Keep both six-hour books and break ties by name. In the editor, compare `hours <= 6` with `7 > hours` for whole hours. Keep Ski with a missing event. Count distinct tags per locker to obtain 1, 2, 0. East has a missing tag, West has a repeated tag, and Loft has no deliveries. | An outer join can supply a row with nulls. COUNT of a column ignores null values. ORDER BY must settle the relevant ties. [SQLite comparisons](../tests/sql-reference.test.ts) distinguish ordered results from multisets. This is a small, read-only query model. |
| AI | Try a case where both band conditions pass. Change one recorded example and check all validation cases. In the gallery report, separate an identifiable time from a claim about preference. | The tree is hand-written. The [neighbour model](../src/engine/neighbor.ts) uses Manhattan distance and an explicit tie rule. Choosing examples after seeing validation errors consumes that feedback. A new test set would be needed to estimate generalisation. Reports and sources are fictional. |
| 8 · Browser | Use a real button for Play. Select just Moss without changing the guest print. Type a letter in a blank note, erase it and press Tab. Repeat while keeping the letter. | A keyboard can activate a button. A directly applied colour wins over an inherited value in this model. Two edits can leave no new value to commit. Compare [native events](../e2e/listener.spec.ts). The HTML and CSS preview is restricted. Learner JavaScript is never executed. |
| 9 · Flask | POST to the corrected route and distinguish Gold in the form from Blue in the query. Try a private captions setting beside a shared show. Keep Drift on a receipt after saving Tide. Then check the stored value, HTML source and visible text for Snow < Sun. | [Real Flask fixtures](../tests/support/flask_reference.py) compare requests, two-visitor histories and escaped text in templates. They run only in development. Real sessions can be shared or reset. Escaping in HTML text does not establish safety in every context. |
| 10 · Synthesis | Locate the first incorrect value in a bike return. Reopen a sound level in one read and keep either two or three edits for undo. | A correct calculation can still be lost at the write. A claim about a design has to fit the storage and operation limits. These models handle one request at a time and count numbers as slots. |
| Independent project | Start with an intended use and two distinguishable screens. Keep a test, revise a reachable behaviour, retest and explain. Reopen a copy and try the playable download while offline. | A [finite-state walk](../src/engine/maker.ts) checks observable change. Predicting both buttons and screens does not establish usefulness, originality or who designed it. The [maker and a willing observer](PLAYTEST.md) can evaluate those. This studio does not submit anything to Harvard. |

## Findings that changed the implementation

- Two independent calls on the same seed count, plus one, produced the same printed number as two successive seasons. [Helper checks](../tests/c.test.ts) now verify the path of the values and still accept equivalent expressions.
- A rule for even depths alone matched the six original example readings. [Interval checks](../tests/interval.test.ts) cover every stated input for five conditions. A learner can inspect the first exception with the slider.
- Several early reviews had identical reasoning. The [binary follow-ups](../tests/signals.test.ts) now include a left shift, a missing bit inferred from a clue and more than one legal repair. The [archive](../tests/growth.test.ts) and [table](../tests/buckets.test.ts) ask whether a change of data changes the best strategy.
- Four [earlier examples](../tests/transfer.test.ts) supplied complete answers to three final challenges. Changed the array boundary, locker report and receipt to require a different choice. The array repair checks every length from one through five and offers a jump to the first failing row. It makes no guarantee about untested lengths. The SQL comparison names the first record behind a missing or repeated tag.
- The browser explanation had conflated clicks with touches. The revised example distinguishes activation, editing and committing. Other clarifications concern UTF-8, C rounding, an unterminated string and the limits of session identity.

## Place value from switches to pictures

At the lighthouse, send 11 using 8, 2 and 1. The boat needs two more, but the 2 switch is already on. Replace it with 4. Now try going from seven to eight. Compare the patterns and how many switches changed. Watch whether the live equation helps a beginner explain why simply adding a light cannot always work.

In [Pixel postcard](../src/app/Postcard.tsx), clear the grid, then light the first and fourth pixels of the third row. The result is 16 + 2 = 18, represented by S in this codebook. The whole picture is AASAA. Invert the picture and the same row becomes 13, represented by N. Undo, then try making a different letter. A small phone now shows the place values and symbols beside the drawing. During observation, leave the choice of picture and strategy to the learner.

## Reopening earlier work

Open Review, choose a past mistake and try a copy. Change one decision, check it and compare the original. Use Reset copy to go back to the saved attempt. After a correct answer, Try again starts with the activity’s initial controls. Open saved work also gives access to first-try solutions. A new review still requires choosing a fresh challenge. Even an independent success in a copy cannot count as transfer or recall.

## A second signal

After [A low battery](../src/curriculum/signals.ts), try 1000 on a copy. All four one-light signals fall short of nine. Turn on the 2 as well, then compare the six two-light signals. In Warm the greenhouse, start with the original 0010 and try 0100. Only one lamp is on, but two switches changed. These experiments leave the saved answer and any feedback history unchanged.

## Moving and ending in the same place

The [dock robot](../src/curriculum/blocks.ts) can wait at B2 for a tap or run a whole square when the bell rings and finish at B2. A destination could satisfy both questions. In the round trip, shuttle and last-step reviews, trace each landing instead. Try going Down after the first shuttle crossing. The first difference is the Right block on the second pass. Rewind, step, then undo from move 3 and keep the first pair. Compare your route and correction in Review.

The [worked answer check](../tests/transfer.test.ts) tries unchanged inputs from every other activity in the lesson against each final challenge and review, including reviews in either order. It checks one example per source. Different input can still involve similar reasoning. Assess that distinction in a playtest.

## With or without the receipt

The station example used to answer the last [fact check](../src/curriculum/ai/claims.ts) unchanged. The garden desk now displayed 12 kits and sold 9. A learner can check the sale count directly or subtract main desk sales from the combined total. Covering D leaves A and C. Removing either of those as well leaves insufficient evidence. The reason for the purchase still needs another source. The exercise shows which of the authored justifications remain. It cannot evaluate a general argument or tell whether outside records are trustworthy.

## When LAND is only part of a name

In the [file review](../src/curriculum/memory/files.ts), interrupt LANDING after four letters and change the file to LAND. An earlier reader setting of offset 1 and count 4 used to pass this review unchanged. Now a learner can test a C condition with identical bytes and different declared lengths. Requiring four every time would lose full names of other lengths. The simulation models a valid length byte and one ASCII letter per item. [Count checks](../tests/file.test.ts) cover every delivery size from zero through the declared count. A compiled comparison uses real temporary files. It tests the authored examples, including an incorrect condition. Learner text stays in the simulator.

## Timing and reachability

The parcel example's sequence of adds and removes also printed every job in the old [buffer](../src/curriculum/structures/queues.ts). The printer now pauses after its first job until every other job has arrived. Try adding two jobs, printing Blue, adding Pink and printing again. The stopped move preserves both items. Add Mint after undoing it. Both two and three initial jobs can work. With Stack selected, return to just before the first wrong removal and change the removal rule without discarding the whole schedule.

The old [closed stop](../src/curriculum/structures/lists.ts) accepted the same pointer write as extending the tail. Skipping two stops now needs two independent changes. From C, bypass A. From B, bypass E. Reverse these edits to check that neither drops a required card. Off-route cards still have links in storage. A loop on a detached card has its own feedback. Prediction tasks hide this information until the learner has reasoned about reachability.

## Choosing the next problem

Try the pixel challenge with a hint. At the end, the scanner question leads to a reversed window. After returning to Review, choose the two-row printer instead, send half a draft and reload. [The selection test](../e2e/reviewChoices.spec.ts) checks that the draft wins, a fresh independent solution ends the earlier suggestion, and practising that problem again leaves the next unseen one available. The [course check](../tests/reviewChoices.test.ts) compares assisted and unaided routes for every lesson. The question is chosen by the author for the challenge as a whole. It cannot infer which part someone misunderstood.

## Showing which match is first

[The duplicate-label review](../src/curriculum/algorithms/search.ts) asks for the earliest 8. Seeing 8 in locker 3 establishes existence only. Probing 2 then 1 proves the lower boundary because 2 contains 8 and 1 contains 4. Either probe order works. The mixed rack has no ordering promise. Check all six positions, in any order, before claiming absence. [The tests](../tests/search.test.ts) use 155 sorted arrangements across lengths 3 to 8 and check each reachable route in the three-probe review.

## Reading a picture in the right order

[The pixel lesson](../src/curriculum/pixels.ts) uses a sail that faces one side. Try 11100. The feedback locates the first wrong column and the printer shows the mirror image. On the ribbon, try 11000111. The second pass begins at column 4, so the first differing bit belongs there. The label under the input always shows the printed row from the viewer’s left. The arrow above shows how to send it. [The checks](../tests/pixels.test.ts) cover every two-row message and each window row, including the convention that zero turns on a light.

## The ferry sign

In [Inside a letter](../src/app/Letters.tsx) split the accent in Café. The last symbol changes from C3 A9 to 65 CC 81 in hex. The whole name still has four grapheme clusters on browsers with segmentation. Its UTF-8 length changes from five bytes to six. On a six-byte sign the stop must now go outside the available space. Select eight bytes and check the extra slot. Switch to decimal and compare the digit 0 with the stop byte.

A symbol here is a grapheme cluster, an approximation of what someone perceives as a character. A browser without segmentation shows individual code points and omits the symbol challenge. The sign is a proposal. It never writes part of a name or promises the device can display every glyph. The field accepts at most 24 code points for inspection. The experiment keeps no names in the guest record.

## SQL Detective

[The path](../src/courses/cs50sql/content.ts) follows a fictional copy of the Tide Atlas. The [62-lesson sequence](curriculum/cs50sql-implementation.md) keeps two original clues per section and adds 46 investigations. The first investigation teaches projection, filtering, NULL, sorting and aggregates. Later cases cover joins and sets, constraints and junction tables, corrections and triggers, views and CTEs, indexes and transactions, and a model of replication, sharding and prepared queries. The final investigation combines three tables, distinguishes a request from a signed move and asks what the evidence supports. The [notebook](../src/courses/cs50sql/Editor.tsx) keeps case notes and a separate practice script. Six lessons after the verdict prepare an independent project in the [case database](../src/courses/cs50sql/Casebook.tsx).

- **Reproduction.** Count passenger groups that have the same size and check the effect of another inspection. Trace both directions of a nullable key. Try a malformed CSV record. Restore a hidden mooring and confirm the public totals update without losing private details. For the last seat, inspect how many rows each conditional update matches before rollback.
- **Project.** Start a fresh design or open the radio example. Rebuild the original and changed reports. Confirm that a missing link, a valid negative example and an unchanged report each stop the check. Inspect the exported files. Reopen them and compare the reports with the written prediction. Only a reader can judge originality, audience, diagram accuracy and limitations.

- **Evidence.** Correct SQL and a defensible interpretation are both required to close each case. The visible records determine the story. A second fixture tests the SQL separately. A matching result on two files cannot establish general equivalence. Technique-specific checks use a limited vocabulary and behavioural probes. Query checks compare values, duplicates and column position. Ordering matters where specified.
- **Limits.** SQLite runs on one connection per file, in a fresh worker. The checker exercises a subset of database features. Servers, actual replication, concurrent clients, network delays, permissions and long-term durability are outside the lab. A sample query plan illustrates the selected strategy for this SQLite build. It cannot establish a speedup in production.
- **Practice.** Run SQL performs no grading. Change a trigger and inspect the sample edits, or write a separate SELECT in the same script. The notebook keeps one active script and a separate notes field. Downloading a case script includes the fixture and SQL, including comments, but excludes the notes field. The project is self-directed. Its design and reasoning need human review.

## Web Studio

[CS50W](../COVERAGE.md#cs50w) has [88 lessons](curriculum/cs50w-implementation.md). The 20 original client lessons still drive the portfolio. The other 68 add three steps and four reviews each. Nine weekly builds lead to six independent milestones. The local lab uses Git and Django. Browser simulations cover request handling, merge decisions, deployment and traffic. Project notes are self-reported. The [portfolio](../src/courses/cs50w/Portfolio.tsx) makes working copies of a learner’s accepted challenges and offers two independent starters. Completing practice does not certify an app or count as an official course submission.

| Brief | What a learner can test | Scope |
| --- | --- | --- |
| Harbour Café | Semantic tags, a nested section heading, button sizing and breakpoints | A restricted HTML fragment and local CSS. The browser checks the elements and measures styles at several widths. |
| The broken shopfront | Working files, the index, commits, branch switches and merges | A local model of three files, short command sequences and a commit graph. No repository access. |
| Ferry fare calculator | Conditional pricing and the earliest eligible departure | Real Python functions with multiple inputs, including unsorted timetables and empty results. |
| Harbour noticeboard | First-match paths, typed captures, template conditions, loops and filters | A small Django-style URL and plain-text template model. It supports one level of blocks. |
| Lost and found | Model relationships, joins and schema changes that preserve old rows | SQLite runs SQL on disposable data. The learner translates model operations by hand. |
| West pier market | Prices and repeated add and remove events | QuickJS runs JavaScript. A small DOM model replays up to 32 clicks using ID lookups, values, text and boolean control states. |
| Live departures | Flex and grid layout, breakpoints and state changes | Browser layout and the same click model. The course leaves framework-specific components for further study. |
| Rescue launch day | Python assertions against correct and faulty functions, job failures and branch conditions | The dependency graph is a simulation. It cannot start a real release. |
| Festival weekend | Cache hits, a worker budget, spare capacity and ownership checks | Steady traffic with fixed hit rates. The authorization exercises use fictional identities. |
| Launch a harbour app | Request validation, parameter binding, stable SQL ordering and the message a visitor sees | A simulated HTTP exchange connects real Python, SQLite and JavaScript. The walkthrough can pause, replay and skip stages when a route or field fails. |

The [front-end playground](../src/courses/cs50w/files.ts) starts with a greeting. In **My own app**, change the audience and goal in `brief.txt`, adapt the six connected files and try missing, invalid and empty-result requests. The starter is an activity finder. ZIP files include the project source and instructions. A local Python server is included with each full-stack export. Outside the Hub, code runs with the permissions of the local browser or interpreter. Review it before running.

The sandboxed page permits a limited set of tags and styles. The preview represents buttons through an event model and displays results as text. External loads, real deployments, unrestricted browser scripting, accounts and a live Django service are outside this studio. Learner drafts stay with the shared guest book. A backup can restore code, so a restored program needs an explicit run or check.

## Scope, permissions and privacy

These are original exercises for the outcomes in the brief. The Hub is not a complete equivalent of all coursework or a credential. It leaves out many lecture details, including a complete Scratch environment, arbitrary source compilation, the full C library, database server administration, neural network training and hosting a web service. Official links are provided for deeper study. The [rights record](SOURCES.md) separates the course, original activities, application code and installed dependencies. No graded assignment solutions or course assets are required.

Check [About](../src/app/About.tsx), [local data controls](../src/app/Data.tsx) and the [test notes](TESTING.md) after any change to saving or downloads. There is one guest record per browser profile and origin. Names and accounts are unnecessary. Drafts, attempt text, projects and notes can contain personal text. Full and editable backups are readable by anyone with the file. Playable exports exclude private notes but still contain what the maker chose to display. Clearing the browser copy cannot remove downloaded files or another device's copy. Use invented data in lessons and tests.

The [continuous browser walkthrough](../journeys/continuity.spec.ts) checks that the learning path stays local. [Credit checks](../e2e/about.spec.ts) verify links and the bundled notices. Once an external resource is opened its host receives a request. A potential hosting provider, log retention, domain choice, production headers and any future data services would need review for that actual deployment. Public release requires separate project authorisation.

## What still needs people

Keyboard, reduced motion, forced colours, simulated phones, text magnification and [automated accessibility scans](../journeys/accessibility.audit.ts) are technical checks. A person using assistive technology should examine reading order, dynamic announcements, real-device controls and error recovery. No evidence yet establishes five-to-ten-minute pacing, enjoyment, voluntary continuation, unaided transfer or retention in real learners. Use the [voluntary protocol](PLAYTEST.md). Keep refusal, non-return and a lack of new questions distinct from unsuccessful attempts.
