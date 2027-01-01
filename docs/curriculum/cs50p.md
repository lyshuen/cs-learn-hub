# CS50P · From tracing Python to writing it

[Expansion overview](README.md) · [Coverage](../../COVERAGE.md#cs50p) · [Current course](https://cslearnhub.vercel.app/#/cs50p) · [Python workshop](https://cslearnhub.vercel.app/#/cs50p/workshop)

**Implementation update, 30 December 2026.** The [lesson map](cs50p-implementation.md) connects every planned addition to the local 80-lesson course. The analysis below preserves the original audit baseline.

**Recommendation.** Keep the 21 existing lessons. Add 59 for a proposed total of **80**, including ten weekly builds and a six-lesson project sequence. Start with loops. A learner should be able to choose a loop, write it from an empty editor, test an unexpected input and explain why it stops.

## What the audit found

The [Hub course](../../src/courses/cs50p/content.ts) follows all ten teaching weeks and the project. Counting [the Python catalogue](../../src/curriculum/cs50p/index.ts) gives 85 lesson steps and 84 reviews. Of these 169 activities, 103 offer choices to fill code slots, 56 ask learners to predict output and ten use specialised loop, collection or input activities. These counts include reviews. **Every one of the 21 closing challenges supplies a program with two or three slots.** A successful challenge shows that the learner can complete that program. Independent authorship is a separate question.

The [lesson engine](../../src/engine/pyLab.ts) checks those choices against recorded cases. The [workshop](../../src/app/PythonWorkshop.tsx) already supports editable copies of solved Python lab activities, a blank program and an independent project. A learner can finish the suggested lessons without writing a whole function in the workshop. That is the most important gap to close. We have [technical evidence](../../src/courses/cs50p/evidence.ts) and [no recorded beginner observations](../PLAYTEST.md#evidence-to-date).

The comparison uses Harvard’s [syllabus](https://cs50.harvard.edu/python/syllabus/), [course sequence](https://cs50.harvard.edu/python/), linked lectures and [nine problem sets](https://cs50.harvard.edu/python/psets/). The set indexes list 41 assigned problems across weeks 0–8. Week 9 leads into the project. The weekly pages settle ordering where the syllabus outline differs. The official links below describe the scope of each week. All builds, test cases, lesson counts and priorities below are original Hub proposals. Leave graded material, submission and feedback with Harvard under its [academic honesty policy](https://cs50.harvard.edu/python/honesty/).

## Proposed sequence

| Area | Keep | Add | Total | First independent outcome |
| --- | ---: | ---: | ---: | --- |
| 0 · Functions and variables | 2 | 6 | 8 | Write and call a reusable formatter |
| 1 · Conditionals | 2 | 4 | 6 | Reconcile overlapping rules |
| 2 · Loops | 2 | 8 | 10 | Aggregate unfamiliar records |
| 3 · Exceptions | 2 | 4 | 6 | Recover while keeping valid work |
| 4 · Libraries | 2 | 6 | 8 | Separate data retrieval from calculation |
| 5 · Unit tests | 2 | 5 | 7 | Expose faults with original tests |
| 6 · File I/O | 2 | 5 | 7 | Transform a file without losing data |
| 7 · Regular expressions | 2 | 4 | 6 | Validate and extract with different rules |
| 8 · Object-oriented programming | 2 | 6 | 8 | Maintain a constraint through every update |
| 9 · Et Cetera | 2 | 6 | 8 | Explain and test a refactor |
| Project | 1 | 5 | 6 | Deliver and revise an original tool |
| **Total** | **21** | **59** | **80** | |

Each numbered item below is **one new 5–10 minute lesson**, including each build. The linked Hub units stay in the path. Insert new lessons around them as indicated. A build’s core is a small independent task with optional longer work in the workshop. Each new lesson needs an experiment, guided practice, a fresh challenge and four distinct reviews under the [authoring guide](../AUTHORING.md). Use the reviews for a boundary case, a different representation, a broken program and a new context. Do not count extra workshop time or external exercises as lessons.

## 0 · Functions and variables

[Lecture](https://cs50.harvard.edu/python/notes/0/) · [Set 0](https://cs50.harvard.edu/python/psets/0/) · [Hub units](../../src/curriculum/cs50p/basics/functions.ts)

Harvard starts with editing and running programs, text transformations, arithmetic and functions. `p-variables` already distinguishes names from values and converts text. `p-functions` traces scope, arguments and returned values. The gap is going from a specified input and output to a program with a clean boundary between computation and printing. No prior programming required.

1. After `p-variables`, edit a saved file, run it and locate a syntax error. Distinguish editor, interpreter and output.
2. Turn a sample conversation into pseudocode, comments and an input sequence.
3. Chain string operations, compare spaces and punctuation, then build an f-string.
4. Compare integer and float operations. Format a result to a fixed precision without rounding intermediate values.
5. After `p-functions`, write a helper with a default parameter, call it twice and inspect its return separately from the printed output.
6. **Build a seed packet label.** Given a crop name, total mass and a positive packet count, return a tidy label with mass per packet. Check extra spaces, uneven division and two calls with different inputs. Reject a helper that only prints.

## 1 · Conditionals

[Lecture](https://cs50.harvard.edu/python/notes/1/) · [Set 1](https://cs50.harvard.edu/python/psets/1/) · [Hub units](../../src/curriculum/cs50p/basics/conditions.ts)

Harvard asks learners to interpret text and calculations, then select a result. `p-conditions` and `p-logic` cover first matches, boundaries, Boolean combinations and short-circuiting. Pattern matching is mentioned in the explanation. Learners need to decide when to use it and construct their own rule order. Build on functions and conversions.

1. After `p-conditions`, normalise a short instruction and split the command from its numeric argument.
2. Compare a `match` dispatch with ordered comparisons. Try a command the program has never seen.
3. After `p-logic`, extract a Boolean helper and generate cases immediately below, at and above a threshold.
4. **Build a rehearsal-room selector.** Use instrument category, group size and a closure flag. A closure overrides every booking, exact capacity fits and an unknown category produces an explicit fallback. Explain which rule wins.

## 2 · Loops

[Lecture](https://cs50.harvard.edu/python/notes/2/) · [Set 2](https://cs50.harvard.edu/python/psets/2/) · [Validation task](https://cs50.harvard.edu/python/psets/2/plates/) · [Hub units](../../src/curriculum/cs50p/basics/loops.ts)

Harvard combines iteration with text, running state, validation and lookup. `p-loops` already covers ranges, stopping and skipping. `p-collections` includes slicing, keys and per-key totals. Both pack several decisions into one lesson. Give each decision its own experiment and require an original combination. Start with Boolean tests from week 1.

1. Turn a repeated action into a `while` loop. Identify the change that eventually stops it.
2. Select `for` or `while` for a known sequence versus a changing condition. Test an empty sequence.
3. Create ascending and descending ranges from a target sequence, then use `p-loops` to combine limits and control flow.
4. Scan characters in order. Keep enough state to reject a forbidden transition.
5. Track a running total. Compare skipping one reading with ending the entire stream.
6. Compare a copied list with two names for one list. Follow with `p-collections` and check key lookup versus position.
7. Walk rows of unequal length, resetting a subtotal once per row. Explain which loop owns each counter.
8. **Build a garden survey.** From several plots of plant labels, count each species across plots, ignoring blank labels. Use an empty plot, a repeated species in two plots and an entirely empty survey. Changing the plot order must preserve the counts.

## 3 · Exceptions

[Lecture](https://cs50.harvard.edu/python/notes/3/) · [Set 3](https://cs50.harvard.edu/python/psets/3/) · [End-of-input example](https://cs50.harvard.edu/python/psets/3/grocery/) · [Hub units](../../src/curriculum/cs50p/basics/exceptions.ts)

`p-exceptions` distinguishes handlers and `else`. `p-retry` covers retries and raising errors. Harvard’s set also requires sustained interaction, alternate input formats and clean termination. Learners need to protect the right operation and keep earlier valid data. Reuse week 2 loops and totals.

1. Before `p-exceptions`, distinguish syntax, missing-name and bad-value errors from the line and exception type.
2. Limit the protected block to the conversion. Show how a broad handler can hide a different bug.
3. After `p-retry`, separate an invalid entry, a blank line and the end of input. Test a stream ending immediately after an error.
4. **Build a rainfall log.** Read decimal measurements until input ends. Report invalid entries without losing earlier totals. Zero is valid, negative readings are rejected, and an empty log produces a distinct result from a valid dry day.

## 4 · Libraries

[Lecture](https://cs50.harvard.edu/python/notes/4/) · [Set 4](https://cs50.harvard.edu/python/psets/4/) · [Package use](https://cs50.harvard.edu/python/psets/4/figlet/) · [API use](https://cs50.harvard.edu/python/psets/4/bitcoin/) · [Hub units](../../src/curriculum/cs50p/basics/libraries.ts)

`p-modules` models command arguments and includes imports, statistics and random sampling. `p-libraries` reads JSON, status codes and missing fields. Harvard also expects package installation and interaction with a live API. The Hub can teach the boundaries locally using supplied replies. Distinguish that from operating the actual packages. Build on week 3 error handling.

1. After `p-modules`, make one file import another without triggering its interactive entry point.
2. Choose a statistic and check a random sample by its properties instead of expecting one particular draw.
3. Write a command parser that accepts a list of arguments. Handle missing and extra arguments and explain exit status.
4. Read an import failure and a package manifest. Distinguish the package to install from the name to import.
5. After `p-libraries`, separate a request failure from a valid response containing bad data. Inject a reply into a parser.
6. **Build an observatory display.** Use a supplied sky report and a location argument. Give the correct result for a reordered reply, distinguish missing data from a real zero and show a useful failure message when the service is unavailable.

## 5 · Unit tests

[Lecture](https://cs50.harvard.edu/python/notes/5/) · [Set 5](https://cs50.harvard.edu/python/psets/5/) · [Testing earlier work](https://cs50.harvard.edu/python/psets/5/test_fuel/) · [Hub units](../../src/curriculum/cs50p/advanced/week5.ts)

`p-assertions` teaches precise comparisons. `p-tests` includes plausible faults, exceptions and shared state. Harvard revisits earlier programs with learner-written test suites under `pytest`. The missing milestone is authoring tests, then seeing them distinguish working and faulty implementations. Use the week 1 or 3 build and the week 4 import guard.

1. Refactor a previous interactive program into a pure function plus input and output. Reuse `p-assertions` to define expected values.
2. Partition inputs into groups and pick meaningful boundary pairs. Include one case where truthiness would hide a wrong type or value.
3. After `p-tests`, write a test for a specific exception and verify that it fails if the function returns normally.
4. Follow discovery from a test file through an import to a failed assertion. Compare a failure with a suite that collected no tests. Include a labelled external `pytest` run.
5. **Build a test suite for a return desk.** Test a return-window function with an inclusive last day and invalid negative ages. Accept tests that pass two correct implementations and expose a late cutoff, an early cutoff and an ignored negative age. Show which faulty behaviour escaped.

## 6 · File I/O

[Lecture](https://cs50.harvard.edu/python/notes/6/) · [Set 6](https://cs50.harvard.edu/python/psets/6/) · [Image processing](https://cs50.harvard.edu/python/psets/6/shirt/) · [Hub units](../../src/curriculum/cs50p/advanced/week6.ts)

`p-files` covers modes, streams and closure. `p-csv` includes quoting, column order and sorting. The gap is a complete file-to-file transformation, plus the difference between text and binary files and a real image library. Reuse command arguments and test design.

1. After `p-files`, design a line counter with a written rule for blank lines and whitespace. Handle missing and empty files separately.
2. Use a key function to sort records by a numeric column, including ties. Compare text and numeric order.
3. After `p-csv`, write a second file with named columns, reopen it and compare parsed values. Keep the source intact.
4. Inspect a tiny image as bytes and pixels. Predict how a crop changes dimensions. Offer a separate Pillow exercise on an original image outside the browser.
5. **Build an equipment ledger.** Convert inspection rows to a sorted repair list in a fresh temporary workspace. Check a quoted item name, reordered headers, two equal priorities and a header-only file. Read the result back and verify that the input bytes are unchanged.

## 7 · Regular expressions

[Lecture](https://cs50.harvard.edu/python/notes/7/) · [Set 7](https://cs50.harvard.edu/python/psets/7/) · [Library validation](https://cs50.harvard.edu/python/psets/7/response/) · [Hub units](../../src/curriculum/cs50p/advanced/week7.ts)

`p-regex` distinguishes matching methods, escaping and case. `p-groups` covers capture, extraction, splitting and replacement. Harvard’s problems also call for selecting an appropriate validation strategy. The key gap is deciding where a pattern should end and a value check should begin. Reuse week 5 tests on short bounded strings.

1. After `p-regex`, write a pattern from examples and counterexamples. Compare full-field validation with finding text inside a sentence.
2. After `p-groups`, convert captures into structured data. Reject an impossible numeric value even if its shape matches.
3. Compare string methods, a regular expression and a documented validation package on the same examples. Label recorded package results clearly.
4. **Build a shelf-label reader.** Accept labels with an aisle letter and a two-digit shelf from 01 to 16. Preserve leading zeroes for display. Extract valid labels from a note but reject an entire field with trailing words. Check 00, 16, 17 and a missing label.

## 8 · Object-oriented programming

[Lecture](https://cs50.harvard.edu/python/notes/8/) · [Set 8](https://cs50.harvard.edu/python/psets/8/) · [Class-based document generation](https://cs50.harvard.edu/python/psets/8/shirtificate/) · [Hub units](../../src/curriculum/cs50p/advanced/week8.ts)

`p-objects` teaches state and aliasing. `p-properties` covers validation and specialisation. Reviews already touch class and static methods and operator overloading. The next step is designing an interface and testing the object across a sequence of changes, including use of a library class. Draw on week 3 exceptions and week 5 tests.

1. Compare a tuple, a dictionary and a class for a reservation. Decide which changes each representation should allow.
2. After `p-objects`, write a constructor and a readable string representation. Show that two instances remain independent.
3. After `p-properties`, enforce the same rule at construction and on update. An invalid change must leave earlier state intact.
4. Choose an instance method, a class-level factory or a static helper. Test the factory through a subclass.
5. Compare an explicit method with an overloaded operator for combining lengths. Offer a separate external stretch task using a library class to produce an original PDF.
6. **Build a rehearsal calendar.** Give each room a schedule. Reject overlaps, allow back-to-back slots and keep another room independent. Test a failed booking followed by a valid one. Explain why the first rejection must leave the calendar unchanged.

## 9 · Et Cetera

[Week 9](https://cs50.harvard.edu/python/weeks/9/) · [Lecture](https://cs50.harvard.edu/python/notes/9/) · [Hub units](../../src/curriculum/cs50p/advanced/week9.ts)

The current area title emphasises comprehensions and generators. `p-comprehensions` also includes sets, enumeration, mapping and filtering. `p-generators` covers iterator state and a type-hint example. Harvard’s last week reaches further into scope, documentation, type checking, argument parsing and flexible calls. Use the week 4 parser and week 5 regression tests. Widen the area label while preserving `p9`.

1. Remove a global counter from a function. Make configuration explicit and test two independent calls.
2. Write a docstring and type hints for an existing helper. Compare a static diagnostic with a runtime failure and a successful run.
3. Refactor positional options into a documented command with defaults, help and an invalid option. Use `argparse` with an explicit list if the runtime supports it.
4. Unpack positional and named data. Test a missing argument, an extra argument and a duplicate binding.
5. After `p-comprehensions` and `p-generators`, compare a loop, a comprehension and a lazy pipeline. Count how much input each consumes to produce the first result.
6. **Build a trail counter.** Refactor an earlier summariser to return the first requested number of usable readings from a one-pass source. Preserve order and stop before reading the next item. Check zero requested, short input and a source that fails if over-read.

## Final project · From a brief to a usable program

[Official requirements](https://cs50.harvard.edu/python/project/) · [Current lesson](../../src/curriculum/cs50p/project.ts) · [Workshop starters](../../src/engine/python/examples.ts)

Harvard asks for an original Python project larger than an individual set. The root `project.py` needs a top-level `main` and at least three other top-level functions. At least three helpers need corresponding `test_<name>` functions in `test_project.py` runnable under `pytest`. List any pip dependencies one per line in `requirements.txt`. The submission also calls for a short demonstration video of at most three minutes and a detailed `README.md` with the title, video link, file responsibilities and design rationale. Direct learners to the official page for current submission details.

Keep `p-project` as a rehearsal for decomposition, testing and integration. The workshop already provides a planning prompt, editable program, tests, input and notes. Keep that route available. Follow the rehearsal with five new checkpoints, each with a short practice lesson and a resumable application to the learner’s own project. The project itself can span multiple visits.

1. **Scope.** Choose a user and a task. Describe a realistic input, a useful result and one failure the program should handle. An example choice is a seed-swap organiser.
2. **Design.** Sketch the flow from input to result. Give each helper a separate responsibility and a sample call. Explain why one helper can be tested alone.
3. **Build.** Deliver one working path from an empty file, then add a second input case. Importing the module must not trigger a prompt.
4. **Test and revise.** Add meaningful tests for at least three helpers. Show a failing edge case, repair it and rerun earlier tests. Record one change made after trying the tool with another person or scenario.
5. **Hand over.** Download the program and tests, document how to run them and demonstrate an unseen input. A second person should be able to reproduce the result from the instructions. Use a local demonstration without collecting recordings or personal details. Direct external dependencies, real `pytest` and formal submission to the learner’s own environment.

**Acceptance.** Check runnable examples and test behaviour automatically where possible. Use a separate self-review for usefulness, design and explanation. Record the two results separately. A completed practice path must never imply that Harvard has accepted a project.

## Delivery and acceptance

| Priority | Increment | Exit evidence |
| --- | --- | --- |
| 1 · Loops pilot | Week 2, +8. Offer a direct route for learners comfortable with functions and conditions. | Run the survey on desktop and phone from a blank editor. Observe whether a learner can later group workshop parts by colour without a worked example. Record assistance and what they can explain. |
| 2 · Foundations | Weeks 0, 1 and 3, +14. Insert the earlier lessons before presenting the full sequence. | A new learner can begin at the ferry, write a formatter, choose a branch and recover from a failed conversion. Recheck a saved pre-expansion lesson and unfinished workshop copy. |
| 3 · Tools and testing | Weeks 4–6, +16. Add controlled reply and file inputs, plus a harness for learner-written tests. | Swapping an injected reply changes the output. A test catches a planted error. A fresh file transformation preserves the original. |
| 4 · Combining concepts | Weeks 7–9, +16. Give learners several valid ways to implement each build. | A learner can separate format from meaning, keep an object valid and refactor a stream without changing its specified results. |
| 5 · Independent project | Project, +5. Add a checklist, private notes and a handover guide. | Reload, restore from backup, export both files and reproduce an example. Confirm the checklist distinguishes local checks, human review and external work. |

### Engineering decisions

- **Author inside the existing path.** Keep all lesson and activity IDs, versions for unchanged tasks, `p-variables` as the entry point and the existing [workshop links](../../src/courses/cs50p/course.json). Use fresh `p-` IDs and store new [evidence](../../src/courses/cs50p/evidence.ts) only as lessons become playable. Prerequisites suggest an order. Preserve completed work and show additions separately to returning learners.
- **Keep tracing, then ask learners to write.** Use recorded [Python cases](../../scripts/pyLab.ts) for discovery. For weekly builds, use the [live exercise contract](../COURSES.md#add-an-optional-plugin) and [Python checker](../../src/engine/python/grade.ts) with supplied inputs and fresh edge cases. Accept any correct implementation. A function name and input contract are enough scaffolding. Use an explicit handoff for new live answers because [editable copies](../../src/engine/python/examples.ts) currently rely on a solved `pyLab` activity. Never overwrite a workshop draft.
- **Plan for runtime differences.** The [browser runner](../../src/engine/python/runtime.ts) uses a fresh temporary folder, bounded files and no shell or network. [The workshop](../../README.md) runs a standard library subset and simple assertion tests. It does not install packages or run `pytest`. Use small invented fixtures, explicit argument lists and ordinary test functions for core activities. Week 5 needs a new adapter to run learner-written tests against separate implementations. Check `match`, `argparse` and every import in the actual browser before promising support. Keep `match` out of fixed fixtures if the local reference interpreter predates Python 3.10. Make real package installation, network calls, Pillow, PDF generation and static analysis optional external extensions. Never request credentials.
- **Protect the upgrade.** The [path tests](../../tests/cs50p.test.ts) assume two lessons per week and `p-project` last. The [browser suite](../../e2e/cs50p.spec.ts) expects 21 lessons. Replace those assumptions with an explicit staged inventory, preserve old links and test the new last checkpoint. Verify [workshop return](../../journeys/continuity.spec.ts), keyboard and narrow-screen editing, old backups, course switches, a failed interpreter download and recovery without a recorded incorrect answer. Follow [fixture checks](../AUTHORING.md#adding-a-python-exercise) and [release tests](../TESTING.md). Observe new and returning learners separately under the [playtest protocol](../PLAYTEST.md#a-first-visit-to-cs50p).
