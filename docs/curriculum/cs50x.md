# CS50x 2026 · From tracing to making

[Expansion overview](README.md) · [Current coverage](../../COVERAGE.md#cs50x-2026) · [Audit baseline](lessons.csv)

**Local implementation, 30 December 2026.** [All 67 additions](cs50x-implementation.md) are in the shared path. The audit below records the starting point and the planned learning outcomes. Independent builds are optional. Learner observation remains open.

**Keep 43 lessons. Add 67. Plan for 110 across 13 sections.** The largest gap is between explaining a supplied program and making a program that survives an unexpected input. Preserve the working visual models. Give learners a chance to predict, change, test and then author something independently.

## What the comparison establishes

Harvard's [2026 syllabus](https://cs50.harvard.edu/x/2026/syllabus/) combines ten problem sets and a final project. Its [AI lecture](https://cs50.harvard.edu/x/2026/weeks/ai/) is part of CS50x. It remains distinct from a future CS50 AI course. The closing week is a recap with a project handoff. The first ten weekly sections below link to both the official topic and its assignment index. Alternative assignments illustrate different demands. Each choice counts once.

The [Hub sequence](../../src/courses/cs50x/content.ts), [test record](../../src/courses/cs50x/evidence.ts) and [scope review](../REVIEW.md#what-the-learner-has-to-figure-out) show 43 experiments, 79 guided steps, 43 closing challenges and 182 reviews. The [six opening lessons](../../src/curriculum/foundations.ts) are deliberately available before the second download. Keep those lessons in order. Preserve every ID listed below, including unprefixed legacy IDs.

**How to use this plan.** Each numbered addition is one new learning objective with a short session. A section's independent task is the final check on the last addition, or an application in an existing tool. It does not add another lesson. Prerequisites describe recommended knowledge. Allow direct entry. Official materials are references, leaving graded exercises and submissions on Harvard's site. All proposed tasks are original Hub designs.

## Delivery order

| Wave | Sections | Add | First proof before scaling |
| --- | --- | ---: | --- |
| A · Starting a program | 0, 1, 2 | 16 | Keep the first six working on a slow connection. From a new prompt, a learner can design a short routine and distinguish a build error from a wrong result. |
| B · Reasoning about cost and memory | 3, 4, 5 | 18 | A learner can predict what changes, reproduce a failure, then justify a repair on a different input. |
| C · Working with data | 6, 7, AI | 15 | Run authored Python and SQL against fresh records. Require an evidence check before accepting a generated claim. |
| D · Building for others | 8, 9, 10, project | 18 | Another person can operate a saved creation from its instructions. The maker can explain a revision and show its effect. |

**Pilot first.** Take the new aliasing and copy exercise from week 4 through authoring and a beginner observation with learners who can already trace a pointer. Show two names for one buffer, ask what an edit changes, then let the learner make an independent copy. Later use a new two-label case with different capacities. Record whether they predict which edit will leak across labels, preserve the terminator and explain the result unaided. Use the result to refine the visual language before producing the rest of wave B. No prerequisite gate is needed.

## Section budgets and official sources

| Section | Keep | Add | Proposed | Harvard reference |
| --- | ---: | ---: | ---: | --- |
| Foundations and Scratch | 6 | 5 | 11 | [Week 0](https://cs50.harvard.edu/x/2026/weeks/0/) · [Set 0](https://cs50.harvard.edu/x/2026/psets/0/) |
| C and the build cycle | 5 | 6 | 11 | [Week 1](https://cs50.harvard.edu/x/2026/weeks/1/) · [Set 1](https://cs50.harvard.edu/x/2026/psets/1/) |
| Arrays, text and debugging | 3 | 5 | 8 | [Week 2](https://cs50.harvard.edu/x/2026/weeks/2/) · [Set 2](https://cs50.harvard.edu/x/2026/psets/2/) |
| Algorithms and evidence | 4 | 6 | 10 | [Week 3](https://cs50.harvard.edu/x/2026/weeks/3/) · [Set 3](https://cs50.harvard.edu/x/2026/psets/3/) |
| Memory, lifetime and files | 3 | 7 | 10 | [Week 4](https://cs50.harvard.edu/x/2026/weeks/4/) · [Set 4](https://cs50.harvard.edu/x/2026/psets/4/) |
| Data structures | 4 | 5 | 9 | [Week 5](https://cs50.harvard.edu/x/2026/weeks/5/) · [Set 5](https://cs50.harvard.edu/x/2026/psets/5/) |
| Python as a second language | 3 | 5 | 8 | [Week 6](https://cs50.harvard.edu/x/2026/weeks/6/) · [Set 6](https://cs50.harvard.edu/x/2026/psets/6/) |
| SQL and evidence | 3 | 6 | 9 | [Week 7](https://cs50.harvard.edu/x/2026/weeks/7/) · [Set 7](https://cs50.harvard.edu/x/2026/psets/7/) |
| The CS50x AI unit | 3 | 4 | 7 | [AI unit](https://cs50.harvard.edu/x/2026/weeks/ai/) |
| Web pages and the network | 3 | 6 | 9 | [Week 8](https://cs50.harvard.edu/x/2026/weeks/8/) · [Set 8](https://cs50.harvard.edu/x/2026/psets/8/) |
| Flask and persistent state | 3 | 6 | 9 | [Week 9](https://cs50.harvard.edu/x/2026/weeks/9/) · [Set 9](https://cs50.harvard.edu/x/2026/psets/9/) |
| Recap and project choice | 2 | 1 | 3 | [Week 10](https://cs50.harvard.edu/x/2026/weeks/10/) |
| Independent software project | 1 | 5 | 6 | [Project](https://cs50.harvard.edu/x/2026/project/) |
| **Total** | **43** | **67** | **110** | |

## Weekly audit and proposed lessons

### Week 0 · Foundations and Scratch

**Official scope.** Inputs and outputs, representations, abstraction, pseudocode and interacting event scripts. The [Scratch brief](https://cs50.harvard.edu/x/psets/0/scratch/) combines multiple sprites, control flow, state and a custom block that takes an input.

**Keep** `bits`, `codes`, `pixels`, `events`, `loops`, `conditions`. The lighthouse, local codebook, picture grid and courier already cover representation and single-script control. A learner can still finish without coordinating scripts or designing a reusable action.

**No programming experience required.** Keep the six opening lessons together. **Add 5** for 11 lessons in this section.

1. Encode one sign twice. Compare a local codebook, an ASCII character and a Unicode character that needs several UTF-8 bytes.
2. Mix three light channels. Distinguish a colour value from the location of a pixel.
3. Write directions that a literal partner can follow. Compare two plans by counting actions.
4. Package a repeated movement into a named block with a distance input. Reuse it with two values.
5. Coordinate two actors with a message. Trace how an event can arrive before a second script is ready.

**Beacon relay.** One actor raises an alert and another acknowledges it. Vary the delay and trigger twice. The relay must not duplicate a delivery or drop the second signal. Explain which state belongs to which actor.

### Week 1 · C and the build cycle

**Official scope.** Source, compilation, terminal tools, types, functions, numerical limits and design. Set 1 asks for short C programs involving input, repeated output and numerical reasoning with a choice of difficulty.

**Keep** `c-values`, `c-math`, `c-branch`, `c-loop`, `functions`. Assignments, arithmetic, branches, loops and functions are traceable. [Draw with code](../../src/courses/cs50x/course.json) offers more practice. The bounded model and [trusted C reference tests](../../tests/c-reference.test.ts) do not give the learner a full C toolchain.

**Build on** conditions and repeat blocks. Introduce the build cycle before the first function-writing task. **Add 6** for 11 lessons in this section.

1. Put source, build, executable and output in order. Choose the correct file to run after an edit.
2. Use a short library reference to match a declaration, format and argument. Predict escaped output.
3. Diagnose the first useful compiler message. Separate a build failure from a program that runs incorrectly.
4. Validate input with a repeated prompt. Show why zero, a negative value and a missing reply take different paths.
5. Estimate a safe range before computing. Explore finite precision and the limits of a chosen integer type without predicting undefined behaviour.
6. Turn a repeated calculation into a function with a clear name, constant and testable return value.

**Harbour packing slip.** Write a small routine for reporting full crates and leftovers. Test an empty delivery, an exact multiple and a partial crate. Explain why the chosen types and loop stop are appropriate.

### Week 2 · Arrays, text and debugging

**Official scope.** Build stages, debugging, arrays, strings, command-line arguments and introductory cryptography. Set 2 combines character processing, text measurement and a choice of text transformation tasks.

**Keep** `arrays`, `strings`, `array-calls`. Learners already reason about bounds, terminators and a caller’s shared storage. They get little opportunity to locate a bad intermediate value, process a command line or design a text scan.

**Build on** functions, branching and index boundaries. **Add 5** for 8 lessons in this section.

1. Follow preprocessing, compilation, assembly and linking. Match a missing symbol to the stage that could report it.
2. Step to the first incorrect index. Record the value expected there before changing the program.
3. Accumulate counts by character category. Decide how spaces and punctuation should be treated.
4. Validate the argument count and a mode name before using them. Show an informative usage message.
5. Distinguish an encoding convention from a confidentiality goal. Explain what a public character table can and cannot establish.

**Dock sign inspector.** Design a text checker with a selectable mode. Handle missing options, empty labels, mixed case and a full buffer. Preserve unrelated bytes. Point to the first failing position in a broken version.

### Week 3 · Algorithms and evidence

**Official scope.** Linear and binary search, three sorts, growth bounds and recursion. Set 3 moves from identifying a sort using evidence to implementing decisions over records and handling different election rules.

**Keep** `search`, `sorting`, `recursion`, `growth`. The current path includes a strong search visualisation, individual sort operations, recursive traces and preparation costs. Whole-algorithm invariants, bounds and aggregating records under ties deserve their own checks.

**Build on** indexed data, function calls and comparisons. **Add 6** for 10 lessons in this section.

1. State the remaining search interval after each probe. Prove that the chosen update shrinks it even for two items.
2. Run a complete in-place sort and mark which section is known to be final after each pass.
3. Split, sort and recombine a collection with equal keys. Track order and temporary storage.
4. Match an upper bound, lower bound and tight bound to a stated cost and input family. Separate the bound from the measured sample.
5. Design experiments that distinguish two candidate strategies on sorted, reversed and repeated inputs.
6. Represent named records and update totals across rounds. Choose and justify a tie rule.

**Dispatch queue.** Order repair jobs while preserving arrival order within equal priorities. Use an unseen list with repeated keys and one already sorted list. Verify that no item disappears. Justify the choice with a comparison count and a space trade-off.

### Week 4 · Memory, lifetime and files

**Official scope.** Pointer operations, allocation, stack and heap, invalid accesses, binary files and images. [Lecture notes](https://cs50.harvard.edu/x/2026/notes/4/) include diagnostic tools. Set 4 requires transformations on file contents and reconstructing outputs from data.

**Keep** `addresses`, `lifetime`, `files`. Symbolic controls distinguish pointer assignment from a write, buffers can be copied or shared, and a header exercise exposes short reads. The [heap model](../../src/engine/heap.ts) assumes successful allocation. There is little independent work on cleanup paths or processing an entire file.

**Build on** string storage and recursion. Trace a single call before nesting frames. **Add 7** for 10 lessons in this section.

1. Read a hexadecimal offset on a byte strip. Relate a typed index to element size and valid bounds.
2. Trace two function frames and a shared allocation. Identify which values are still alive on return.
3. Contrast aliasing and independent copies. Reserve space for a string terminator and test a mutation.
4. Handle a failed allocation and a later error. Mark who is responsible for each successful allocation.
5. Interpret a short diagnostic report and find the first invalid access or unfreed block.
6. Read a sequence of fixed-width samples until the actual end. Handle a partial final record explicitly.
7. Transform a two-dimensional image from an unchanged source. Test corners, row order and the smallest image.

**Buoy recorder.** Read a fictional header and a sequence of samples, transform the complete records and report truncation. Replay with one byte missing and with simulated allocation failure. Verify the header survives and every acquired buffer is released once.

### Week 5 · Data structures

**Official scope.** Abstract data types, lists, queues, stacks, search trees, hash tables and tries. Set 5 combines a recursively allocated structure with a [dictionary implementation](https://cs50.harvard.edu/x/psets/5/speller/) where correctness, time and cleanup matter.

**Keep** `lists`, `queues`, `trees`, `hash`. Good manipulation exercises already preserve list reachability, ordering bounds and collision chains. A learner still needs to choose an interface, implement operations over time and clean up nested allocations. Prefix trees are missing from the current path.

**Build on** addresses, ownership and growth comparisons. **Add 5** for 9 lessons in this section.

1. Specify an interface before choosing a representation. Give the same empty and full cases to two containers.
2. Grow a collection safely. Compare copying a contiguous array with adding a linked node.
3. Implement deletion at the head, middle and tail. Trace reachability and ownership separately.
4. Traverse a branching structure and release children before their parent. Handle a missing branch.
5. Build a prefix tree with an explicit word-ending marker. Compare shared prefixes with a hash lookup.

**Harbour callsign index.** Support insertion, lookup and removal. Include a word that is also a prefix, a collision and a missing key. Explain the workload that favours the chosen representation and trace teardown of the final structure.

### Week 6 · Python as a second language

**Official scope.** Functions, control flow, modules and packages. Set 6 asks students to revisit earlier programs in Python and then apply file and sequence processing to a fresh data task.

**Keep** `py-loop`, `py-data`, `py-input`. Range translation, dictionary totals, text conversion and invalid inputs are already modelled. Reading a trace leaves open whether the learner can compose and run a complete program. [Python Workshop](../../src/courses/cs50p/course.json) provides a possible execution surface.

**Build on** loops, strings and functions. Offer a short refresher for direct entry. **Add 5** for 8 lessons in this section.

1. Translate a small routine and test whether the C and Python results agree at a division boundary.
2. Choose between returning a value and printing it. Test the function from a caller.
3. Import a standard module and distinguish its public names from local variables and third-party dependencies.
4. Read a short CSV from a supplied file and convert typed fields. Handle a blank field separately from zero.
5. Scan a stream while keeping current and best runs separate. Use a helper, a main entry point and a small test.

**Pier weather summary.** From a blank function, find the longest uninterrupted stretch of usable readings per station in a small file. Test an empty file, a tie and a streak that reaches the last row. Explain one way the data representation changed from C.

### Week 7 · SQL and evidence

**Official scope.** Tables, constraints, queries, indexes, concurrent updates and parameter binding. Set 7 builds from single-table questions through relationships to a [multi-step investigation](https://cs50.harvard.edu/x/psets/7/fiftyville/).

**Keep** `sql-filter`, `sql-join`, `sql-group`. The Hub already handles ordering, outer joins, grouping and absent data in constrained query models. The path needs more opportunities to author queries against an unfamiliar schema, write data and defend conclusions. Reuse the [SQLite worker](../../src/engine/sql/runtime.ts).

**Build on** dictionaries, tabular data and checking an explanation against examples. **Add 6** for 9 lessons in this section.

1. Convert a flat log into two tables. Pick keys and enforce a relationship.
2. Write a complete read query. Show how missing values and ties change a conclusion.
3. Compare a subquery with a join. Use an extra matching row to catch accidental double counting.
4. Modify a row using a bound value. Verify the intended record changed and unrelated records survived.
5. Compare plans before and after indexing. Explain the added cost for a write.
6. Interleave two attempts to reserve the last seat. Group the checks and changes so an interrupted operation can roll back.

**Equipment register.** Reconcile returns against rentals and supply a short query log for a disputed charge. A second database adds a duplicate name and an unreturned item. Accept different query shapes that distinguish the people and support the conclusion.

### AI unit · The CS50x AI unit

**Official scope.** The [AI lecture](https://cs50.harvard.edu/x/2026/weeks/ai/) ranges from symbolic choices to reinforcement, neural systems, prompt roles and unreliable generated output. It has no separate numbered problem set.

**Keep** `decisions`, `examples`, `claims`. The decision-tree repair, nearest-neighbour test and evidence audit provide three distinct starting points. They leave an unexplained jump from labelled examples to decisions against an opponent or generated text.

**Build on** conditions, elementary scores and the habit of checking a report against its records. **Add 4** for 7 lessons in this section.

1. Trace a two-turn choice where another player responds. Contrast the most attractive immediate move with a guaranteed result.
2. Choose whether to try a new option or reuse a familiar one. Compare outcomes across several fixed reward sequences.
3. Pass a few values through weighted units. Show why changing a weight changes the result for some inputs more than others.
4. Separate instructions from supplied text. Use a tiny attention diagram to explore context, then verify a plausible continuation against evidence.

**Tour desk adviser.** Given fixed recommendations and a small timetable, distinguish a prediction from a fact. Change one condition, predict which decision changes and explain why one claim remains unsupported. No account or external model is needed.

### Week 8 · Web pages and the network

**Official scope.** Networks, HTTP, markup, styling and JavaScript. Set 8 includes interactive questions and a [linked website](https://cs50.harvard.edu/x/psets/8/homepage/) with responsive layout and behaviour.

**Keep** `html`, `css`, `javascript`. The accessibility task, cascade exercise and native event comparisons are good anchors. Learners also need to connect a URL to a response, compose a whole page and handle state after several interactions.

**Build on** events and conditions. Use the first browser task as a self-contained on-ramp. **Add 6** for 9 lessons in this section.

1. Trace a host name through lookup, routing, transport and a response. Identify where a simulated failed lookup stops.
2. Read a URL and compare a GET request with a submitted form. Separate headers, body and status.
3. Compose two linked pages using meaningful regions, relative paths and labelled controls.
4. Write a simple input rule. Show the limits of a browser check using boundary inputs.
5. Compare a flexible layout with a fixed one. Inspect the effects of a supplied framework class and a custom override.
6. Keep a list of selections in JavaScript. Render it on change and handle removing the final item.

**Harbour guide.** Build linked stop and timetable views with a working filter. Check every link, empty results, keyboard operation and reflow at 320 pixels. Explain what the address bar sends and which state exists only in the page.

### Week 9 · Flask and persistent state

**Official scope.** Routes, decorators, requests, responses, cookies and sessions. Set 9 progresses from a database-backed form to a [larger application](https://cs50.harvard.edu/x/psets/9/finance/) with identity and recorded changes.

**Keep** `routes`, `state`, `templates`. Dispatch, state lifetimes and rendering are traceable. [Flask reference runs](../../tests/support/flask_reference.py) check selected behaviours offline. Learners do not currently own the route, state, data update and tests together.

**Build on** HTML forms, Python functions, SQL constraints and a request trace. **Add 6** for 9 lessons in this section.

1. Connect a decorator to a handler and distinguish a missing path from a disallowed method.
2. Read submitted values and validate them on the server. Re-render useful errors without losing valid fields.
3. Write a small template with an empty state and escaped user text. Compare the source with the visible result.
4. Trace two visitors across independent sessions and a sign-out. Explain what belongs in a shared table.
5. Combine an authorised write with a redirect. Keep a refresh from repeating a successful change.
6. Replace an external data source with a local fixture. Test an unavailable service and a partial response.

**Workshop reservations.** Add a reservation and cancellation path to an existing calendar. Show that an invalid form writes nothing, a refresh preserves one booking, and a second visitor cannot cancel the first visitor’s booking. Check final rows as well as messages.

### Week 10 · Recap and project choice

**Official scope.** The [closing notes](https://cs50.harvard.edu/x/2026/notes/10/) revisit the course and point toward a final project. There is no additional numbered assignment.

**Keep** `systems`, `design`. The Hub already links data flow to an error and asks for a design trade-off. A brief handoff would connect those skills to selecting a feasible project.

**Build on** one previous design or repaired program, including a learner’s own choice of topic. **Add 1** for 3 lessons in this section.

1. Choose one earlier artefact and draw the path from input to visible outcome. Turn the least certain assumption into a proposed test.

**Project pitch.** Explain who would benefit, what one action should accomplish and what would count as a failure. Cut a feature without losing the core purpose. A short written or spoken walkthrough is sufficient.

### Independent project · Independent software project

**Official scope.** Harvard’s [project brief](https://cs50.harvard.edu/x/2026/project/) expects a substantial self-directed software project, a demonstration of at most three minutes and documentation explaining the work. Official submission stays with Harvard.

**Keep** `studio`. Pocket studio already supports a goal, tests, revision, explanation and a playable download. Its [maker checks](../../src/engine/maker.ts) establish properties of a two-button machine. They cannot establish that the learner can design and implement an original, larger program.

**Build on** a goal and a testable assumption. Keep `studio` as the compact first project. Offer a second path into a longer build. **Add 5** for 6 lessons in this section.

1. Define a user, a constraint, two testable behaviours and one explicit non-goal.
2. Choose a medium, sketch the state and identify a reusable function or component. Start from an empty project.
3. Build the smallest complete interaction and save a runnable checkpoint.
4. Find an edge case, reproduce a failure, revise and demonstrate that a previously working case still passes.
5. Package a runnable artefact, instructions, design rationale and a short walkthrough. Explain the limits of the evidence.

**Open build.** Hand a saved project to a second person. They should be able to start it and complete the core task from the instructions. Ask for an unplanned input and a justified design change. Keep the walkthrough private. A reviewer evaluates usefulness and explanation separately from automated tests.

## What implementation needs

- **Opening and navigation.** The lightweight [opening](../../src/curriculum/opening.ts) includes the next title and the [fallback catalogue](../../src/curriculum/foundations.ts) points from `conditions` to `c-values`. Update both destinations when week 0 grows. Rehearse a blocked second download, followed by reconnection. Preserve access to the original six and an existing C draft. Use per-ID lookups for [lesson tools](../../src/courses/cs50x/course.json).
- **C and visual models.** Extend the trace, byte-strip and heap models for controlled experiments. Display the supported subset. Check author-written examples against the existing [C reference suite](../../tests/c-reference.test.ts). A transcript simulator can teach diagnosis. A separate local compiler exercise with sample inputs and a reviewer rubric can show whether the learner can build a C program independently. Keep compilation of learner text outside the Hub server.
- **Other languages.** Share the local Python and SQLite runners with [CS50P](cs50p.md) and [SQL Detective](cs50sql.md) behind optional downloads. Use original small fixtures. Keep progress and drafts scoped to the originating course. Use [Web Studio](cs50w.md) preview capabilities for browser exercises and explicitly distinguish modelled Flask requests from an independently run application. Native reference runs on trusted fixtures do not establish that a learner's own app works.
- **Assessment.** For each new outcome identify a likely misconception, an example that exposes it, an unfamiliar case and at least four different reviews. Cover alternative solutions, failure recovery, keyboard and touch access, reload during a task and a return from an old backup. Add fresh evidence to the [course record](../../src/courses/cs50x/evidence.ts) only after the checks pass.
- **Course exit.** Save the compact machine and the larger project separately. Preserve existing completion history and show additional work as available. Collect no public video, account details or real personal data. Allow a local demonstration or a private walkthrough. Keep automated verification, peer review and observed learner transfer separate.
