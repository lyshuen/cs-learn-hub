# What the checks can establish

The roadmap specifies the public behaviours to test. These are the test boundaries used for autonomous implementation.

- The browser journey captures visible instructions, meaningful interaction, a plausible error, an explanation, recovery, exit, refresh and return. Checks run against a production build at narrow phone and desktop widths. They cannot establish curiosity or comprehension.
- The activity interface takes a versioned definition and a learner attempt. Check independently worked answers, alternate valid constructions, invalid and boundary cases, the first divergence and reproducible variations. This does not validate rendering.
- The course catalogue and author validation interface check required teaching fields, graph integrity, solvable variants and stable references. A person must still review the learning design and subject matter.
- The progress interface records a learner's actions and restores work across sessions. Check assistance, independent evidence, delayed recall, update safety and storage failures. Use test clocks and disposable browser contexts. Never count these runs as people.
- Production checks include a strict type check and a build. Accessibility scans supplement keyboard, text-equivalent, focus, mobile, slow-connection and reduced-motion walkthroughs. They cannot establish accessibility for every user.

## One complete local check

From the repository root install the locked packages with `npm ci`. Install the Playwright browsers with `npx playwright install chromium webkit firefox`. The Chromium checks can also use installed Google Chrome. Provide a C17 compiler, `python3` and the Flask fixture described below. Run `npm run verify`. This starts with the same [tool probes](../scripts/runtimes.ts) used by the individual comparisons. If the reference tools are missing it gives setup guidance before running the suite. Review the test totals for skips and failures. Local previews use ports 4178 and 4180.

The shorter `npm run check` works with optional reference tools missing, reporting the skipped comparisons. It runs lint, Node tests, build and Chromium examples. The full run adds `npm run journeys`, `npm run reflow`, `npm run accessibility` and `npm run compatibility` in sequence. On a development machine that needs a separate home for Firefox, use the environment settings under Accessibility and continuity with `npm run verify`. Keep the browser location consistent at install and test time.

## Course registration and withdrawal

Run `npm run courses:proof` after installing dependencies and Chromium or Google Chrome. The [registration proof](../scripts/registration-proof.ts) copies the app and [example courses](../examples/courses) to a temporary directory without generated indexes. It runs both forms of `npm run course:new` with unique course IDs. You can keep your own copies of the starters installed. All work stays local and the script removes the temporary directory.

The proof checks live folder discovery, a disposable author preview and separate builds for draft, unlisted, published and changed workshop versions. It verifies the release files, artwork, public pages and opening script. It opens an unlisted course by direct link, then delays a return visit while another tab edits CS50x. Both tabs must keep their work. The rest of the walkthrough covers real Python grading, cancellation, a worker failure, a review, workshop use, withdrawal, backup restore and return.

Run `npm run courses -- --preview` to check a new folder including a draft. Use `npm run coverage` after changing published or unlisted lessons, then run `npm run verify`. The [registry tests](../tests/courseRegistry.test.ts), [worker tests](../tests/pluginRuntime.test.ts) and [progress checks](../tests/pluginProgress.test.ts) cover invalid references, duplicate IDs, stale submissions and recovery. The [course guide](COURSES.md) explains how to supply a testable editor and when to change versions.

## Production journeys

Run `npm run build && npm run journeys`. The separate suite in `journeys/` exercises every learnable outcome at 320 × 740 and 1440 × 960. It sends a wrong answer, requests help, reloads, solves each step, then takes every distinct review by using learner controls. It also checks for viewport overflow, clipped text and runtime exceptions. Additional courses automatically get layout and accessibility checks of their home, Explore, Review, credits and workshop pages. The reachability example comes from the author tooling. Compare against the independently worked literals and boundary cases in `tests/` before treating results as evidence. Run a subset with `npm run journeys -- --grep 'bits|codes|pixels'`.

## CS50P, the workshop and course switching

The [CS50P checks](../tests/cs50p.test.ts) cover both course endings and the per-week lesson totals. The [practice checks](../tests/pythonPractice.test.ts) run all 177 coding activities in the browser interpreter under Node, including alternate solutions, weak tests, incorrect diagnoses and unchanged input files. The [browser checks](../e2e/pythonPractice.spec.ts) cover saved milestones, a failed interpreter download, the garden survey, fault detection and the project checklist across a backup and restore. The [connected journey](../journeys/continuity.spec.ts) starts a CS50x draft, works through every Python lesson and a review per lesson, saves final-project notes, then returns to CS50x. [Separate browser checks](../e2e/cs50p.spec.ts) cover switching, course-specific searches and histories, recovery after a failed download and a second tab. After a break in one course, Learn offers its overview before resuming a draft. A retired lesson stays in the backup. The link back to learning picks a lesson that can still open. My data operates on the combined book. A restore or clear applies to all courses.

Run `npm run python:check` to compare the fixed cases to an isolated local Python interpreter. The [generator](../scripts/pyLab.py) executes only trusted curriculum code, with a new directory and globals for each case. It checks each recorded prediction against the output of the unmodified program. The step display selects statements, branch decisions and short local values. It omits internal library calls and long values. The [engine tests](../tests/pyLab.test.ts) also compare every option combination and ensure examples start unsolved.

The [workshop checks](../tests/pythonWorkshop.test.ts) use the same WebAssembly module and temporary filesystem as the browser. They execute each accepted choice combination and prediction as a standalone program and as tests, including an example where two cases must have separate global state. Check the boundary error in the starter project and an exit before the first assertion. [Browser tests](../e2e/pythonWorkshop.spec.ts) exercise keyboard runs, two files, backups, interrupted downloads, cancellation, timeouts and a second tab editing during a reset confirmation. Try a long program that prints many lines before an error. Check that the output reveals the exception and that Show line selects the failing statement within the visible part of the editor. No learner submissions run on the developer’s machine during testing.

After a build, run `npm run e2e -- 'cs50p.spec.ts|pyLab.spec.ts|pythonWorkshop.spec.ts'` or use `npm run compatibility` with the same filter. The opening script budget still applies. The workshop fetches the WASM file only after the learner requests execution.

## CS50 SQL and the detective notebook

Run `npm run build`, `npx tsx --test tests/cs50sql.test.ts tests/sqlPractice.test.ts tests/cs50w.test.ts`, `npm run e2e -- cs50sql.spec.ts sqlPractice.spec.ts cs50w.spec.ts` and `npm run journeys -- --grep cs50sql`. Repeat the filter for reflow, accessibility and compatibility. The [SQL checks](../tests/cs50sql.test.ts) use original fixed statements and the locked SQLite package. They compare result rows, alternative queries, invalid constraints, table changes, transaction state, trigger actions, query plans, interpretations and exported files. The [browser checks](../e2e/cs50sql.spec.ts) cover the real worker, interruption and retry, mobile layouts, saved decisions, notes, downloads and the final report.

The [additional checks](../tests/sqlPractice.test.ts) exercise the portable Python client, repeated imports, query plans, rejected writes, prior saves and alternate project schemas. Run [the project flow](../e2e/sqlPractice.spec.ts) with invented data. Test the empty draft, an interrupted schema, a changed prediction, uncompressed ZIP handover and a private backup restore. Neither import may automatically execute SQL. Reflow and accessibility include the project confirmation, each milestone, both reports and CSV preview. Include `sqlPractice` in the compatibility filter and repeat Web Studio journeys after shared SQL changes.

SQLite loads from the static build only when requested. A fresh worker has a 60-second startup timeout and a four-second run limit. The engine sets a 32 MiB SQLite heap limit and a 512-page limit for the main database. Separate caps apply to statements, returned values and output size. No SQLite file persists. Use only synthetic data, including in downloaded backups.

## CS50W and Web Studio

Run `npm run build` before the browser checks. Then run `npx tsx --test tests/cs50w.test.ts tests/webPractice.test.ts tests/transfer.test.ts`, `npm run e2e -- cs50w.spec.ts webPractice.spec.ts` and `npm run journeys -- --grep cs50w`. Use the same grep with reflow, accessibility and compatibility. Run the SQL Detective checks after changing the shared SQLite engine or results table.

- [Expansion checks](../tests/webPractice.test.ts) run the 20 new programs and exercise all decision keys. [Browser checks](../e2e/webPractice.spec.ts) restore the original path and portfolio, inspect both downloads and test the local simulations. Extract the workshop ZIP into an empty directory. Follow its README, run the temporary Git exercise, run Django tests and check migrations with `python manage.py makemigrations --check`.
- The [engine checks](../tests/cs50w.test.ts) run the real CPython, SQLite and QuickJS exercises, check the local models, test saved file limits and see whether an earlier answer solves a client challenge.
- The [browser checks](../e2e/cs50w.spec.ts) inspect actual layout on both devices, test undo, repeated clicks and cancellation, restore portfolio edits and read downloaded ZIP files. The continuous journey builds a ferry app from the learner’s final answers.
- For a manual check, run the activity finder in the portfolio. Try 8 coins, 1 coin and a blank field. Inspect each stage. A valid empty result returns 200, a bad field 400, a missing path 404 and the wrong method 405. A failed request should stop before SQLite.
- To check a trusted export, extract it in a fresh directory and follow its README. Confirm that the front-end playground runs locally. For the independent app and the completed ferry finder, start the included Python server on loopback and repeat the successful and invalid searches. Stop the server after each project.

## Local measurement definitions

The [return rehearsal](../e2e/review.spec.ts) uses visible controls, a fresh guest and a simulated clock. It corrects a rain gauge reading after a worked solution and then solves a new battery problem unaided. The first and last delayed challenges are independent. In the middle window it uses a hint, reloads a partially edited pattern and stops. The month visit restores the downloaded backup after clearing the test profile. The report must show one direct continuation in five endings, no unaided first transfer, recovery on another task and three tried windows with two unaided. The simulation establishes how the record behaves. Only a [voluntary playtest](PLAYTEST.md) can establish how beginners respond.

On this device, first success means the first check on a previously unseen task and version, with no help. Exploration and guidance never count as transfer. A repeat after feedback counts as completion only. The bank offers unseen tasks first, then cycles least recently seen tasks for practice. When exhausted, a replay is labelled and cannot count as fresh recall. Reports count tasks or topics for this browser, never people.

[Follow-up recommendations](../src/progress/book.ts) favour a related unseen problem after the latest unresolved mistake or help on the current final challenge. The [course tests](../tests/reviewChoices.test.ts) compare the default path with both forms of feedback. A saved unfinished review always resumes. In Review, [choosing a specific problem](../e2e/reviewChoices.spec.ts) can start a replay even when there are fresh problems available. Topics with both kinds appear under either filter. Choosing Familiar challenges puts a replay first. Opening the list is local to the page. A voluntary start from an ending is still counted only when a learner takes that route directly.

A [voluntary start](../e2e/continuation.spec.ts) is a direct choice on an ending screen within 30 minutes. A lesson has to open to count. Following an old summary, a cancelled link, a failed or abandoned download, stopping, autoplay and later browsing all leave that count alone. Opening the next lesson deliberately records its starting point with no submission. A browser cannot tell a prompted choice from a spontaneous one.

The [evidence tests](../tests/return.test.ts) distinguish reaching a final challenge, submitting it and solving it independently. For feedback, count topics with an error or hint, topics with a new independent challenge or review attempted after that point, and topics with a first unaided success on such a problem. A correct answer drafted earlier still counts as independent work. Its submission cannot establish learning from later feedback. The first hint time persists even if the learner leaves before submitting. Older backups without that time use the assisted submission or the last change to the open draft. Replaced drafts start with no opening date until that version is used.

Review windows begin 1, 5 and 25 elapsed days after the first completion and close at 4, 11 and 41 days. They target roughly days 1, 7 and 30. Only the first fresh submission started and checked in each window counts. If every current review version had already been started before the window opened, the local report lists the window as unavailable. This is an estimate using the current course. Adding or replacing questions can change that estimate. A missed opportunity, no new questions and an assisted attempt are separate outcomes. None reduces progress. A browser cannot identify different learners sharing it. Validate these questions with consented, observed sessions.

[Review](../src/app/Review.tsx) shows attempts that needed a correction, plus first-try answers that used help. Each earlier decision is paired with its next successful correction for that exact task and version. If a new challenge is also the first recovery, the card describes that success once. The displayed delay is rounded to the nearest day. The evidence windows still use elapsed time. [The browser tests](../e2e/history.spec.ts) check returning to an unchanged draft, finding a topic or a visited task, moving between earlier decisions, comparing corrections and separating fresh work from replays. Filter text stays in memory in the current tab and is cleared on the data page. Searches and comparisons never add attempts. If a draft cannot open, earlier attempts and completions remain visible. A restart uses the first activity. A resume keeps an actual draft. Home, Review, the path and Explore honour a recorded finish during recovery or replay. Older backups without first-attempt markers still show assisted answers.

The local save key is `cslearnhub.guest.v1`. The storage adapter checks input before use, preserves compatible drafts and archives replaced versions in the download. It does not overwrite unreadable data. A warning explains memory-only operation if access or writing fails. Export includes draft values and attempts. Use anonymous data when testing. To see or remove local data, use My data.

## Practice copies

[Open saved work](../src/app/Revisit.tsx) creates a temporary run from a past submission. The link identifies the lesson, activity, task version and try number. It carries no answer text or date. Superseded activities and incompatible responses stay outside the simulation. The current checker runs on the copy. The original feedback remains available for comparison. Leaving, refreshing or switching attempts discards the copy. Its hints, successes and mistakes never enter the guest record.

[Model checks](../tests/revisit.test.ts) open and check a submitted example for every activity. [Browser checks](../e2e/revisit.spec.ts) change a copy of a mistake and an unaided solution, restart, return through browser history, resume an unfinished lesson and clear the saved work from another tab.

## Lights and changes

The [opening lesson](../e2e/lesson.spec.ts) shows the pattern beside the total. Switch feedback checks whether adding or removing lights alone can reach the goal. The [message and picture journey](../e2e/sequence.spec.ts) accepts spaces between decoded letters or groups of printed bits. A letter outside the codebook cannot silently expand into two valid letters.

The [postcard checks](../e2e/lab.spec.ts) compare column alignment, the row total, the corresponding symbol and the five-character code. Repeated identical pictures leave history alone. A changed drawing after Undo starts a new branch. Refreshing keeps the current picture. Replacing or clearing the drawing from a second tab invalidates the earlier edit history.

The [setting comparison](../src/engine/signal.ts) groups all patterns on a board by the number of lit lamps or the number of differences from the start. [Model checks](../tests/signals.test.ts) cover every four-bit pattern in both activities. [Browser checks](../e2e/signals.spec.ts) solve one review, compare other choices with the connection interrupted and confirm the original answer and help record survive a refresh. These experiments use a local copy and make no new attempts.

## Reading a route

The [robot](../src/engine/blocks.ts) can run at most ten blocks and 40 moves on a five-column, four-row board. Repeats are sequential. A repeat inside another is outside this model. An event selects the program without moving the robot. The [author checks](../src/engine/foundationAuthor.ts) verify that an idle example can actually run under its own event.

The [three route reviews](../tests/blocks.test.ts) test all other squares at each move, every early stop and every extra landing. [Browser checks](../e2e/blocks.spec.ts) exercise touch and keyboard input, a partial draft, the first difference, a return to the origin, replay and the recorded correction. The [transfer check](../tests/transfer.test.ts) tries examples from every other activity in each lesson against the challenge and every review. Superseded attempts stay in the backup.

## Inside a letter

The [ferry sign](../src/engine/letters.ts) models an eight-bit C byte and a UTF-8 string with one trailing zero. The editor rejects embedded nulls, incomplete surrogate pairs and control characters. It keeps the original input so the learner can fix it. [Engine tests](../tests/letters.test.ts) compare the bytes with Node’s Buffer encoding and fixed examples, including composed and decomposed accents and a multi-code-point emoji. [Browser checks](../e2e/letters.spec.ts) cover keyboard selection, exact fit, overflow, alternate solutions, no segmentation support, unsaved text and entering from both lesson summaries. Changing the route and returning in a single frame must clear both the name and its undo history. A separate test simulates a cached page returning through the browser’s pageshow event.

## Program simulations

The C workbench accepts one parsed arithmetic or comparison expression in a fixed program. Its whitelist is in [the parser](../src/engine/code/expression.ts). At most 64 tokens, eight active calls and 120 trace frames are allowed. It models signed 32-bit int values, small finite doubles, local scalar copies, loops, conditions, simple helper functions and selected numeric print formats. It reports unsupported syntax or a range violation. It does not implement the C standard, a filesystem or an arbitrary compiler. On the six single-variable branching edits the [range checks](../tests/interval.test.ts) enumerate the complete input interval specified in the question. The workbench shows the selected condition’s evaluation in order. Try zero, four and five guests in Two slices each. The first skips division with a correct guard. The other two distinguish enough slices from too few. Other programs run on the listed cases. A passing example cannot guarantee the program works on other inputs. The helper exercises check argument values. The two-step calculation also checks the second call uses a nested call and receives the first return.

As a separate offline test, [the reference check](../tests/c-reference.test.ts) compiles only the trusted authored templates and worked examples together as C17, comparing every output with its authored expectation. It runs during Node tests and explicitly skips if clang, gcc and cc are unavailable. No guest data can enter the reference program. As with any code change, review changes to trusted source before running tests.

The [dock reader](../src/engine/file.ts) in the Files review accepts a condition of up to 100 characters and 64 tokens. The preview supplies `have` and `need`. It checks the selected download first, then its twin where possible and every valid pair of byte counts for promised lengths one through seven. Only the two selected counts and the expression enter a saved answer. [The C check](../tests/c-reference.test.ts) writes temporary files and compares 35 reads for each of four fixed conditions. It never sees learner text. [The browser check](../e2e/files.spec.ts) changes a length byte while keeping the same four letters, resumes an incomplete expression and inspects the eventual correction.

In [Draw with code](../src/app/Patterns.tsx) at `/#/patterns`, one expression controls 25 independent pixels. Each coordinate is a signed integer from 0 to 4. The [drawing model](../src/engine/code/pattern.ts) accepts up to 100 characters and 64 tokens, with no function calls. A zero result is dark. A stopped pixel has no result, and blocks export. A target accepts any rule giving its 25 values. Traces keep the decimal point of whole-valued doubles and show the branch skipped by logical operators. The C17 comparison includes nine fixed rules evaluated at every coordinate.

Use `npm run e2e -- pattern.spec.ts` after a build. [These cases](../e2e/pattern.spec.ts) include the failed zero column, a guarded expression, the alternative diagonal, restoring an unfinished rule, backup and a postcard replacement. The browser retains the current draft, optional comparison and one kept rule. Undoing an example selection is available until the next manual edit or navigation. The picture download contains just the pixels. Creating or matching a picture grants no independent lesson evidence.

The Python panels use a bounded model of integer ranges, small list slices, dictionary updates and text conversion. Range parameters are limited to −24 through 24. Input trials accept at most 12 printable ASCII characters. Test input stays in the current panel. The learner changes numeric parameters, slice expressions or a choice of operations. These values never enter a language runtime. The [Python reference test](../tests/python-reference.test.ts) uses `python3 -I -S` for trusted course examples and a matrix of slice cases. It reports a skip when Python is missing. The C test includes the original countdown used in translation.

SQL controls describe a small set of queries over local tables. The client only models these operations. The [SQLite reference suite](../tests/sql-reference.test.ts) runs the generated statements and authored inputs against temporary in-memory databases in Node. It compares multisets for ambiguous orders, compares the ordered results for fully specified sorts and covers each setting combination including unlabelled or unmatched records. Node can show an experimental SQLite warning. All statements in this test come from trusted templates and finite test options.

[Typed SELECT](../src/engine/sqlText.ts) accepts a single statement of up to 320 characters for the existing row experiments. It recognises the displayed table, column combinations and integer comparisons, including a comparison with the number first. It converts the statement to the same settings as the menus. An unfinished statement is a valid draft, with no stale result. The input never passes to SQLite. Tests compare trusted fixed examples to SQLite and round-trip each permitted menu combination through the reader. Check an incomplete filter, a wrong boundary, a sorting tie, the route back to the menus and the restored draft in [the browser](../e2e/typedQuery.spec.ts).

The [evidence desk](../src/ui/ReportPanel.tsx) can temporarily set aside records after a successful check. The [source tests](../tests/report.test.ts) try every subset of each fictional record set and both orders for the alternative calculation. Open questions remain open. Complete original citations have priority. A complete alternative replaces a lost source. Without either, the statement leaves the preview. [Keyboard and reload tests](../e2e/report.spec.ts) check the original report stays in the guest record. The temporary omissions never enter the record.

For repairs in the decision lab, every pair of inputs from 0 through 6 is checked. The interactive nearest-neighbour model uses Manhattan distance, an odd number of equal-weight voters, and earlier letters to resolve distance ties. Marked validation examples are excluded from training and cannot overlap training coordinates. Changing the training set while consulting validation cases is a development exercise, not an estimate of accuracy on new cases. The evidence desk checks the learner's chosen citations, short replacements and follow-up sources against bounded, authored alternatives. There is no automatic assessment of free prose.

The page editor accepts a 700-character fragment, 30 allowed elements and six levels of nesting. It requires explicit end tags and no attributes. The preview uses a sandboxed, script-disabled frame with a fixed document and a restrictive content policy. Only validated element names and text nodes are rendered. CSS is reconstructed from bounded selector parts and four named colours. Test keyboard activation and native disclosure, compare the colour model with computed browser styles, and check partial edits and reloads with `npm run e2e -- markup.spec.ts cascade.spec.ts`.

The event lab models button clicks, text field clicks, edits and commits, with up to 12 live test events per try. Live trial text and event logs are discarded. Only the selected wiring or prediction enters the progress record. The [browser comparison](../e2e/listener.spec.ts) runs fixed test programs in a disposable page for every supported listener combination and the authored timelines. No arbitrary or saved learner JavaScript is evaluated in the application or comparison.

## Comparing the Flask lab with a real server framework

The route, visit and template panels are local simulations. Flask runs only during development tests. Install the optional reference fixture once, from the repository root, to exercise all three comparisons.

```sh
python3 -m venv .tmp/flask
.tmp/flask/bin/python -m pip install -r tests/requirements.txt
npx tsx --test tests/flask-reference.test.ts
```

Alternatively set `FLASK_PYTHON` to a Python interpreter with Flask installed. The suite looks there first, then in the local virtual environment and then on the default Python path. Each comparison explicitly reports a skip if Flask is unavailable. The [fixture](../tests/support/flask_reference.py) uses fixed routes, test clients with separate cookies, in-memory SQLite databases and authored HTML templates. It never listens on a port or reads guest data.

The request model covers GET and POST, short literal paths, an integer converter and a single query or form value. The visit model treats a new browser session as starting with no remembered settings. One shared record per field represents information both clients can read. The rendering model handles simple template names and HTML text. It checks the state of storage separately from the value passed to the template. It does not model arbitrary Python, Jinja expressions, network failures or concurrent transactions.

## Synthesis

The systems lab starts each request with four known records, a pair of bits and a quantity from one to four. The test matrix exhausts both directions of change across six fault locations. A diagnosis must explain the earliest observable divergence and what that stage should have returned. The design lab counts one saved number as one slot and each number read or written as one operation. It ignores timing, metadata, concurrency and failure recovery. An argument is checked against the stated limits and measured cost of the alternative, plus a concrete prediction. Optional prose is stored locally and is never graded.

## Pocket studio

A creation has ten numeric states, two input events and two screens. With every rule change the editor explores reachable numbers from the chosen start. A comparison walks the finite set of common states until a sequence changes the number or the screen. This also catches edits to an unused rule that have no observable effect. The studio flags screens that cannot be the result of any nonempty sequence.

The guided build checks for a name and goal, distinct controls and messages, a kept run and observable revision, two passing predictions covering both controls and screens, and a separate reflection. Quality, usefulness and originality are for the maker and their playtester to discuss. An independent completion here only indicates that the submission met the mechanical checks without built-in help on its first attempt. It cannot certify the project's quality.

The [Python comparison](../tests/python-reference.test.ts) runs the displayed code for 160 fixed machines in an isolated interpreter. It checks all ten numbers, both inputs and both ways of handling limits. No project data from a learner enters the interpreter. [Browser tests](../e2e/maker.spec.ts) check undo, keyboard drawing, reload across a failed test, a different successful solution, an offline export with every transition, and exclusion of private notes. A playable download is plain HTML and CSS with fragment links. It contains no script or remote assets.

The optional [workshop](../src/app/Workshop.tsx) at `/#/studio` keeps its editable projects separate from the lesson log. A finished lesson project is a read-only view of its recorded answer. A copy keeps the design, goal and proposed tests and starts a new history. An editable download preserves the entire project, including notes. Import creates a fresh entry. Full backups include both lesson and editable work. Empty predictions are allowed in a draft but not in a kept run. Test export, import, removal, backup and remix with `npm run e2e -- workshop.spec.ts` after a build.

In the flag review, [row checks](../tests/row.test.ts) compare every valid starting index and positive stride that visits at least two of up to six elements. Try a repeated index, omit the last read, or add the dashed boundary. Once correct, change the starting position. Compare the visited indices and their values. The recorded route stays put.

The studio’s [additional prediction](../src/ui/studio/ExtraPress.tsx) uses pairs of a reachable number and a button, removing those already used in the two test sequences. Try a press that wraps past zero. Check whether the old and new designs finish on different screens for exactly the same input. The [device checks](../tests/project.test.ts) compare the available pairs with an independent enumeration. The [browser checks](../e2e/workshop.spec.ts) verify that trying the prediction leaves the saved project intact.

## Accessibility and continuity

After a production build, run `npm run accessibility`. [The scan](../journeys/accessibility.audit.ts) checks every activity in the disposable preview and every solved independent challenge, then the main guest routes, feedback and studio tabs. It uses axe's WCAG 2.0/2.1 A and AA, 2.2 AA and best-practice tags. A clean run covers those automated checks only. Check contrast over gradients, meaning without colour, live feedback, magnification, the reading order and a screen reader separately. Never infer conformance or usability from an automated scan.

[Keyboard checks](../e2e/keyboard.spec.ts) start with Skip, exercise a mistake, feedback, retry and voluntary stop, and check arrow navigation in grids. On a Mac, the WebKit test uses Option-Tab for links and buttons. See [Apple's keyboard navigation guide](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac). Chrome also checks a forced-colour palette. The desktop keyboard, touch and reduced-motion checks run in `npm run check`. A real phone and a person using assistive technology are still important.

[The connected pass](../journeys/continuity.spec.ts) in `npm run journeys` runs one test guest through the complete suggested path with reloads, a worked example, a fresh challenge, pauses between groups and a visit to the saved project. It checks that every completion, attempt and stopping choice is consistent, the network stays local and the review page fits. Its scripted clicks are never learning evidence.

For additional browser engines install the matching Playwright builds with `npx playwright install webkit firefox` and run `npm run compatibility` after a production build. The suite exercises the browser and journey tests on wide and narrow WebKit and Firefox. Firefox's narrow viewport uses touch and reduced motion without mobile emulation. The Firefox test process connects directly to localhost and 127.0.0.1 so inherited proxy settings do not send the preview elsewhere. This only applies to temporary test profiles. The tests emulate devices using browser engines in temporary contexts.

On the development Mac, Firefox needed a separate writable home for the test process. Reproduce this setup without changing a browser profile or a system preference.

```sh
mkdir -p .tmp/testhome
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tmp/browsers" npx playwright install webkit firefox
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tmp/browsers" CFFIXED_USER_HOME="$PWD/.tmp/testhome" npm run compatibility
```

Run production suites one at a time. Stop `npm run playtest` with Control-C before running suites from that same checkout. Vite detects another preview even on a different port. Each suite launches its own loopback preview and shuts it down automatically. The tests never need to touch an existing guest profile. The [facilitator rehearsal](../e2e/data.spec.ts) uses two independent profiles. It checks the opening switches, refresh, Explore, return, and clearing one profile while preserving the other.

### Testing a complete browser restart

Use one new, disposable profile on the `npm run playtest` address. Close the browser completely between each visit. For an automated rehearsal, use `chromium.launchPersistentContext` with a unique temporary directory and `page.clock.setFixedTime` before visiting. Keep the same directory and origin through all four launches. Never use an existing Chrome profile for this check.

1. On day zero send 12 with 8 and 4, then ask for a hint.
2. On day seven, resume the lesson. Both the hint and the missing amount should be visible. Add 1, change seven to eight, read the gauge as 22 and stop.
3. On day eight open the suggested review, solve it with 8 and 1, and check that Review shows recall after about one day. The clock starts at the lesson finish. Clear only the disposable record using My data.
4. On day nine reopen Learn. All four switches should be off. Close and discard the disposable profile.

To check CS50x and CS50P across browser restarts, repeat the setup with another disposable profile.

1. On day zero turn on 8, ask for a hint and switch to CS50P. Solve the ferry question, continue, enter `8 11` in the next activity and leave it unchecked. Edit both final-project files, input and notes with invented data.
2. On day one open the root link. Check the next arrivals draft and **Resume project**. The workshop should restore all four fields without running anything. Switch to CS50x, resume the lighthouse with its hint and turn on 4.
3. On day eight verify that both switches are still on. Download a backup in My data, then clear only the disposable record.
4. On day nine check for an empty lighthouse. Restore the file from CS50P’s My data. **Open restored work** should return to the lighthouse, and CS50P should retain the arrivals draft and the complete project. Close and discard the profile.

For SQL Detective, finish the first library lesson, start the next case and make an unsubmitted edit. Add an invented note and script to the notebook. Save a backup and restart. Confirm that the draft and the first clue return, no query runs automatically, and the notes field is separate from a downloaded SQL script. Try clearing and restoring the same backup in the disposable profile.

## Saving, reconnecting and recovering

The scripts requested on the opening page must total less than 340,000 decoded bytes. The [course directory build](../scripts/courseDirectory.ts) embeds the first lesson as static JSON for offline use. The [loading check](../e2e/loading.spec.ts) compares it with the authored lesson. [Opening icons](../scripts/glyphs.ts) are rendered at build time into the page. The [interrupted navigation check](../e2e/about.spec.ts) verifies that visible marks still have a shape after later script downloads are blocked. With the full path slow or unavailable, try resuming an available local draft, browsing the six foundations and backing up unsaved work. A separate [failed author preview](../e2e/author.spec.ts) must offer a way back without refreshing the tab.

Run `npm run e2e -- loading.spec.ts resilience.spec.ts data.spec.ts` after a build. A held request simulates an interrupted first visit. The opening page offers a retry when the first script fails. Once the six foundation lessons have loaded, interrupt or delay the next download. A guest can change a switch, download a backup, cancel clearing or confirm it. A late response must leave cleared work empty and other browser data untouched. The tests also restore the backup after reconnecting, check the temporary tab warning and follow keyboard focus through both confirmations. Restoring a backup and counting evidence require the remaining activities.

A local copy includes the last raw save used for comparison. When writing would replace a changed or cleared copy, the learner can download each available version and choose one on reload. This check reduces accidental overwrites. Browser storage does not provide atomic transactions. Automatic merging and recovery from simultaneous writes are outside this model. Space failures keep current work in memory for export or retry. With storage unavailable, a temporary backup can be opened or cleared for this tab.

Malformed imports never replace an existing save. For a damaged local record in a recognised format, [recovery](../src/progress/storage.ts) checks each item separately. Usable lessons, attempts and projects can still open. Conflicting project IDs are excluded from the recovered shelf. Automatic writes stop and the untouched original is available separately from a backup of current work. Data from an unrecognised format may require manual recovery. Backups are plain JSON and can contain text and notes. Only use invented, non-personal test data.

When offline, later drafts and projects may be unchecked. Keep the original. After reconnecting, a [recovery download](../e2e/backupRecovery.spec.ts) can preserve the readable part of a rejected backup. A separate copy is available only if work remains and the resulting file passes the ordinary checks. The learner must choose that file and confirm before it can replace anything. A change in another tab invalidates the offer.

The restore confirmation identifies the selected file and summarises the work it contains. An empty backup gets an explicit warning. [File selection tests](../e2e/data.spec.ts) exercise long names, switching files, focus, cancellation and clearing the picker once a decision is made. The filename is displayed in the tab and stays out of the guest record.

If a draft proves a submission happened but its record is gone, the [storage checks](../tests/storage.test.ts) retain just its topic, task, version and start time as prior use. Repeating it cannot count as fresh. A surviving correction cannot establish the first result. Such a challenge counts as reached, with its outcome marked unknown and excluded from first-attempt totals. A new task or version is still eligible.

## Text size and reflow

Run `npm run build && npm run reflow`. The first task in each lesson opens in the learner view and the remaining steps and reviews open in the author preview. The checks wait for the requested heading on twelve guest routes. They include a long unfinished drawing, postcard values, a populated review, a correction, an empty search and separate interrupted downloads. For each view the checks resize around breakpoints at 521, 801, 940 and 1041 CSS pixels. They also enlarge the root font to 125% at 320, 375 and 386 pixels and 200% at 1280. The root font inherits the browser default. Look for off-screen content, overflowing controls and overlapping groups. This is a text-resize stress test. It cannot identify every clipped label inside a native widget or replace human zoom and assistive technology testing.
