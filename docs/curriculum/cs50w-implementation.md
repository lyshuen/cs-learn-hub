# CS50W lesson map

31 December 2026 · [Expansion plan and project crosswalk](cs50w.md) · [Coverage](../../COVERAGE.md#cs50w) · [Course guide](../COURSES.md)

**88 lessons, 264 steps and 352 reviews.** The original 20 client lessons retain their 140 activities, identifiers and delivery rules. The 68 additions include 20 executable challenges in Python, JavaScript and SQLite. The other activities ask learners to predict outcomes, select a repair or enter a short answer. Each lesson has four reviews.

## Try it

Start at the [café](http://127.0.0.1:5173/#/cs50w) or choose **Explore new lessons** after completing the original path. Submit West Bay with Enter in the [timetable](http://127.0.0.1:5173/#/learn/cs50w-query). Remove the field name and compare the resulting address. In the [request simulator](http://127.0.0.1:5173/#/learn/cs50w-bound), try an invalid pier, repeat a valid save and switch visitors. What state should survive?

Use the [portfolio](http://127.0.0.1:5173/#/cs50w/tools/portfolio) to revisit client work and build a browser prototype. Use the [project workshop](http://127.0.0.1:5173/#/cs50w/tools/workshop) for the local lab and six separate project notes. A learner can download the notes without including them in the lab. The original portfolio still allows 4,000 characters per file and 20,000 per draft. Project notes allow 1,500 characters per milestone.

## Week 0 · HTML and CSS · 9 lessons

`cs50w-menu` → `cs50w-tree` → `cs50w-links` → `cs50w-labels` → `cs50w-query` → `cs50w-cascade` → `cs50w-mobile` → `cs50w-sizing` → `cs50w-tokens`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Repair a document tree](../../src/courses/cs50w/studio/markup.ts) | Where does the tab title belong? | Type the element name for the single dominant content region. |
| 2 | [Connect three views](../../src/courses/cs50w/studio/markup.ts) | Which element follows an address with Enter? | From /routes/ type a root-relative link to /piers/ preserving the query q=Bay. |
| 3 | [Name each control](../../src/courses/cs50w/studio/markup.ts) | A label points to dock. Which attribute must match? | An input has id="pier" and name="q". Type the value for the label’s for attribute. |
| 4 | [Trace a missing parameter](../../src/courses/cs50w/studio/markup.ts) | Which field travels for id="pier" name="q"? | Type the encoded field for name q and value West Bay, without a question mark. |
| 5 | [Find the winning rule](../../src/courses/cs50w/studio/markup.ts) | Which matches class ticket? | Type a CSS selector for the element with id fare. |
| 6 | [Fit a narrow counter](../../src/courses/cs50w/studio/markup.ts) | A 300px content box has 12px padding each side. Total width? | Type the outer pixel width as a number for width 320, border-box, padding 8 and border 1. |
| 7 | [Compile a shared style](../../src/courses/cs50w/studio/markup.ts) | Which is a Sass variable? | Given $unit: 6px and padding: $unit * 3, type the emitted value including units. |

**Weekly build.** Build a timetable finder with three views, named filters, an alternative submit button and a return path. Test Enter and West Bay at 320 and 1440 pixels.

## Week 1 · Git · 6 lessons

`cs50w-stage` → `cs50w-diff` → `cs50w-branches` → `cs50w-diverge` → `cs50w-reconcile` → `cs50w-review`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Isolate a timetable fix](../../src/courses/cs50w/studio/history.ts) | Which prefix marks added text? | Type the command to stage selected hunks of times.txt. |
| 2 | [Compare two histories](../../src/courses/cs50w/studio/history.ts) | Local and origin both end at A. How many unique local commits? | Local A→B and remote A→C→D. Enter ahead,behind counts. |
| 3 | [Reconcile a shared line](../../src/courses/cs50w/studio/history.ts) | One side fixes 09:10, another adds step-free access. Which facts survive? | Replace “09:00 stairs” using the new time 09:10 and access label step-free. Enter the complete two-field row. |
| 4 | [Review and reverse](../../src/courses/cs50w/studio/history.ts) | A reviewer finds personal notes. What should happen? | Type the command to undo published commit abc123 with a new commit. |

**Weekly build.** In two disposable working copies, integrate a time change and an access label, omit a private note and revert only the time.

## Week 2 · Python · 8 lessons

`cs50w-fare` → `cs50w-clean` → `cs50w-records` → `cs50w-ties` → `cs50w-sailings` → `cs50w-helpers` → `cs50w-booking` → `cs50w-wrapper`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Normalise a destination](../../src/courses/cs50w/studio/python.ts) | What does strip remove? | Return the trimmed destination in title case, or Unknown for a blank field. |
| 2 | [Choose a trip structure](../../src/courses/cs50w/studio/python.ts) | Which collection stores one occurrence per pier? | Count distinct (route, pier) pairs given as tuples. |
| 3 | [Order equal departures](../../src/courses/cs50w/studio/python.ts) | Which comes first by time, 08:30 or 09:10? | Return (id, minute) tuples ordered by minute then id. Keep duplicates. |
| 4 | [Separate parsing and pricing](../../src/courses/cs50w/studio/python.ts) | Where should text become a number? | Parse the text as an integer and call the supplied pricing function rate(count). Return None for invalid or nonpositive counts. |
| 5 | [Validate a booking object](../../src/courses/cs50w/studio/python.ts) | Which method initialises the fields? | Read item.seats as integer text. Return a positive count or 0 on a bad value. |
| 6 | [Keep a handler’s result](../../src/courses/cs50w/studio/python.ts) | When does a normal decorator receive its function? | Dispatch strings id:minute. Accept positive integer ids and minutes 0–59, first valid occurrence per id. Reject other rows and repeats. Return (ids ordered by minute then id, rejection count). Keep the input unchanged. |

**Weekly build.** Move parsing into a module. Decorate a dispatch function without losing its return value and verify the input list is unchanged.

## Week 3 · Django · 11 lessons

`cs50w-http` → `cs50w-files` → `cs50w-routes` → `cs50w-reverse` → `cs50w-templates` → `cs50w-inherit` → `cs50w-methods` → `cs50w-bound` → `cs50w-redirect` → `cs50w-sessions` → `cs50w-replay`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Read the exchange](../../src/courses/cs50w/studio/requests.ts) | Which line begins a retrieval? | Type the method used in POST /notes/ HTTP/1.1. |
| 2 | [Find the responsible file](../../src/courses/cs50w/studio/requests.ts) | Where is the installed app list? | Type the conventional filename for request handlers in an app. |
| 3 | [Resolve a named route](../../src/courses/cs50w/studio/requests.ts) | Which matches an integer converter? | Type the path for /pier/<int:pk>/ with pk equal to 17. |
| 4 | [Share an escaped layout](../../src/courses/cs50w/studio/requests.ts) | Where does a common navigation bar belong? | Type the Django tag name that starts an overridable region. |
| 5 | [Filter or save](../../src/courses/cs50w/studio/requests.ts) | How should listing recent visits affect records? | Type the method for a bookmarkable pier search. |
| 6 | [Show errors in place](../../src/courses/cs50w/studio/requests.ts) | An empty required value arrives. What remains visible? | Type the Django method called before reading cleaned_data, without parentheses. |
| 7 | [Protect and redirect](../../src/courses/cs50w/studio/requests.ts) | What belongs inside an internal POST form? | Type the header containing the next URL on a 303 response. |
| 8 | [Separate two visitors](../../src/courses/cs50w/studio/requests.ts) | A saves Bay. What should new visitor B see? | Type the Django request attribute that stores the visitor’s shortlist. |
| 9 | [Diagnose a replay](../../src/courses/cs50w/studio/requests.ts) | POST Bay twice to a set. How many memberships? | A adds Bay, Bay and Hill. B adds Hill. Type the two distinct list sizes in A,B order. |

**Weekly build.** Create a two-visitor shortlist. Preserve invalid input, redirect after success and test duplicate submissions and refresh.

## Week 4 · SQL, models and migrations · 11 lessons

`cs50w-models` → `cs50w-fields` → `cs50w-shell` → `cs50w-filter` → `cs50w-foreign` → `cs50w-through` → `cs50w-migrate` → `cs50w-backfill` → `cs50w-lookup` → `cs50w-admin` → `cs50w-owner`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Specify model fields](../../src/courses/cs50w/studio/database.ts) | Which field suits a whole seat count? | Type the Django keyword controlling whether the database permits NULL. |
| 2 | [Observe a saved change](../../src/courses/cs50w/studio/database.ts) | What does objects.create do? | Rename only tool 1 to Plane. Preserve every other value. |
| 3 | [Follow a query set](../../src/courses/cs50w/studio/database.ts) | Which operation returns a query set? | Return tool ids with label matching the bound :value, ordered by id. |
| 4 | [Follow both sides of a loan](../../src/courses/cs50w/studio/database.ts) | Which side holds tool_id? | List every tool id and its loan count including zero. |
| 5 | [Give membership a role](../../src/courses/cs50w/studio/database.ts) | Where does a route-specific role belong? | Type the Django ManyToManyField keyword naming a custom intermediate model. |
| 6 | [Upgrade an occupied table](../../src/courses/cs50w/studio/database.ts) | What needs a value during an upgrade? | Add a TEXT column called state. Populate it with open for active tools and closed otherwise. Preserve all rows. |
| 7 | [Measure an indexed lookup](../../src/courses/cs50w/studio/database.ts) | Which plan step usually visits every row? | Add one index to serve the active list filtered by active and ordered by label then id. Keep the rows intact. |
| 8 | [Limit the admin desk](../../src/courses/cs50w/studio/database.ts) | Does a normal visitor need admin access to browse? | Type the user flag for staff status, starting with is_. |
| 9 | [Authorise a return](../../src/courses/cs50w/studio/database.ts) | Which identity should the handler trust? | A return requires staff status, an open loan and a matching assigned desk. Return a bool. |

**Weekly build.** Migrate a tool register without losing rows. Compare a new database, an upgraded one and requests from two roles.

## Week 5 · JavaScript · 9 lessons

`cs50w-prices` → `cs50w-scope` → `cs50w-listen` → `cs50w-render` → `cs50w-clicks` → `cs50w-clock` → `cs50w-preference` → `cs50w-fetch` → `cs50w-latest`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Read a closure](../../src/courses/cs50w/studio/script.ts) | Which declaration is block scoped? | Use an arrow function to return the doubled quantities from a list of numbers. |
| 2 | [Handle form submission](../../src/courses/cs50w/studio/script.ts) | Which event covers Enter and button activation? | Type the CSS selector for the element with id order. |
| 3 | [Render structured data](../../src/courses/cs50w/studio/script.ts) | Which API creates a list item? | Return one text label per [id, name] pair in the format 7 · Bay. Keep literal text. |
| 4 | [Stop an interval](../../src/courses/cs50w/studio/script.ts) | Which call repeats? | Type the JavaScript function that cancels a repeating interval. |
| 5 | [Recover a preference](../../src/courses/cs50w/studio/script.ts) | Which value means a key was absent? | Parse the saved JSON text. Return its theme only for light or dark, otherwise return light. |
| 6 | [Distinguish empty and failed](../../src/courses/cs50w/studio/script.ts) | The request is unresolved. Which state? | Return loading while waiting, error for a failed response, then empty or ready by row count. |
| 7 | [Apply only the latest reply](../../src/courses/cs50w/studio/script.ts) | Reply 2 then reply 1 arrive. Which revision remains? | Given replies [revision, value, accepted], return the newest accepted value. Start with 0 at revision 0. Keep the first reply per accepted revision. |

**Weekly build.** Build a stock correction panel. Reverse the order of two replies, retry a failed save and prove a double click cannot record two edits.

## Week 6 · User interfaces · 9 lessons

`cs50w-layout` → `cs50w-focus` → `cs50w-history` → `cs50w-pages` → `cs50w-more` → `cs50w-motion` → `cs50w-state` → `cs50w-props` → `cs50w-derive`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Move focus with the view](../../src/courses/cs50w/studio/interfaceLab.ts) | What should receive focus after opening details? | Type the DOM method name that moves keyboard focus. |
| 2 | [Make Back meaningful](../../src/courses/cs50w/studio/interfaceLab.ts) | Which method adds a history entry? | Type the browser event used to restore state after Back or Forward. |
| 3 | [Merge a second page](../../src/courses/cs50w/studio/interfaceLab.ts) | Pages [1,2] and [2,3] contain how many unique rows? | Merge two arrays of journey ids. Return each id once in first-seen order. |
| 4 | [Offer a reachable last row](../../src/courses/cs50w/studio/interfaceLab.ts) | Which trigger works without scrolling? | Three pages add 5, 5 and 2 distinct rows. Type the final count. |
| 5 | [Respect reduced motion](../../src/courses/cs50w/studio/interfaceLab.ts) | A delay turns red. What else conveys it? | Type the media feature value for a visitor requesting less motion. |
| 6 | [Define component inputs](../../src/courses/cs50w/studio/interfaceLab.ts) | Which component owns a list shared by two panels? | Type the React attribute that gives each mapped row stable identity. |
| 7 | [Derive the visible board](../../src/courses/cs50w/studio/interfaceLab.ts) | Which values need storing? | Given [id, route] rows and a selected route, return matching ids in order. An empty selection shows all. |

**Weekly build.** Build a delay board. Restore a filter with Back, deduplicate two pages and reach the final row by keyboard.

## Week 7 · Testing and CI/CD · 8 lessons

`cs50w-tests` → `cs50w-red` → `cs50w-isolate` → `cs50w-client` → `cs50w-browser` → `cs50w-pipeline` → `cs50w-workflow` → `cs50w-container`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Reproduce a cancellation](../../src/courses/cs50w/studio/quality.ts) | Which proves a test detects the bug? | Write check(cancel) with assertions. cancel(items, id) returns all ids except the requested id, in order. Include an absent id. |
| 2 | [Reset test state](../../src/courses/cs50w/studio/quality.ts) | Why recreate records for each test? | Type the unittest assertion method comparing expected and actual values. |
| 3 | [Check a server response](../../src/courses/cs50w/studio/quality.ts) | What can the test client verify directly? | Enter the Django assertion method that checks a redirect target. |
| 4 | [Assert the visible result](../../src/courses/cs50w/studio/quality.ts) | Which test catches a broken click handler? | A cancellation vanishes after reopening. Type the browser page method to refresh the document. |
| 5 | [Gate a release](../../src/courses/cs50w/studio/quality.ts) | Browser checks fail. What should release do? | Two jobs take 4 and 7 minutes in parallel. Deployment takes 2 after both. Enter total minutes with no queue. |
| 6 | [Reproduce the environment](../../src/courses/cs50w/studio/quality.ts) | What does a running container start from? | Type the Dockerfile instruction used to execute an installation during build. |

**Weekly build.** Make a cancellation disappear after reload. Separate server and display checks, then demonstrate both fail and pass on the appropriate versions.

## Week 8 · Scalability and security · 9 lessons

`cs50w-scale` → `cs50w-capacity` → `cs50w-failover` → `cs50w-replica` → `cs50w-cache` → `cs50w-transport` → `cs50w-access` → `cs50w-secrets` → `cs50w-defence`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Design for a burst](../../src/courses/cs50w/studio/operations.ts) | Add two replicas of the app. Which direction? | Each worker serves 30 requests per second. Enter the minimum workers for 95 with no reserve. |
| 2 | [Route around failure](../../src/courses/cs50w/studio/operations.ts) | One of four workers fails. How many serve traffic? | Demand is 100 per second. Two healthy workers serve 40 each. Enter the backlog added in 5 seconds. |
| 3 | [Choose a fresh read](../../src/courses/cs50w/studio/operations.ts) | Which copy confirms a new booking? | Source revision 21, replica revision 18. Enter the number of missing revisions. |
| 4 | [Set a freshness budget](../../src/courses/cs50w/studio/operations.ts) | Which item can be shared across visitors? | An entry was cached at 12:00:05 for 30 seconds. Enter expiry as HH:MM:SS. |
| 5 | [Identify trust boundaries](../../src/courses/cs50w/studio/operations.ts) | Which connection protects a form in transit? | Enter the standard secure URL scheme without punctuation. |
| 6 | [Protect a configuration](../../src/courses/cs50w/studio/operations.ts) | Where should a service credential live? | Type the HTTP status for a signed-in caller denied by policy, when existence can be disclosed. |
| 7 | [Defend a booking flow](../../src/courses/cs50w/studio/operations.ts) | Which control protects a cookie-authenticated form submission? | A valid signed-in user sends a valid CSRF token to edit someone else’s booking. Choose the HTTP status for a forbidden action, 200 or 403. |

**Weekly build.** Defend a festival design under worker loss and lag. Test a private request and explain what requires live measurements.

## Final project · 8 lessons

`cs50w-request` → `cs50w-launch` → `cs50w-purpose` → `cs50w-contract` → `cs50w-persist` → `cs50w-recover` → `cs50w-adapt` → `cs50w-handoff`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Find a distinctive need](../../src/courses/cs50w/studio/capstone.ts) | Which scope identifies a user? | A caretaker must find a free tool before dispatch. Which outcome demonstrates success? |
| 2 | [Sketch a request contract](../../src/courses/cs50w/studio/capstone.ts) | Which key points from a reservation to its tool? | An edit uses an obsolete revision. Enter the HTTP conflict status code. |
| 3 | [Implement an authorised write](../../src/courses/cs50w/studio/capstone.ts) | Which evidence shows durability? | Enter the Django management command name that applies pending migrations. |
| 4 | [Recover an unfinished edit](../../src/courses/cs50w/studio/capstone.ts) | Which state should keep the draft? | Which result should restore an enabled retry button and the draft? |
| 5 | [Challenge your design](../../src/courses/cs50w/studio/capstone.ts) | Which input challenges a seat limit? | A rule now permits up to 12 seats. Type the smallest positive count that must fail. |
| 6 | [Rebuild and demonstrate](../../src/courses/cs50w/studio/capstone.ts) | What proves the setup is reproducible? | Type the Markdown filename requested for the project overview, including the extension. |

**Your application.** Who needs this application? What makes it different?

**Your application.** Sketch the data relationships, request and response. Describe two failure cases.

**Your application.** Local Django build · Which model survived a restart? Who can write and who was refused?

**Your application.** Browser prototype · How did the interface respond on a phone and recover after an error?

**Your application.** Record an unfamiliar test, your revision and the result after retesting.

**Your application.** List your files, dependencies and setup. Can another person start fresh, save and reopen data on both screens? Describe your demo and a design trade-off.

## What runs where

The Hub runs Python in WASI, JavaScript in QuickJS, SQL in SQLite and a working React board with local history. The route finder encodes local filters. The merge, visitors, permissions, migrations in the register, API replies, deployment gate and festival traffic use controlled examples. They do not contact external services or deploy anything.

The [Harbour desk download](../../src/courses/cs50w/studio/kit/README.md) runs Git in disposable repositories and Django with SQLite on loopback. Compare the two visitors, an owner and a second user, and a fresh schema with an upgraded database. The supplementary project briefs in the README are independent extensions. No hosted Git, container platform, CI runner or production load test is included.

Keep a learner-chosen Django project outside the Hub. Ask another person to follow the setup, save and reopen a record and try a changed requirement at both widths. Review originality, recovery, persistence and the demo separately. The workshop records self-assessment. Human review, [beginner observation](../PLAYTEST.md) and [official submission](https://cs50.harvard.edu/web/projects/) are separate.
