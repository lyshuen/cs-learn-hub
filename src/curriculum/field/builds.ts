import { openingProjects } from '../introPractice'
export const builds: Record<string, { title: string; prompt: string }> = {
  'cs50x-relay': {
    title: 'Beacon relay',
    prompt:
      'One actor raises an alert and another acknowledges it. Vary the delay and trigger twice. The relay must not duplicate a delivery or drop the second signal. Explain which state belongs to which actor.',
  },
  'cs50x-crate': {
    title: 'Harbour packing slip',
    prompt:
      'Write a small routine for reporting full crates and leftovers. Test an empty delivery, an exact multiple and a partial crate. Explain why the chosen types and loop stop are appropriate. On a local C17 compiler, try 0, 16 and 17 items at capacity 8. Expect 0 and 0, 2 and 0, then 2 and 1.',
  },
  'cs50x-meaning': {
    title: 'Dock sign inspector',
    prompt:
      'Design a text checker with a selectable mode. Handle missing options, empty labels, mixed case and a full buffer. Preserve unrelated bytes. Point to the first failing position in a broken version.',
  },
  'cs50x-rounds': {
    title: 'Dispatch queue',
    prompt:
      'Order repair jobs while preserving arrival order within equal priorities. Use an unseen list with repeated keys and one already sorted list. Verify that no item disappears. Justify the choice with a comparison count and a space trade-off.',
  },
  'cs50x-image': {
    title: 'Buoy recorder',
    prompt:
      'Read a fictional header and a sequence of samples, transform the complete records and report truncation. Replay with one byte missing and with simulated allocation failure. Verify the header survives and every acquired buffer is released once.',
  },
  'cs50x-prefix': {
    title: 'Harbour callsign index',
    prompt:
      'Support insertion, lookup and removal. Include a word that is also a prefix, a collision and a missing key. Explain the workload that favours the chosen representation and trace teardown of the final structure.',
  },
  'cs50x-streaks': {
    title: 'Pier weather summary',
    prompt:
      'From a blank function, find the longest uninterrupted stretch of usable readings per station in a small file. Test an empty file, a tie and a streak that reaches the last row. Explain one way the data representation changed from C.',
  },
  'cs50x-transactions': {
    title: 'Equipment register',
    prompt:
      'Reconcile returns against rentals and supply a short query log for a disputed charge. A second database adds a duplicate name and an unreturned item. Accept different query shapes that distinguish the people and support the conclusion. Start with two rentals by Jo, IDs 8 and 9. Only rental 8 was returned. Add another Jo with a new ID and an unreturned rental.',
  },
  'cs50x-context': {
    title: 'Tour desk adviser',
    prompt:
      'Given fixed recommendations and a small timetable, distinguish a prediction from a fact. Change one condition, predict which decision changes and explain why one claim remains unsupported. No account or external model is needed. Try this schedule. Boat A departs at 10 and B at 11. A guide predicts that A will be quieter. Now move A to noon.',
  },
  'cs50x-selections': {
    title: 'Harbour guide',
    prompt:
      'Build linked stop and timetable views with a working filter. Check every link, empty results, keyboard operation and reflow at 320 pixels. Explain what the address bar sends and which state exists only in the page.',
  },
  'cs50x-fixtures': {
    title: 'Workshop reservations',
    prompt:
      'Add a reservation and cancellation path to an existing calendar. Show that an invalid form writes nothing, a refresh preserves one booking, and a second visitor cannot cancel the first visitor’s booking. Check final rows as well as messages.',
  },
  'cs50x-path': {
    title: 'Project pitch',
    prompt:
      'Explain who would benefit, what one action should accomplish and what would count as a failure. Cut a feature without losing the core purpose. A short written or spoken walkthrough is sufficient.',
  },
  'cs50x-handoff': {
    title: 'Open build',
    prompt:
      'Hand a saved project to a second person. They should be able to start it and complete the core task from the instructions. Ask for an unplanned input and a justified design change. Keep the walkthrough private. A reviewer evaluates usefulness and explanation separately from automated tests.',
  },
  ...openingProjects,
  'cs50x-encoding': {
    title: 'Fit a badge',
    prompt:
      'A badge holds eight text bytes. Draft two names with the same number of visible letters using A and é. Find one that fits and one that exceeds the limit. Label every byte.',
  },
  'cs50x-channels': {
    title: 'Repair a display map',
    prompt:
      'Draw a three-wide display with two rows. Mark one cell by its index and RGB values. Change its colour, then redraw the strip four cells wide. Identify which edit changes its coordinates.',
  },
  'cs50x-directions': {
    title: 'Write a delivery plan',
    prompt:
      'Write instructions to deliver a parcel to the first empty shelf. Trace a full room and a room with an empty first shelf. In both cases the helper must stop without walking past the end.',
  },
  'cs50x-blocks': {
    title: 'Design a stamp block',
    prompt:
      'Define Stamp(n) to print n stars followed by one divider. Use it for a blank row and a row of three. Verify that each call adds exactly one divider.',
  },
  'c-values': {
    title: 'Trace a receipt',
    prompt:
      'Write three C assignments to store a price, copy it and change the original. Predict both final values. Move the copy below the change and explain the difference.',
  },
  'cs50x-build': {
    title: 'Keep two releases',
    prompt:
      'Sketch commands to build the same saved C file under two executable names before and after editing a greeting. Mark which greeting each run should print if the second build fails.',
  },
  'cs50x-formats': {
    title: 'Print a weather label',
    prompt:
      'Draft a printf call for a station name, a temperature with one decimal and a literal percent sign. Trace a whole-number temperature and a negative one. Check the exact output including spacing.',
  },
  'cs50x-diagnose': {
    title: 'Keep a repair log',
    prompt:
      'On paper, remove a closing quote from a two-line print example. Mark where the mistake begins and where a reader might first notice it. Restore the quote before investigating any remaining punctuation.',
  },
  'c-math': {
    title: 'Share a fare',
    prompt:
      'Write two C expressions splitting 11 dollars among four people. Make one produce whole dollars and the other preserve cents. Try 12 dollars and explain why the difference disappears.',
  },
  'cs50x-limits': {
    title: 'Guard a counter',
    prompt:
      'Design a check for adding a delivery to a stock count capped at 100. Start at 96 and try 3, 4 and 5. Reject the last delivery before changing the count.',
  },
  'c-branch': {
    title: 'Set ticket bands',
    prompt:
      'Write a C branch for ages below 6, 6 through 15 and 16 or older. Trace 5, 6, 15 and 16. Each age should receive exactly one category.',
  },
  'c-loop': {
    title: 'Number a row',
    prompt:
      'Draft a loop printing seats 1 through n. Try n equal to 0, 1 and 5. Verify the first and final labels and the number of lines.',
  },
  'cs50x-retry': {
    title: 'Design an order reader',
    prompt:
      'Write pseudocode that accepts a positive size or reports a closed input stream. Trace two rejected entries followed by a valid one, then a stream that ends early. Neither path should read past the end.',
  },
  functions: {
    title: 'Extract a fee helper',
    prompt:
      'Write a function returning a base fee plus a per-item fee. Call it twice with different counts. Verify that the caller can add the results without reading printed text.',
  },
  arrays: {
    title: 'Reverse a row',
    prompt:
      'Sketch swaps to reverse five seat labels in place. Repeat with four. Check that every original label appears once and the centre of the odd row stays put.',
  },
  'cs50x-stages': {
    title: 'Map a build failure',
    prompt:
      'Draw a source file, a header, two object files and an executable. Mark where a missing header interrupts the build and where a missing function definition interrupts it.',
  },
  'cs50x-breakpoint': {
    title: 'Find the skipped slot',
    prompt:
      'Make a table of expected and observed slots for a seven-cell scan that advances by two instead of one. Place a breakpoint just before the first discrepancy and identify the update to inspect.',
  },
  strings: {
    title: 'Size a name tag',
    prompt:
      'Lay out the bytes for PORT in a C character array. Replace it with GO and show the first terminator. Verify that a string reader stops before any old letters still in storage.',
  },
  'cs50x-scan': {
    title: 'Classify a badge',
    prompt:
      'Write a tally for letters and digits in A4_b0 followed by a terminator and two extra digits. Check that punctuation adds nothing and bytes after the terminator are ignored.',
  },
  'cs50x-arguments': {
    title: 'Write a usage card',
    prompt:
      'Design a command that accepts a mode and a place name. Trace a missing mode, a quoted two-word name and an unquoted name. Show which argument count you validate before reading either value.',
  },
  'array-calls': {
    title: 'Track a shared edit',
    prompt:
      'Sketch a helper that zeros only the first array element when length is positive. Trace the caller before and after the call for lengths zero and three. Later values must be unchanged.',
  },
  search: {
    title: 'Find a lost ticket',
    prompt:
      'Write a linear scan returning the first matching ticket position. Trace a duplicate, an absent ticket and an empty line. Use a distinct result for absence so the first position stays valid.',
  },
  'cs50x-interval': {
    title: 'Shrink a search log',
    prompt:
      'Search a sorted six-item row for a value between two entries. Record low, high and midpoint after every comparison. Verify that every unsuccessful step removes at least one candidate.',
  },
  sorting: {
    title: 'Compare two sorts',
    prompt:
      'Sort 3, 1, 4, 2 by adjacent swaps and by selecting the next minimum. Record the first pass of each. Compare which end becomes fixed first.',
  },
  'cs50x-passes': {
    title: 'Audit a bubble pass',
    prompt:
      'Run two left-to-right passes on 5, 1, 4, 2, 3. Highlight each exchange. Verify the two largest entries are in their final positions even if you stop early.',
  },
  'cs50x-merge': {
    title: 'Merge two queues',
    prompt:
      'Merge two sorted lists of delivery times with one tie and unequal lengths. Label every parcel. Check that earlier equal-time parcels stay first and the longer list loses nothing.',
  },
  recursion: {
    title: 'Trace a countdown',
    prompt:
      'Write a recursive countdown that stops at zero. Draw the call stack for 3 and mark the order of returns. Explain how you would handle an initial negative value.',
  },
  growth: {
    title: 'Estimate a busy day',
    prompt:
      'Make a table for 8, 16 and 32 records. Compare one pass with comparing every ordered pair. Predict the next row from the ratios before calculating it.',
  },
  'cs50x-bounds': {
    title: 'Bound a lookup',
    prompt:
      'For a list of 16 entries, count comparisons when a linear lookup succeeds first and when the target is absent. Repeat with 32 and identify which bound changes.',
  },
  'cs50x-experiments': {
    title: 'Plan a fair trial',
    prompt:
      'Design a comparison of two sorting routines on already sorted and reversed inputs. Keep lengths and values equal. Record comparisons and writes separately so a cheap comparison cannot hide expensive moves.',
  },
  addresses: {
    title: 'Draw a pointer map',
    prompt:
      'Give two paper cells different addresses and values. Point p to the first, write through it, then move p to the second. Verify that moving the pointer leaves both stored values alone.',
  },
  'cs50x-offsets': {
    title: 'Map sensor bytes',
    prompt:
      'Map four two-byte readings starting at decimal address 20. Label both bytes of each reading. Check that consecutive starting addresses differ by two and no byte belongs to two readings.',
  },
  'cs50x-frames': {
    title: 'Sketch a call stack',
    prompt:
      'Draw two calls that each use a local counter. Pause while the inner call runs, then remove its frame. Identify the surviving counter and explain where the returned value goes.',
  },
  lifetime: {
    title: 'Audit a temporary buffer',
    prompt:
      'Draw a timeline for allocating, using and releasing a temporary buffer. Add an early exit. Every successful allocation should have exactly one release on each path.',
  },
  'cs50x-copies': {
    title: 'Compare label copies',
    prompt:
      'Make two drawings of the label BAY, one with two arrows into a shared buffer and one with a separate copy. Edit the same byte through B in both. Check what A reads and count terminators.',
  },
  'cs50x-allocation': {
    title: 'Plan a cleanup path',
    prompt:
      'Sketch a helper requesting two buffers. Trace failure of the first, failure of the second and successful transfer of one buffer. Mark who owns each live allocation at every exit.',
  },
  'cs50x-diagnostics': {
    title: 'Annotate a memory trace',
    prompt:
      'On paper, trace a four-cell allocation followed by writes at 0, 3 and 4. Mark the first invalid event, repair the loop limit and verify that the last valid cell still receives a value.',
  },
  files: {
    title: 'Describe a tiny file',
    prompt:
      'Design a one-byte record count followed by fixed pairs of data bytes. Sketch the bytes for two records. Remove the final byte and explain how a reader detects the mismatch.',
  },
  'cs50x-short-read': {
    title: 'Recover complete samples',
    prompt:
      'Write pseudocode for reading four-byte samples. Trace returned byte counts 4, 4, 2 and 0. Show exactly which two samples are processed and where the partial read is reported.',
  },
  lists: {
    title: 'Insert a stop',
    prompt:
      'Draw A → C and insert B between them. Write the link changes in order. Follow the finished path from A and verify that C is still reachable.',
  },
  'cs50x-containers': {
    title: 'Choose a waiting policy',
    prompt:
      'Design one structure for print requests and another for undoing edits. Add three jobs to each and remove two. Describe the order and how an empty removal should behave.',
  },
  'cs50x-resize': {
    title: 'Grow a playlist',
    prompt:
      'Trace appending a fourth song to a full three-slot array. Show the successful copy and the failed growth path. Verify that all three original songs survive both outcomes.',
  },
  'cs50x-unlink': {
    title: 'Remove a passenger',
    prompt:
      'Draw a three-person queue with head and tail. Remove the middle person, then the last, then the only remaining person. Label both endpoint pointers after every operation.',
  },
  queues: {
    title: 'Compare undo and dispatch',
    prompt:
      'Feed A, B and C into both a stack and a queue. Remove two items, add D and drain each. Compare the two output sequences and verify no item appears twice.',
  },
  trees: {
    title: 'Measure search paths',
    prompt:
      'Insert 1 through 7 into a search tree first in order, then starting with the middle value and the two half-range midpoints. Count nodes visited when looking for 7 in each tree.',
  },
  'cs50x-postorder': {
    title: 'Write a release schedule',
    prompt:
      'Draw a tree with one missing child and one grandchild. List a left-right-root release order. Check that each node appears once and no child appears after its parent.',
  },
  hash: {
    title: 'Test a crowded bucket',
    prompt:
      'Assign keys 2, 7, 12 and 4 to buckets by remainder modulo five. Sketch a chain for collisions and trace a lookup for 17. Show how you know it is absent.',
  },
  'py-loop': {
    title: 'Write a shift schedule',
    prompt:
      'Write a Python loop listing every second hour starting at 6 and stopping before 14. Change the stop to 15 and check exactly which label is added.',
  },
  'cs50x-division': {
    title: 'Compare rounding rules',
    prompt:
      'Make a table for 7 and -7 divided by 3 using Python /, Python // and C integer division. Mark where the two integer results disagree and explain the direction of rounding.',
  },
  'cs50x-returns': {
    title: 'Repair a reusable helper',
    prompt:
      'Write a Python helper that prints a price. Rewrite it to return the value instead. Use the result twice in an expression and verify that only the caller controls the displayed output.',
  },
  'py-data': {
    title: 'Count visits',
    prompt:
      'Build a Python dictionary of visit counts for Bay, Hill, Bay. Add a new place. Check that the total counts equal the number of visits and existing counts survive.',
  },
  'cs50x-modules': {
    title: 'Compare import styles',
    prompt:
      'Write two versions of a square-root calculation using import math and from math import sqrt. Check both with 0 and 25. Identify which names exist in each version.',
  },
  'py-input': {
    title: 'Handle an invalid count',
    prompt:
      'Draft a Python input loop for integer quantities. Trace a blank, a word, zero and a positive count. Separate conversion failures from values that parse but violate your quantity rule.',
  },
  'cs50x-records': {
    title: 'Read a quoted address',
    prompt:
      'Create a two-record CSV example containing a quoted comma and a blank optional field. Read it using csv.reader. Verify that both rows have the same number of columns and the blank field stays in place.',
  },
  'sql-filter': {
    title: 'Create a departure board',
    prompt:
      'Sketch four departures including a tie. Write a SELECT showing only afternoon trips ordered by time and then ID. Add a morning trip and verify that the displayed rows do not change.',
  },
  'cs50x-keys': {
    title: 'Normalize a station log',
    prompt:
      'Split repeated station names and readings into two related tables. Rename one station and reconstruct the report. Check that only one stored name changed and all readings remain attached.',
  },
  'cs50x-rank': {
    title: 'Report tied leaders',
    prompt:
      'Write a query returning every station tied for the highest known score. Test two leaders and one missing reading, then a table of only missing readings. The second report should contain no leaders.',
  },
  'sql-join': {
    title: 'Explain a missing row',
    prompt:
      'Create three people and two visits belonging to the same person. Compare an inner join with a left join. Identify who disappears and where the missing visit fields occur.',
  },
  'cs50x-membership': {
    title: 'Count distinct visitors',
    prompt:
      'Write a membership query and a join for visitors who made purchases. Give one visitor two purchases and two visitors the same name. Verify the final count uses visitor IDs.',
  },
  'sql-group': {
    title: 'Count empty groups',
    prompt:
      'Sketch a report of orders per customer including customers with no orders. Compare counting rows with counting order IDs after a left join. Find the version that reports zero for an inactive customer.',
  },
  'cs50x-writes': {
    title: 'Rehearse a single edit',
    prompt:
      'In a disposable table, give two records the same display name. Preview one by ID, draft a parameterized update and check that only the intended record changes. Roll the test back.',
  },
  'cs50x-indexes': {
    title: 'Compare query plans',
    prompt:
      'On a disposable sample table, compare a filtered lookup plan before and after indexing its filter column. Record whether the plan changes and which index an insert now has to maintain.',
  },
  decisions: {
    title: 'Test a decision tree',
    prompt:
      'Sketch a two-question tree to route parcels by size and urgency. Create one parcel for every leaf. Change one boundary and identify exactly which cases switch destinations.',
  },
  'cs50x-reply': {
    title: 'Design a two-turn game',
    prompt:
      'Give each of two moves two possible replies. Make the highest possible payoff belong to the move with the worse guarantee. Mark the rival’s strongest reply on each branch.',
  },
  'cs50x-reward': {
    title: 'Compare two horizons',
    prompt:
      'Make an option paying 3 each turn and a second paying 0, 1 and 12 across uses. Compare repeating each option for two turns and for three. Identify when the preferred strategy changes.',
  },
  examples: {
    title: 'Move a training point',
    prompt:
      'Place two labelled examples on a number line and classify a nearby point by distance. Move one example until the prediction changes. Mark the tie position and specify a tie rule.',
  },
  'cs50x-weights': {
    title: 'Find the threshold',
    prompt:
      'Use score = 2x + 1 and activate at 7 or more. Test x from 1 through 4. Lower the bias by one and identify which example changes its outcome.',
  },
  claims: {
    title: 'Check a generated summary',
    prompt:
      'Invent a three-row weather log and write two supported claims and one overstatement. Cite a row for each supported claim. Repair the overstatement by narrowing its scope.',
  },
  html: {
    title: 'Build a sign-up card',
    prompt:
      'Write a heading, a labelled input and a submit button for a club form. Check that clicking the label focuses the field and keyboard navigation reaches the button.',
  },
  'cs50x-network': {
    title: 'Trace a website visit',
    prompt:
      'Draw the steps in a fresh page request. Mark the last successful step if the name cannot resolve, then if the server returns a missing-page response. Explain how the evidence differs.',
  },
  'cs50x-request': {
    title: 'Split a travel URL',
    prompt:
      'Write a URL with a path, two search parameters and a fragment. Sketch the request sent to the server. Change only the fragment and verify the server-facing target stays the same.',
  },
  'cs50x-pages': {
    title: 'Connect two documents',
    prompt:
      'Draft a home page and a timetable with relative links both ways. Move the pair into another folder. Verify the targets still resolve and each page has a meaningful heading.',
  },
  'cs50x-input-rule': {
    title: 'Test a seat selector',
    prompt:
      'Draft a required number field accepting one to six seats. Make a test table for blank, zero, one, six and seven. Mark the checks the server must repeat for a direct submission.',
  },
  css: {
    title: 'Inspect competing rules',
    prompt:
      'Style two paragraphs with a general rule and one class override. Reverse the rule order. Identify which paragraph keeps the class colour and explain why.',
  },
  'cs50x-fluid': {
    title: 'Make a responsive card',
    prompt:
      'Compare a card set to 100% with a maximum of 480px against a fixed 480px card. Calculate widths in 320px and 720px parents. Identify where overflow occurs.',
  },
  javascript: {
    title: 'Wire a counter',
    prompt:
      'Draft click handlers for increment and reset. Trace two increments, reset and another increment. Check that both the stored number and the displayed text finish at one.',
  },
  routes: {
    title: 'Draw a route table',
    prompt:
      'Map GET /, GET /trips and POST /trips to three outcomes. Trace a missing path and an unsupported method. Explain which check separates those two failures.',
  },
  'cs50x-methods': {
    title: 'Separate form and submission',
    prompt:
      'Sketch handlers showing a form on GET and accepting it on POST at the same path. Trace a query string on the GET and verify that displaying the form never creates a record.',
  },
  'cs50x-validation': {
    title: 'Validate a booking',
    prompt:
      'Draft a server helper that trims the name and accepts one to four seats. Test whitespace, a missing count, a word and both endpoints. Keep valid fields when another field fails.',
  },
  state: {
    title: 'Trace two requests',
    prompt:
      'Compare a local counter with a session counter across two requests from one browser and a third from another. Label which values restart and why.',
  },
  'cs50x-visitors': {
    title: 'Separate personal and shared data',
    prompt:
      'Draw two sessions and one shared booking list. Let A and B book, then sign A out. Verify that B remains signed in and the committed bookings persist.',
  },
  'cs50x-redirect': {
    title: 'Trace a receipt refresh',
    prompt:
      'Draw a POST, a redirect and a receipt GET. Add two refreshes and mark every database write. Then compare a second deliberate POST and describe how you would recognise a duplicate.',
  },
  templates: {
    title: 'Render a changing menu',
    prompt:
      'Draft a template for a list of dishes and a separate empty message. Trace zero dishes, one dish and two with the same name. Check that each record has its own row.',
  },
  'cs50x-escape': {
    title: 'Render a literal title',
    prompt:
      'Use an autoescaped HTML template to display a fictional title containing <b> and an ampersand. Sketch the generated HTML and visible text. Verify that the title stays literal.',
  },
  systems: {
    title: 'Follow one booking',
    prompt:
      'Write a trace from form entry to saved record to confirmation. Introduce a wrong quantity at one boundary. Show which pair of observations locates the earliest mismatch.',
  },
  design: {
    title: 'Defend a storage choice',
    prompt:
      'Compare keeping only a counter with keeping a history of changes. Give two action sequences ending at the same total. Decide which design supports undo and estimate the extra records required.',
  },
  studio: {
    title: 'Build a resettable machine',
    prompt:
      'Create a two-control scorekeeper. Define a starting state and a reset action. Record a sequence that changes the score and verify that replay after reset gives the same final display.',
  },
  'cs50x-scope': {
    title: 'Write a one-user brief',
    prompt:
      'Choose a person and a task they repeat. Describe one realistic constraint, two visible outcomes and a feature you will omit. Ask whether the task still works without that feature.',
  },
  'cs50x-blueprint': {
    title: 'Sketch a project contract',
    prompt:
      'Draw the state your project saves and one helper with sample inputs and outputs. Remove one field and identify a behaviour that would break, or leave it out if nothing depends on it.',
  },
  'cs50x-checkpoint': {
    title: 'Save a working slice',
    prompt:
      'Connect one real input to a visible result. Save a working version and replay it from a fresh start. Record the exact steps and a result a second person could verify.',
  },
  'cs50x-revision': {
    title: 'Prove a repair',
    prompt:
      'Choose one failing boundary in the project. Record the expected and actual output before editing. Repeat the failure and a previously successful input after the repair. Keep evidence for both.',
  },
}
