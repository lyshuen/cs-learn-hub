# CS50W · From fixing a page to owning an application

[Expansion overview](README.md) · [Coverage](../../COVERAGE.md#cs50w) · [Web Studio](https://cslearnhub.vercel.app/#/cs50w)

**Local implementation, 31 December 2026.** The [lesson map](cs50w-implementation.md) lists all 68 additions, nine weekly builds, the six project milestones and the boundaries of the browser and local labs. The audit below preserves the proposal and its original baseline.

**Recommendation.** Keep all 20 lessons and add 68, for a proposed 88. The biggest gap is the transition from editing one function to designing a feature that works across a browser, a server and a database. Start by taking one form all the way through that journey. Adding more isolated edits alone would leave that gap in place.

## What the comparison measures

Harvard's [CS50W outline](https://cs50.harvard.edu/web/) assumes CS50x or prior programming experience. Its nine weeks lead to [five projects and a capstone](https://cs50.harvard.edu/web/projects/). The scope below uses the lecture notes and project specifications linked in each row or section. The sequence is our proposal. Harvard does not prescribe these lesson counts.

The [Hub catalogue](../../src/courses/cs50w/catalog.ts) and [lesson builder](../../src/courses/cs50w/content.ts) currently give every client two lessons. Each lesson contains an experiment, a guided change, an independent task and four reviews. That makes **60 lesson steps and 80 reviews**. The [portfolio](../../src/courses/cs50w/Portfolio.tsx) also offers a playground and a personal app. Opening a project, editing a supplied solution and building a new feature independently provide different evidence.

The [grader](../../src/courses/cs50w/grade.ts) runs real Python, SQLite and JavaScript for selected tasks. Other tasks inspect a rendered page, replay events or compare simulated states. The [scope notes](../REVIEW.md#web-studio) describe the boundaries. The [playtest log](../PLAYTEST.md) contains no beginner observations yet. The gaps here concern the opportunities to practise and demonstrate skills. They do not measure individual learners.

## Proposed sequence

| Unit | Retain | Add | Total | Main evidence of progress |
| --- | ---: | ---: | ---: | --- |
| 0 · HTML and CSS | 2 | 7 | 9 | A usable form at two widths |
| 1 · Git | 2 | 4 | 6 | A reviewed, recoverable change |
| 2 · Python | 2 | 6 | 8 | A tested data transformation |
| 3 · Django | 2 | 9 | 11 | A form with isolated visitor state |
| 4 · SQL, models and migrations | 2 | 9 | 11 | A persistent feature with ownership rules |
| 5 · JavaScript | 2 | 7 | 9 | An asynchronous edit that can fail safely |
| 6 · User interfaces | 2 | 7 | 9 | A navigable, stateful interface |
| 7 · Testing and CI/CD | 2 | 6 | 8 | Tests that detect a regression before release |
| 8 · Scalability and security | 2 | 7 | 9 | Evidence for a design under load and failure |
| Final · Independent application | 2 | 6 | 8 | A reproducible application and design defence |
| **Total** | **20** | **68** | **88** | **Ten existing briefs preserved** |

Each numbered item below is one proposed 5–10 minute teaching session. Insert it beside the relevant existing lesson. Short sessions can start a project milestone that takes several visits to finish. The independent tasks below and project checks later in this document use the same work, so they do not add extra lessons to the table.

## Weekly audit and lesson backlog

### 0 · HTML and CSS

[Official notes](https://cs50.harvard.edu/web/notes/0/) · [Café brief](../../src/courses/cs50w/missions/cafe.ts) · Entry requires basic programming experience. Offer a short HTML reading warm-up.

**Keep** `cs50w-menu` and `cs50w-mobile`. Learners structure a menu and fit controls to different widths. The [preview parser](../../src/courses/cs50w/preview/parse.ts) accepts selected elements, excluding links and forms. A working multi-page submission, CSS precedence and reusable styling tools need separate practice.

1. Inspect a document tree and repair misplaced content.
2. Connect three views with meaningful links and a return path.
3. Pair labels with named controls and test the keyboard order.
4. Predict the query string a GET form will produce.
5. Resolve a conflict between selectors and inspect the winning rule.
6. Repair overflow using the box model and compare a Bootstrap grid.
7. Change a Sass variable and inspect the resulting CSS across the views.

**Independent check.** Build a harbour timetable finder. Switch between route, pier and accessible-service views. A keyboard user can submit a destination containing a space, return and change filters. Verify no horizontal overflow at 320 and 1440 pixels. Render links and submissions only against local fixtures.

### 1 · Git

[Official notes](https://cs50.harvard.edu/web/notes/1/) · [Shopfront brief](../../src/courses/cs50w/missions/git.ts) · Requires an editable page from week 0.

**Keep** `cs50w-stage` and `cs50w-branches`. The [Git model](../../src/courses/cs50w/git.ts) separates working, staged and committed files and supports branch operations. Collaboration, remote divergence and review still need practice with changes from a second contributor.

1. Read a diff and isolate one fix from an unrelated edit.
2. Compare local and remote histories after a collaborator changes a file.
3. Reconcile conflicting edits and check the resulting page.
4. Review a proposed change, request a correction and recover a previous result.

**Independent check.** Merge a timetable correction with a teammate's accessibility change. Both edits survive, a private draft stays out of the commit and a reversal preserves unrelated work. Use two simulated contributors in the Hub and provide an optional local Git exercise with two disposable working copies.

### 2 · Python

[Official notes](https://cs50.harvard.edu/web/notes/2/) · [Ferry brief](../../src/courses/cs50w/missions/python.ts) · Requires conditionals, iteration and functions. Link to [CS50P](cs50p.md) for a slower introduction.

**Keep** `cs50w-fare` and `cs50w-sailings`. Executable pricing and timetable functions already cover branching and collections. Learners need to organise code into reusable units, validate input and reason about how frameworks call functions.

1. Normalise a form field and format a useful message.
2. Choose a tuple, dictionary or set to represent a trip.
3. Sort by a key function and resolve ties deterministically.
4. Separate parsing from pricing and move a helper into a module.
5. Represent a booking as an object and handle a specific exception.
6. Trace a decorator around a handler and preserve its return value.

**Independent check.** Convert an unfamiliar list of booking requests into a dispatch summary. Exercise duplicates, malformed entries and equal departure times. Report rejected inputs and preserve the original list. Run single functions in the existing worker and check module imports in an exported project.

### 3 · Django

[Official notes](https://cs50.harvard.edu/web/notes/3/) · [Noticeboard brief](../../src/courses/cs50w/missions/django.ts) · Requires weeks 0 and 2.

**Keep** `cs50w-routes` and `cs50w-templates`. The [route and template model](../../src/courses/cs50w/django.ts) checks first-match behaviour and renders a limited template language. Learners still need to connect views, submitted data, validation and sessions inside an application.

1. Trace the method, URL, status and body of a request.
2. Locate a project, app and view in a Django file tree.
3. Connect a named route to a view and handle a missing record.
4. Share a base template, static styles and escaped page content.
5. Use a GET form for a filter and a POST form for a change.
6. Bind a Django form and show validation errors without losing input.
7. Protect the submission and redirect after a successful change.
8. Distinguish shared application data from one visitor's session.
9. Trace an unexpected duplicate submission and verify the repair.

**Independent check.** Create a visitor's berth shortlist. Invalid input survives correction, refresh after success creates no duplicate, and a second visitor sees an empty shortlist. Test the request sequence in the Hub and run a Django client test against the exported version before claiming framework execution.

### 4 · SQL, models and migrations

[Official notes](https://cs50.harvard.edu/web/notes/4/) · [Lost and found brief](../../src/courses/cs50w/missions/database.ts) · Requires week 3. Offer a [SQL refresher](cs50sql.md) on keys and joins.

**Keep** `cs50w-models` and `cs50w-migrate`. SQLite checks joins and changes to existing tables. Raw SQL alone cannot demonstrate Django model definitions, query sets, permissions or migration history.

1. Translate field types, uniqueness and optional fields into a model.
2. Create and update a record in a shell and inspect the underlying row.
3. Compare filtered query sets with parameterised SQL.
4. Follow a foreign key in both directions.
5. Model a many-to-many relationship with an extra attribute.
6. Inspect a generated migration and backfill existing records.
7. Compare query plans before and after adding an index.
8. Configure an admin view and distinguish staff from ordinary users.
9. Connect sign-in, ownership and a permitted update.

**Independent check.** Add a tool-lending register to the harbour workshop. Old records survive migration, unclaimed tools remain visible, and only authorised staff can complete a return. Compare a fresh database with an upgraded copy and exercise two distinct user roles.

### 5 · JavaScript

[Official notes](https://cs50.harvard.edu/web/notes/5/) · [Market brief](../../src/courses/cs50w/missions/basket.ts) · Requires week 0 and the request model from week 3.

**Keep** `cs50w-prices` and `cs50w-clicks`. QuickJS executes calculations and a bounded event model tests repeated clicks. The [JavaScript runner](../../src/courses/cs50w/preview/js.ts) needs an explicit local API and time model for realistic asynchronous exercises.

1. Trace scope, objects and arrow functions with a console log.
2. Select elements and attach a submit handler.
3. Render a new list item from structured data.
4. Start and stop an interval without stacking timers.
5. Save one preference and recover from unusable stored data.
6. Read JSON from a local API and distinguish loading, empty and error states.
7. Submit a change and handle a delayed or rejected response.

**Independent check.** Build a stock correction panel. Two replies arrive in reverse order. The newest confirmed value wins, retries preserve the user's edit and a repeated click cannot record a second change. Test with a deterministic reply schedule.

### 6 · User interfaces

[Official notes](https://cs50.harvard.edu/web/notes/6/) · [Departures brief](../../src/courses/cs50w/missions/dashboard.ts) · Requires week 5.

**Keep** `cs50w-layout` and `cs50w-state`. Learners already build responsive layouts and switch panels. The next step is maintaining consistent state across navigation, asynchronous updates and component renders.

1. Switch views within one page and move focus to the new heading.
2. Represent a selection in the URL and handle browser history.
3. Load a second page of results and handle the final page.
4. Compare scroll loading with an accessible load button.
5. Animate a change and provide a reduced-motion alternative.
6. Split a board into React components with explicit inputs.
7. Update shared state and derive visible rows in a render.

**Independent check.** Build a ferry delay board. Back restores the previous selection, repeated loading adds no duplicate journeys and a keyboard user can reach the final row. Check actual React behaviour using a local component harness or exported project. A click trace alone cannot verify it.

### 7 · Testing and CI/CD

[Official notes](https://cs50.harvard.edu/web/notes/7/) · [Launch-day brief](../../src/courses/cs50w/missions/testing.ts) · Requires weeks 3–6.

**Keep** `cs50w-tests` and `cs50w-pipeline`. Python assertions already distinguish good functions from faulty variants. A simulated job graph can show ordering and failure, while application testing and reproducibility require additional tools.

1. Write a failing regression test, implement a fix and run it again.
2. Use a test case with isolated setup and meaningful failure messages.
3. Test model constraints and redirects with the Django test client.
4. Write a browser interaction test and compare it with a server-only check.
5. Translate a job graph into a GitHub Actions workflow and inspect a failed run.
6. Read a Docker build plan and reproduce the test environment locally.

**Independent check.** Diagnose a cancellation that disappears after a reload. One test detects a server regression and another detects a display regression. Both pass on the repair. Require a failed check to block a simulated release. Label fixture logs separately from results of real local tests.

### 8 · Scalability and security

[Official notes](https://cs50.harvard.edu/web/notes/8/) · [Festival brief](../../src/courses/cs50w/missions/festival.ts) · Requires weeks 4, 5 and 7.

**Keep** `cs50w-scale` and `cs50w-access`. The [simulator](../../src/courses/cs50w/simulation.ts) uses fixed traffic assumptions. Python checks fictional permissions. Missing decisions include failure recovery, replication lag, trust boundaries and browser protections.

1. Compare scaling up and out for a burst of arrivals.
2. Route traffic around a failed worker and inspect autoscaling delay.
3. Distinguish stale replica reads from confirmed writes.
4. Set a cache lifetime and invalidate changed public data.
5. Explain transport protection and the different roles of shared and public keys.
6. Keep configuration private and enforce API permissions on the server.
7. Check a form for CSRF protection, output escaping and bound SQL parameters.

**Independent check.** Defend a festival booking design using a fictional traffic trace. Show what happens when a worker goes offline, a replica lags and the caller lacks permission. Public data may be cached within budget. Private bookings must remain isolated. Explain which assumptions would require measurement on a real service.

### Final · Independent application

[Official capstone](https://cs50.harvard.edu/web/projects/final/capstone/) · [Ferry finder brief](../../src/courses/cs50w/missions/launch.ts) · Requires an integrated data flow, a stateful interface and evidence from tests.

**Keep** `cs50w-request` and `cs50w-launch` as a rehearsal. The [request trace](../../src/courses/cs50w/trace.ts) connects real function and query results inside a simulated exchange. The [download](../../src/courses/cs50w/download.ts) includes a local Python HTTP server for the full-stack app. A successful search does not establish that a learner can design an original Django application.

1. Identify a user, a need and a feature that distinguishes the project.
2. Sketch the data relationships, request contract and two failure cases.
3. Implement a persistent Django model and an authorised write.
4. Connect a responsive JavaScript interface and show recovery from an error.
5. Test an unfamiliar case, revise the design and record the result.
6. Document the files and dependencies, reproduce a clean start and demonstrate the app.

**Independent check.** A second person can run the project from its instructions, save data, reopen it and complete the main task at phone and desktop widths. Ask the author to defend a design trade-off and adapt one requirement without a worked answer. Keep the project topic open. Record a browser prototype and a locally executed Django build separately.

## Project crosswalk

The middle column summarises capabilities in Harvard's published briefs. Use the right column for original Hub assessments with different users, files and data. These checks never award Harvard credit. Leave official starters, submission rules and solutions on the [course site](https://cs50.harvard.edu/web/projects/).

| Official brief | What students must combine | Hub assessment and remaining boundary |
| --- | --- | --- |
| [0 · Search](https://cs50.harvard.edu/web/projects/0/search/) | Navigation across search modes, styled controls, multiple query parameters and an alternative submit action | Week 0 timetable finder. Inspect the encoded destination, excluded routes and fastest-route option locally. External search integration stays outside the preview. |
| [1 · Wiki](https://cs50.harvard.edu/web/projects/1/wiki/) | Linked entries, exact and partial search, missing pages, creation, editing, duplicate handling, random selection and rendered Markdown | Extend week 3 with a pier guide. Save a note, find it by part of its name and edit a different entry. Check a missing pier, duplicate name and a randomly chosen entry. Verify formatted content in the Django export. |
| [2 · Commerce](https://cs50.harvard.edu/web/projects/2/commerce/) | Related models, listings and categories, watched items, comments, offer validation, owner-controlled closure, winner state and administration | Extend week 4 with equipment requests. Compare overlapping reservations, personal saved items, staff notes and the final handover. Verify a second user cannot close the first user's request. A booking policy exercises a different business rule from an auction. |
| [3 · Mail](https://cs50.harvard.edu/web/projects/3/mail/) | An API-backed single-page interface, list and detail views, sending, read status, archive changes and reply context | Extend week 5 with a stock discrepancy queue. Open, acknowledge, respond and reopen a report. A failed write leaves the draft intact. No real messages leave the browser. |
| [4 · Network](https://cs50.harvard.edu/web/projects/4/network/) | User profiles, posts and feeds, following, pages of results, owner-only edits and asynchronous reactions | Extend week 6 with route subscriptions. Check personal filters, two pages of notices, an operator correction and an acknowledged update. Validate permissions on the server as well as in the UI. |
| [Capstone](https://cs50.harvard.edu/web/projects/final/capstone/) | An original, more complex design, Django with a model, JavaScript, mobile support, documentation of files and setup, dependency information where needed, and a working demonstration | Ask for a learner-chosen application with a written design rationale and a fresh-start test. Allow a private demonstration. A Hub prototype alone does not satisfy the framework requirement. Official documentation and video requirements remain with Harvard. |

## Delivery order and release checks

These are production priorities for the proposed work. Learners still encounter the weeks in order.

1. **Protect existing work first.** The [brief type](../../src/courses/cs50w/model.ts) fixes two missions, [plugin handoff](../../src/courses/cs50w/plugins.ts) selects the second lesson, [portfolio](../../src/courses/cs50w/Portfolio.tsx) counts pairs and selects stamps by position, and [file assembly](../../src/courses/cs50w/files.ts) uses lesson order. Make the two existing deliverables explicit by ID. Store sequence, prerequisites, icons, handoff and file mapping independently. Preserve all existing lesson, exercise, tool and file IDs. Show newly available practice separately to returning learners who already delivered a brief.
2. **Pilot a complete interaction.** Build week 0 additions 2–4 and week 3 additions 1, 5, 6 and 7 first. Use isolated local navigation and request fixtures. Observe whether a learner can identify where a missing input disappeared, repair it, and transfer the idea to a different form without a hint. Test with a keyboard and a narrow touch screen. If the learner can only repeat the example, revise the teaching before scaling up.
3. **Complete the browser and server foundations.** Finish weeks 0–4, including real local Git and Django practice. Use a reviewed download with synthetic data, setup instructions, pinned dependencies and repeatable tests. Keep a free browser route through the concepts with clear simulation labels. No external account, live service or credentials are needed for the Hub path.
4. **Connect the client and test it.** Complete weeks 5–8 with controlled timing, storage and failure fixtures. Verify real framework exercises separately in local projects. Use accessible error states, repeatable input and explicit Run actions. Keep restored drafts inert until the learner runs them.
5. **Add the independent project.** Preserve the ferry rehearsal and add the six project milestones. Keep large project files outside the shared editor until storage is designed for them. The [file validator](../../src/courses/cs50w/projects.ts) uses a fixed list of names, a 4,000-character per-file limit and a [20,000-character shared draft ceiling](../../src/engine/plugin.ts). Test export, restore and edits near both limits. Version any incompatible format as described in the [course guide](../COURSES.md).

Before publishing any expansion, replace hard-coded two-lesson assumptions in the [unit checks](../../tests/cs50w.test.ts) and [browser tests](../../e2e/cs50w.spec.ts) with checks against the approved catalogue. Keep a regression fixture for the original 20 lessons and 140 activities. Restore a previous backup with a delivered brief and an edited file, resume it, and confirm the same source appears in the ZIP. Test the complete [guest path](../../journeys/continuity.spec.ts) and every new review at phone and desktop widths. The [evidence generator](../../src/courses/cs50w/evidence.ts) currently marks each catalogue entry verified. Separate plans from released entries and require actual test results before assigning that status.
