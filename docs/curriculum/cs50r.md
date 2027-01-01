# CS50R · Data Science Studio

31 December 2026 · [Seventh course implementation](cs50r-implementation.md) · [Lesson register](cs50r.csv) · [Browser execution assessment](cs50r-runtime.md) · [Harvard course](https://cs50.harvard.edu/r/) · [Official problem sets](https://cs50.harvard.edu/r/psets/)

The Harbour Research Institute needs to know why a crowded ferry appears half empty in the passenger report. A learner begins by reading one record, then learns to reconcile files, write functions, clean datasets, explain a chart and test an analyst’s claims. The final deliverable is an original R package a colleague can install and use.

## Course map

| Official unit | Studio | Concept lessons | Independent work | Total |
| --- | --- | --- | --- | ---: |
| [1 · Representing Data](#unit-1) | Data Explorer | 01–14 | 15–16 · The Missing Passengers | 16 |
| [2 · Transforming Data](#unit-2) | Transformation Lab | 17–26 | 27–28 · The Unusual Weather Station | 12 |
| [3 · Applying Functions](#unit-3) | Function Workshop | 29–38 | 39–40 · The Research Assistant | 12 |
| [4 · Tidying Data](#unit-4) | Data Cleaning Studio | 41–52 | 53–54 · The Messy Marketplace | 14 |
| [5 · Visualizing Data](#unit-5) | Visualization Studio | 55–64 | 65–66 · The Changing City | 12 |
| [6 · Testing Programs](#unit-6) | Quality Control Lab | 67–74 | 75–76 · The Broken Calculator | 10 |
| [7 · Packaging Programs](#unit-7) | Package Workshop | 77–82 | Continue into the final project | 6 |
| [Final project](#unit-8) | Research Portfolio | — | 83–88 · Independent package | 6 |
| **Total** | **8 workspaces** | **70** | **12 investigation lessons + 6 milestones** | **88** |

The allocation is a Hub proposal. Harvard publishes seven weeks, six problem sets containing 15 individual briefs and a final project. The tables below map all **77 grouped entries** in the weekly topic summaries, including repeated subjects and grouped lists, plus the six linked shorts. The notes inform supporting skills such as working with menus, debugging, pivoting, handling tolerances and updating packages. A linked problem identifies the skill being rehearsed. All proposed practice datasets and tasks are original. Follow the official links for current grading and submission requirements.

## Reading a lesson

- **Try** asks for a prediction on a small visible example. Show the actual table, console, chart or file change after the learner predicts.
- **Guide** changes one condition. Supply partial code, a trace or a missing step. Ask which evidence explains the difference.
- **Apply** states the independent deliverable. For executable work, use a fresh fixture and check results and edge cases. For design or interpretation, show an explicit checklist and require human judgment.
- **Review** lists four separate authoring cues in order. Change a boundary, interpret a trace, repair a misconception and transfer the idea to a different setting. Each gets a distinct question, explanation and example during implementation.

This gives **264 core steps and 352 reviews**, or **616 planned activities**. The projected Hub total is 608 lessons and 4,324 activities. Budget 6–12 minutes per concept, 15–30 minutes per investigation lesson and 15–25 minutes per project workshop. Independent research, coding and recording take additional time. The numbered prerequisites are recommendations. Every lesson must remain accessible directly with its own starter files.

## Execution legend

| Register label | Lessons | Intended experience |
| --- | ---: | --- |
| Base R | 38 | Run real R in a worker using small bundled fixtures. |
| Package | 28 | Load a verified, versioned package group when needed. Provide a local equivalent. |
| Hybrid | 19 | Browser rehearsal plus an IDE, file, timing, external workflow or human check. Each lesson explains the handoff. |
| Local | 2 | Use native R and devtools for package testing, building and installation. Provide guided browser traces. |
| Studio | 1 | Inspect a virtual package tree with deterministic structural checks. |

These labels describe the primary route for a lesson. They do not imply that every exercise or package has been validated in webR. See the [measured prototype and release gates](cs50r-runtime.md).

<a id="unit-1"></a>

## Week 1 · Representing Data · Data Explorer

[Official outline](https://cs50.harvard.edu/r/weeks/1/) · [Lecture notes](https://cs50.harvard.edu/r/notes/1/) · Sailing manifests, seat layouts and a fictional check-in survey.

Official topic group | Studio lessons
--- | ---
R | [01](#lesson-01)
Integrated Development Environments | [01](#lesson-01)
RStudio | [01](#lesson-01)
Functions | [02](#lesson-02)
Arguments | [02](#lesson-02)
Side Effects | [03](#lesson-03)
Return Values | [03](#lesson-03)
Objects | [04](#lesson-04)
Assignment | [04](#lesson-04)
String Concatenation | [06](#lesson-06)
Function Composition | [06](#lesson-06)
Arithmetic | [07](#lesson-07)
Storage Modes | [08](#lesson-08)
Coercion | [08](#lesson-08)
Tables | [12](#lesson-12)
CSV Files | [13](#lesson-13)
Data Frames | [12](#lesson-12)
Vectors | [09](#lesson-09)
Vector Arithmetic | [10](#lesson-10)
Special Values: Inf, -Inf, NA, NaN, NULL | [11](#lesson-11)
Factors | [14](#lesson-14)
[Short · R Console](https://cs50.harvard.edu/r/shorts/r_console/) | [01](#lesson-01)
[Short · Vectors](https://cs50.harvard.edu/r/shorts/vectors/) | [09](#lesson-09)
[Short · Data Frames](https://cs50.harvard.edu/r/shorts/data_frames/) | [12](#lesson-12)

### [Problem set 1](https://cs50.harvard.edu/r/psets/1/) · The Missing Passengers

- [Pit Stop](https://cs50.harvard.edu/r/psets/1/pitstop/) → [05](#lesson-05), [10](#lesson-10), [13](#lesson-13), [15](#lesson-15). Select an input file, count observations and report minimum, maximum and total duration with clear units.
- [art.frame](https://cs50.harvard.edu/r/psets/1/art.frame/) → [12](#lesson-12), [15](#lesson-15). Construct and print an original text grid using named data-frame columns. Check at least three rows and three columns and review alignment visually.
- [Big 5](https://cs50.harvard.edu/r/psets/1/big5/) → [10](#lesson-10), [13](#lesson-13), [14](#lesson-14), [16](#lesson-16). Use a TSV codebook, map categories, normalize groups of scores by their maximum, round to two decimals and append columns before CSV export.

<a id="lesson-01"></a>

### 01 · R, RStudio and the console

**Where does a command run?**

`cs50r-console` · Concept · Console and environment · Hybrid · Requires none

- **Try** — Identify the console, script, environment and plots panes in a labelled IDE.
- **Guide** — Use the console, source and script pane in native RStudio and compare the web console after a restart.
- **Apply** — Restore a blank session and reproduce a two-line harbour greeting.
- **Review** — empty script · prompt versus output · pasted prompt · second workstation.

<a id="lesson-02"></a>

### 02 · Functions and arguments

**Which values enter a call?**

`cs50r-calls` · Concept · Console and environment · Base R · Requires [01](#lesson-01)

- **Try** — Predict the result of rounding a decimal.
- **Guide** — Match named and positional arguments to the help page.
- **Apply** — Call a new function with reordered named arguments and check its value.
- **Review** — default digits · argument order · misspelled name · temperature.

<a id="lesson-03"></a>

### 03 · Return values and side effects

**Can a call display text without returning it?**

`cs50r-values` · Concept · Console and environment · Base R · Requires [02](#lesson-02)

- **Try** — Compare a printed label with a returned number.
- **Guide** — Trace console output separately from the captured value.
- **Apply** — Produce a notice and retain a numeric result for later use.
- **Review** — invisible result · output log · assigning a message · fare receipt.

<a id="lesson-04"></a>

### 04 · Assignment and environment

**What changes when a name is reused?**

`cs50r-objects` · Concept · Console and environment · Base R · Requires [03](#lesson-03)

- **Try** — Assign a passenger count and inspect the environment.
- **Guide** — Follow assignment, reassignment, ls() and case-sensitive lookup.
- **Apply** — Update a total while preserving the original count under another name.
- **Review** — zero count · object timeline · case mismatch · warehouse.

<a id="lesson-05"></a>

### 05 · Text input and conversion

**Why is a typed number still text?**

`cs50r-input` · Concept · Console and environment · Hybrid · Requires [04](#lesson-04)

- **Try** — Feed a recorded reply to a prompt.
- **Guide** — Compare readline in RStudio with an explicit browser input argument and convert the character value.
- **Apply** — Handle blank and numeric replies in a new dock form without silent defaults.
- **Review** — blank reply · storage trace · lost leading zero · ticket code.

<a id="lesson-06"></a>

### 06 · Concatenation and composition

**How does an inner call feed an outer call?**

`cs50r-strings` · Concept · Console and environment · Base R · Requires [02](#lesson-02), [05](#lesson-05)

- **Try** — Predict separators in paste and paste0.
- **Guide** — Build a label from an inner rounding call and an outer paste call.
- **Apply** — Generate an exact trip label with controlled spaces and units.
- **Review** — empty label · nested trace · separator versus collapse · weather label.

<a id="lesson-07"></a>

### 07 · Arithmetic, bugs and documentation

**Why does a correct-looking formula fail?**

`cs50r-arithmetic` · Concept · Console and environment · Base R · Requires [04](#lesson-04), [06](#lesson-06)

- **Try** — Compare two parenthesizations of a fare calculation.
- **Guide** — Consult R help and isolate syntax, runtime and logic errors.
- **Apply** — Repair a weighted fare and verify two hand-calculated examples.
- **Review** — zero fare · precedence trace · wrong denominator · discounts.

<a id="lesson-08"></a>

### 08 · Storage modes and coercion

**When does R change the type of an object?**

`cs50r-types` · Concept · Console and environment · Base R · Requires [05](#lesson-05), [07](#lesson-07)

- **Try** — Mix integer, double, logical and character values.
- **Guide** — Inspect typeof, storage.mode and explicit conversions.
- **Apply** — Convert valid counts while preserving identifiers as text and flag a failed conversion.
- **Review** — numeric-looking ID · type ladder · silent coercion · sensor codes.

<a id="lesson-09"></a>

### 09 · Vectors and indexing

**How do positions select observations?**

`cs50r-vectors` · Concept · Vector inspector · Base R · Requires [08](#lesson-08)

- **Try** — Construct a named vector and predict its length.
- **Guide** — Compare one-based positions, names and exclusions.
- **Apply** — Return three stops in a specified order with names preserved.
- **Review** — empty vector · position map · zero-based index · shop list.

<a id="lesson-10"></a>

### 10 · Vector arithmetic and summaries

**How can one expression update every value?**

`cs50r-math` · Concept · Vector inspector · Base R · Requires [07](#lesson-07), [09](#lesson-09)

- **Try** — Change minutes to seconds across a vector.
- **Guide** — Compare elementwise operations with sum, min, max and mean.
- **Apply** — Calculate trip durations and a summary on an unseen route.
- **Review** — single trip · element trace · sum versus length · energy use.

<a id="lesson-11"></a>

### 11 · Missing, infinite and absent values

**Which observations should contribute to a mean?**

`cs50r-special` · Concept · Vector inspector · Base R · Requires [10](#lesson-10)

- **Try** — Sort NA, NaN, Inf, -Inf and NULL by behaviour.
- **Guide** — Compare is.na, is.nan, is.finite, is.null and explicit omission.
- **Apply** — Summarize finite readings and separately report exclusions and an all-missing case.
- **Review** — no valid rows · predicate grid · NA equality · lab readings.

<a id="lesson-12"></a>

### 12 · Tables and data frames

**What does one row represent?**

`cs50r-frames` · Concept · Dataset viewer · Base R · Requires [09](#lesson-09)

- **Try** — Assemble a small text mosaic from equal-length columns.
- **Guide** — Inspect nrow, ncol, names, column extraction, printed alignment and the RStudio View pane.
- **Apply** — Create and print an original named grid of at least three rows and columns.
- **Review** — one column · dimension trace · unequal lengths · seating grid.

<a id="lesson-13"></a>

### 13 · CSV and TSV round trips

**Will a reloaded table mean the same thing?**

`cs50r-files` · Concept · Dataset viewer · Base R · Requires [11](#lesson-11), [12](#lesson-12)

- **Try** — Compare a comma file with a tab file.
- **Guide** — Compare read.csv and read.table, set separator, header and missing tokens, then suppress row names in write.csv.
- **Apply** — Round-trip a manifest preserving quoted text, IDs, dimensions and missing values.
- **Review** — header only · import preview · extra row index · survey TSV.

<a id="lesson-14"></a>

### 14 · Factors and codebooks

**How should a category retain its meaning?**

`cs50r-factors` · Concept · Dataset viewer · Base R · Requires [08](#lesson-08), [13](#lesson-13)

- **Try** — Compare text sorting with level order.
- **Guide** — Map integer codes to labelled levels and inspect unknown entries.
- **Apply** — Create ordered service grades and preserve unrecognized values for audit.
- **Review** — unused level · level codes · numeric factor trap · ratings.

<a id="lesson-15"></a>

### 15 · Build The Missing Passengers

**Which sailing needs a recount?**

`cs50r-manifest` · Build · Dataset viewer · Base R · Requires [10](#lesson-10), [12](#lesson-12), [13](#lesson-13)

- **Try** — Choose a fictional journey file and predict the summary.
- **Guide** — Combine input, labelled columns, row counts and duration statistics.
- **Apply** — Produce a named manifest, a printable seat grid and count, total and extreme journey times for a new file.
- **Review** — one record · seat dimensions · wrong time unit · night crossing.

<a id="lesson-16"></a>

### 16 · Audit the passenger file

**Which records explain the discrepancy?**

`cs50r-recount` · Audit · Dataset viewer · Base R · Requires [14](#lesson-14), [15](#lesson-15)

- **Try** — Compare a manifest with a coded check-in TSV.
- **Guide** — Recode categories, compute normalized item totals and round only the final results.
- **Apply** — Preserve source columns, append labelled status and two normalized scores, export and verify missing counts after reload.
- **Review** — unknown code · score trace · early rounding · second terminal.
<a id="unit-2"></a>

## Week 2 · Transforming Data · Transformation Lab

[Official outline](https://cs50.harvard.edu/r/weeks/2/) · [Lecture notes](https://cs50.harvard.edu/r/notes/2/) · Station logs from land and buoy networks.

Official topic group | Studio lessons
--- | ---
Outliers | [17](#lesson-17)
Transforming Vectors | [17](#lesson-17)
Subsets | [20](#lesson-20), [21](#lesson-21)
Logical Expressions | [18](#lesson-18)
Logicals: TRUE, FALSE | [18](#lesson-18)
Logical Operators | [19](#lesson-19)
Logical Vectors | [19](#lesson-19), [20](#lesson-20)
Escape Characters | [22](#lesson-22)
Vector Recycling | [20](#lesson-20)
Conditionals | [23](#lesson-23)
[Short · Lists](https://cs50.harvard.edu/r/shorts/lists/) | [25](#lesson-25)
[Short · Matrices And Arrays](https://cs50.harvard.edu/r/shorts/matrices_and_arrays/) | [26](#lesson-26)

### [Problem set 2](https://cs50.harvard.edu/r/psets/2/) · The Unusual Weather Station

- [Librarian](https://cs50.harvard.edu/r/psets/2/librarian/) → [19](#lesson-19), [21](#lesson-21), [27](#lesson-27). Translate multiple clues into progressive filters. Keep the commands, reasoning comments and final identifiers together.
- [Tea House](https://cs50.harvard.edu/r/psets/2/teahouse/) → [22](#lesson-22), [23](#lesson-23), [27](#lesson-27), [28](#lesson-28). Use two preference inputs, branch to a recommendation, handle unsupported choices and adapt the logic to a second original product.
- [On Time](https://cs50.harvard.edu/r/psets/2/ontime/) → [20](#lesson-20), [24](#lesson-24), [28](#lesson-28). Combine two service tables, validate a route, compute separate peak and off-peak means and report whole percentages.

<a id="lesson-17"></a>

### 17 · Outliers and reproducible flags

**Is the hottest day a measurement error?**

`cs50r-outliers` · Concept · Row mask · Base R · Requires [11](#lesson-11), [13](#lesson-13)

- **Try** — Compare a sensor trace with station limits.
- **Guide** — Transform a vector while retaining original values and units.
- **Apply** — Flag suspect readings and report how keeping or excluding them changes a summary.
- **Review** — exact limit · trace spikes · deleted extremes · wind speed.

<a id="lesson-18"></a>

### 18 · Logical expressions

**How does R represent a comparison?**

`cs50r-logical` · Concept · Row mask · Base R · Requires [17](#lesson-17)

- **Try** — Predict TRUE, FALSE and NA for three readings.
- **Guide** — Trace equality, order and unknown outcomes.
- **Apply** — Return a logical vector identifying late observations without replacing unknowns.
- **Review** — equal threshold · truth table · assignment typo · delay flag.

<a id="lesson-19"></a>

### 19 · Combining conditions

**Which observations satisfy either warning rule?**

`cs50r-operators` · Concept · Row mask · Base R · Requires [18](#lesson-18)

- **Try** — Toggle two masks on a station grid.
- **Guide** — Compare vectorized AND, OR and negation with single-condition checks, any and all.
- **Apply** — Build a parenthesized mask for a range with a documented exception.
- **Review** — one missing input · mask overlap · wrong precedence · library search.

<a id="lesson-20"></a>

### 20 · Vector subsets and recycling

**Why does a short mask select unexpected rows?**

`cs50r-subset` · Concept · Row mask · Base R · Requires [19](#lesson-19)

- **Try** — Highlight values selected by a shorter logical vector.
- **Guide** — Trace exact and partial recycling and inspect length warnings.
- **Apply** — Align observations with a repeating calibration schedule and reject incomplete cycles.
- **Review** — empty schedule · cycle trace · silent recycling · shift rotation.

<a id="lesson-21"></a>

### 21 · Filtering a data frame

**Which dates match all the clues?**

`cs50r-rows` · Concept · Row mask · Base R · Requires [19](#lesson-19), [20](#lesson-20)

- **Try** — Select rows and columns in a paired table view.
- **Guide** — Translate a verbal requirement to row conditions using bracket syntax and subset and inspect row names.
- **Apply** — Return ordered station IDs meeting multiple constraints with a short explanation for each filter.
- **Review** — no matches · row keys · missing comma · book inventory.

<a id="lesson-22"></a>

### 22 · Menus and escaped characters

**How can one string span several lines?**

`cs50r-menus` · Concept · Input simulator · Hybrid · Requires [05](#lesson-05), [06](#lesson-06)

- **Try** — Predict console output for tabs, quotes and newlines.
- **Guide** — Compare printed strings with cat and a simulated menu response.
- **Apply** — Construct a formatted two-choice menu and preserve literal punctuation in the response.
- **Review** — empty choice · escaped slash · printed quotes · station kiosk.

<a id="lesson-23"></a>

### 23 · Conditionals and invalid input

**Which branch handles an unexpected selection?**

`cs50r-branches` · Concept · Input simulator · Base R · Requires [19](#lesson-19), [22](#lesson-22)

- **Try** — Walk an if, else if and else tree.
- **Guide** — Contrast if and else with vectorized ifelse and guard missing values.
- **Apply** — Return a suitable sensor recommendation for two preferences and handle unsupported pairs.
- **Review** — missing choice · branch order · vector in if · food picker.

<a id="lesson-24"></a>

### 24 · Combining sources

**Can two station reports be stacked safely?**

`cs50r-combine` · Concept · Table comparator · Base R · Requires [13](#lesson-13), [21](#lesson-21)

- **Try** — Compare headers, types and date units across two CSVs.
- **Guide** — Align names and units before rbind and distinguish row stacking from column binding.
- **Apply** — Combine land and buoy records with source labels and verify totals for overlapping sites.
- **Review** — no overlap · bound rows · position assumption · transit modes.

<a id="lesson-25"></a>

### 25 · Lists and nested results

**How can one result contain a table and a note?**

`cs50r-lists` · Concept · Table comparator · Base R · Requires [09](#lesson-09), [12](#lesson-12)

- **Try** — Pack station metadata and readings into one object.
- **Guide** — Compare single brackets, double brackets and named access.
- **Apply** — Extract the exact measurement vector from a nested report while retaining separate units.
- **Review** — absent name · nesting tree · sublist confusion · order record.

<a id="lesson-26"></a>

### 26 · Matrices and arrays

**Which dimension represents time?**

`cs50r-arrays` · Concept · Table comparator · Base R · Requires [09](#lesson-09), [25](#lesson-25)

- **Try** — Fill a two-dimensional grid and inspect its order.
- **Guide** — Trace column-major filling, dimensions, slicing and simplification into a third dimension.
- **Apply** — Extract one day across sites from a labelled sensor cube and retain expected dimensions.
- **Review** — singleton dimension · fill order · swapped axes · sales cube.

<a id="lesson-27"></a>

### 27 · Build The Unusual Weather Station

**Which station warrants investigation?**

`cs50r-station` · Build · Table comparator · Base R · Requires [21](#lesson-21), [23](#lesson-23), [26](#lesson-26)

- **Try** — Read several clues with two overlapping candidates.
- **Guide** — Document progressive filters and build a two-preference monitoring menu.
- **Apply** — Deliver an annotated shortlist and a recommendation on new temperature and rainfall choices.
- **Review** — tied stations · filter log · wrong logical operator · new district.

<a id="lesson-28"></a>

### 28 · Audit the station recommendations

**Can the desk handle a station in two networks?**

`cs50r-forecast` · Audit · Table comparator · Base R · Requires [24](#lesson-24), [27](#lesson-27)

- **Try** — Request a station present in both source files.
- **Guide** — Pool compatible sources, compare peak and off-peak means and route invalid requests to a useful message.
- **Apply** — Return separate peak and off-peak means as rounded percentages for each valid station and adapt the decision tree to another kind of sensor.
- **Review** — unknown site · network counts · combined time bands · new instrument.
<a id="unit-3"></a>

## Week 3 · Applying Functions · Function Workshop

[Official outline](https://cs50.harvard.edu/r/weeks/3/) · [Lecture notes](https://cs50.harvard.edu/r/notes/3/) · Annual district surveys, sample batches and missing years.

Official topic group | Studio lessons
--- | ---
Defining Functions | [29](#lesson-29)
Scope | [30](#lesson-30)
Loops: repeat, while, for | [32](#lesson-32), [33](#lesson-33), [34](#lesson-34)
Functional Programming | [36](#lesson-36), [37](#lesson-37)
apply | [36](#lesson-36)

### [Problem set 3](https://cs50.harvard.edu/r/psets/3/) · The Research Assistant

- [PDX Carpet](https://cs50.harvard.edu/r/psets/3/carpet/) → [29](#lesson-29), [31](#lesson-31), [39](#lesson-39). Split annual growth and target-year projection into two functions. Distinguish elapsed years from observation count.
- [Happy](https://cs50.harvard.edu/r/psets/3/happy/) → [34](#lesson-34), [35](#lesson-35), [36](#lesson-36), [39](#lesson-39), [40](#lesson-40). Iterate over yearly tables, select a location, aggregate the relevant factors by row and visibly handle an absent record.
- [Variations](https://cs50.harvard.edu/r/psets/3/variations/) → [32](#lesson-32), [34](#lesson-34), [38](#lesson-38), [40](#lesson-40). Compose a random lowercase character generator and sequence printer. Check 20-character output and rehearse quarter-second pacing locally with a bounded preview.

<a id="lesson-29"></a>

### 29 · Function definitions

**When is a calculation worth naming?**

`cs50r-define` · Concept · Call inspector · Base R · Requires [07](#lesson-07), [23](#lesson-23)

- **Try** — Compare repeated formulas across research files.
- **Guide** — Identify parameters, defaults, body and return contract.
- **Apply** — Write a reusable rate function and verify it on two unfamiliar periods.
- **Review** — zero interval · call binding · hard-coded input · energy rate.

<a id="lesson-30"></a>

### 30 · Local names and scope

**Which value does the function read?**

`cs50r-scope` · Concept · Call inspector · Base R · Requires [29](#lesson-29)

- **Try** — Shadow an outer name with a local value.
- **Guide** — Trace name lookup, local assignments and dependencies.
- **Apply** — Remove a hidden global dependency and show that a changed workspace leaves results intact.
- **Review** — name collision · scope stack · global edit · calibration factor.

<a id="lesson-31"></a>

### 31 · Checking input and returning early

**Which inputs cannot support a result?**

`cs50r-guards` · Concept · Call inspector · Base R · Requires [29](#lesson-29), [30](#lesson-30)

- **Try** — Submit missing and nonnumeric durations.
- **Guide** — Check type, length and valid range before calculation.
- **Apply** — Write an explicit guard that rejects invalid readings and returns a scalar for valid inputs.
- **Review** — length zero · guard order · unchecked NA · attendance rate.

<a id="lesson-32"></a>

### 32 · Repeat loops and break

**When will a retry sequence terminate?**

`cs50r-repeat` · Concept · Loop trace · Base R · Requires [23](#lesson-23), [31](#lesson-31)

- **Try** — Step through a recorded series of responses.
- **Guide** — Trace repeat, break and an upper bound.
- **Apply** — Consume a fixed input list until one valid choice appears or attempts run out.
- **Review** — first success · counter trace · no break · limited retries.

<a id="lesson-33"></a>

### 33 · While loops and progress

**What must change on every iteration?**

`cs50r-while` · Concept · Loop trace · Base R · Requires [32](#lesson-32)

- **Try** — Set the starting count above the target.
- **Guide** — Trace the condition before each update and contrast with repeat.
- **Apply** — Write a bounded accumulation that handles an already-met target and a zero step.
- **Review** — no iterations · condition log · wrong direction · budget limit.

<a id="lesson-34"></a>

### 34 · For loops over records

**Which rows receive an update?**

`cs50r-for` · Concept · Loop trace · Base R · Requires [25](#lesson-25), [33](#lesson-33)

- **Try** — Predict a loop over named years.
- **Guide** — Compare iterating values with safe indices, next and preallocated outputs.
- **Apply** — Compute a named result for each year including an empty input series.
- **Review** — empty vector · iteration order · unsafe sequence · quarterly files.

<a id="lesson-35"></a>

### 35 · Combining functions and loops

**How can one bad file be identified?**

`cs50r-compose` · Concept · Loop trace · Base R · Requires [31](#lesson-31), [34](#lesson-34)

- **Try** — Inspect a year missing from a file list.
- **Guide** — Compose small readers and summaries with explicit missing-file outcomes.
- **Apply** — Process an unseen list of yearly tables and identify exactly which period lacks data.
- **Review** — absent year · call trace · silent skip · store branches.

<a id="lesson-36"></a>

### 36 · Functional programming with apply

**Which direction should a summary run?**

`cs50r-apply` · Concept · Function runner · Base R · Requires [26](#lesson-26), [29](#lesson-29)

- **Try** — Switch between rows and columns in a matrix.
- **Guide** — Match margin to shape, examine colnames and inspect coercion on mixed frames.
- **Apply** — Calculate a score per observation from selected numeric columns and retain labels.
- **Review** — one row · margin trace · character coercion · exam scores.

<a id="lesson-37"></a>

### 37 · Mapping across lists

**Why does simplification change the result shape?**

`cs50r-list-map` · Concept · Function runner · Base R · Requires [25](#lesson-25), [35](#lesson-35), [36](#lesson-36)

- **Try** — Compare lapply and sapply on unequal groups.
- **Guide** — Inspect function arguments and distinguish list and vector contracts.
- **Apply** — Implement a list-preserving summary and verify parity with an equivalent loop.
- **Review** — one group · output types · unexpected simplification · island series.

<a id="lesson-38"></a>

### 38 · Random samples and reproducibility

**What makes a random output testable?**

`cs50r-random` · Concept · Function runner · Hybrid · Requires [31](#lesson-31), [34](#lesson-34)

- **Try** — Repeat a seeded draw from an allowed alphabet.
- **Guide** — Separate a random character helper from a bounded sequence printer and compare timed output with an instant transcript.
- **Apply** — Generate a requested number of valid labels and check count, alphabet, pacing and repeatability.
- **Review** — zero draws · seed replay · exact sequence trap · sample IDs.

<a id="lesson-39"></a>

### 39 · Build The Research Assistant

**How can a survey team summarize growing demand?**

`cs50r-assistant` · Build · Function runner · Base R · Requires [35](#lesson-35), [36](#lesson-36), [37](#lesson-37)

- **Try** — Inspect first and last years and missing intermediate observations.
- **Guide** — Combine a change-per-year helper with a per-row survey score.
- **Apply** — Produce a forecast and annual score table for an unfamiliar district and state the growth assumption.
- **Review** — one year · elapsed years · off-by-one interval · clinic demand.

<a id="lesson-40"></a>

### 40 · Audit the assistant

**Which results survive a different site and seed?**

`cs50r-replicate` · Audit · Function runner · Base R · Requires [38](#lesson-38), [39](#lesson-39)

- **Try** — Choose a district absent in one survey year.
- **Guide** — Separate missing-year messages from random sample generation.
- **Apply** — Run the helper on reordered years, surface absent sites and verify a generated batch by properties.
- **Review** — empty year · seed comparison · stale globals · sample codes.
<a id="unit-4"></a>

## Week 4 · Tidying Data · Data Cleaning Studio

[Official outline](https://cs50.harvard.edu/r/weeks/4/) · [Lecture notes](https://cs50.harvard.edu/r/notes/4/) · Shop transactions and a multi-seller release catalogue.

Official topic group | Studio lessons
--- | ---
Packages | [41](#lesson-41)
CRAN | [41](#lesson-41)
tidyverse | [41](#lesson-41)
dplyr: select, filter, arrange, distinct, group_by, summarize | [43](#lesson-43), [44](#lesson-44), [46](#lesson-46), [47](#lesson-47), [49](#lesson-49)
Tibbles | [42](#lesson-42)
Pipe Operator | [45](#lesson-45)
Tidy Data | [51](#lesson-51)
Normalizing | [51](#lesson-51)
tidyr | [52](#lesson-52)
stringr | [53](#lesson-53)

### [Problem set 4](https://cs50.harvard.edu/r/psets/4/) · The Messy Marketplace

- [Northwest Air](https://cs50.harvard.edu/r/psets/4/air/) → [42](#lesson-42), [43](#lesson-43), [44](#lesson-44), [46](#lesson-46), [48](#lesson-48), [50](#lesson-50), [53](#lesson-53). Stage seven outputs covering import and renaming, descending sort, district filter, combined filter and sort, leader per district, totals by category and ordered totals by source and category.
- [Zeruda no Densetsu](https://cs50.harvard.edu/r/psets/4/zelda/) → [47](#lesson-47), [49](#lesson-49), [51](#lesson-51), [52](#lesson-52), [53](#lesson-53), [54](#lesson-54). Use an original catalogue to normalize releases, count by year, retain tied first releases, match a named contributor and find multi-contributor launches without double counting.

<a id="lesson-41"></a>

### 41 · Packages, CRAN and tidyverse

**Why does a function exist on one computer only?**

`cs50r-packages` · Concept · Pipeline preview · Hybrid · Requires [30](#lesson-30)

- **Try** — Compare a clean session with a prepared package shelf.
- **Guide** — Distinguish install, attach with library, namespace and version. Compare CRAN source packages with prepared webR binaries.
- **Apply** — Diagnose a missing dependency and call one exported function explicitly in a clean environment.
- **Review** — not installed · search path · name masking · new collaborator.

<a id="lesson-42"></a>

### 42 · Tibbles and schema contracts

**What changed when a frame became a tibble?**

`cs50r-tibble` · Concept · Pipeline preview · Package · Requires [13](#lesson-13), [41](#lesson-41)

- **Try** — Compare truncated printing with actual dimensions.
- **Guide** — Check column names, types and single-column extraction.
- **Apply** — Import a new stock table and validate its schema without relying on the preview.
- **Review** — wide table · type labels · hidden rows · invoice file.

<a id="lesson-43"></a>

### 43 · Selecting and renaming fields

**Which columns answer the client’s question?**

`cs50r-columns` · Concept · Pipeline preview · Package · Requires [42](#lesson-42)

- **Try** — Hide irrelevant marketplace fields.
- **Guide** — Use dplyr select, rename, starts_with, ends_with and contains while preserving an ID.
- **Apply** — Return the exact requested fields in order with meaningful names.
- **Review** — missing column · output names · dropped key · clinic data.

<a id="lesson-44"></a>

### 44 · Filtering rows with dplyr

**What happens to an unknown comparison?**

`cs50r-filter` · Concept · Pipeline preview · Package · Requires [21](#lesson-21), [43](#lesson-43)

- **Try** — Predict retained row keys from a mask containing NA.
- **Guide** — Compare filter with base subsetting and make the missing policy explicit.
- **Apply** — Filter valid sales while keeping a separate count of incomplete records.
- **Review** — no matches · key trace · NA silently lost · weather logs.

<a id="lesson-45"></a>

### 45 · Pipes and intermediate results

**What flows into the next function?**

`cs50r-pipes` · Concept · Pipeline preview · Package · Requires [44](#lesson-44)

- **Try** — Reorder two stages and predict a missing column.
- **Guide** — Trace the native pipe and recognize the tidyverse pipe and explicit nesting.
- **Apply** — Build a three-stage transformation and show equivalent intermediate objects.
- **Review** — single step · stage shape · filter after drop · readings.

<a id="lesson-46"></a>

### 46 · Ordering, ranking and ties

**Which transaction appears first?**

`cs50r-sort` · Concept · Pipeline preview · Package · Requires [45](#lesson-45)

- **Try** — Toggle ascending and descending values.
- **Guide** — Trace arrange, desc, secondary keys and tie policy.
- **Apply** — Return a stable ranking of shops with equal sales using an explicit secondary key.
- **Review** — all ties · sort keys · text number order · league table.

<a id="lesson-47"></a>

### 47 · Duplicates and record identity

**Is a second purchase a duplicate?**

`cs50r-unique` · Concept · Pipeline preview · Package · Requires [45](#lesson-45), [46](#lesson-46)

- **Try** — Compare exact duplicates with repeated customer IDs.
- **Guide** — Use distinct on the right key and inspect retained columns.
- **Apply** — Remove repeated imports and preserve legitimate repeat purchases with a count reconciliation.
- **Review** — same time · key collisions · destructive deduplication · catalogue releases.

<a id="lesson-48"></a>

### 48 · Writing and restoring data

**How do we restart a multi-step analysis?**

`cs50r-persist` · Concept · Pipeline preview · Hybrid · Requires [13](#lesson-13), [47](#lesson-47)

- **Try** — Compare a CSV export with an RData snapshot.
- **Guide** — Save and load a trusted local tibble and inspect types after text export.
- **Apply** — Reopen a staged table in a clean session and verify dimensions, names and levels.
- **Review** — empty output · loaded names · overwriting objects · monthly archive.

<a id="lesson-49"></a>

### 49 · Grouping and ungrouping

**Why does a total repeat for each shop?**

`cs50r-groups` · Concept · Group and reshape viewer · Package · Requires [45](#lesson-45), [47](#lesson-47)

- **Try** — Compare grouped and global summaries.
- **Guide** — Trace group_by, summarize and ungroup through changing row counts.
- **Apply** — Produce category totals and a separate overall check from the same input.
- **Review** — one group · group keys · lingering groups · station means.

<a id="lesson-50"></a>

### 50 · Multi-key summaries and extremes

**What counts as a representative row?**

`cs50r-summaries` · Concept · Group and reshape viewer · Package · Requires [46](#lesson-46), [49](#lesson-49)

- **Try** — Compare a maximum value with the row containing it.
- **Guide** — Compare slice_head after sorting with slice_max, multiple grouping keys and explicit ties.
- **Apply** — Deliver a highest-value record per district and a category-by-district total with declared tie behaviour.
- **Review** — tied maximum · group sizes · wrong aggregation · emissions table.

<a id="lesson-51"></a>

### 51 · Tidy data and normalization

**What is the observation in a mixed catalogue?**

`cs50r-tidy` · Concept · Group and reshape viewer · Package · Requires [47](#lesson-47)

- **Try** — Mark fields containing multiple facts.
- **Guide** — Separate entities, repeated attributes and measurement records with explicit keys.
- **Apply** — Redesign a marketplace sheet with one observation per row and identify the relationship between tables.
- **Review** — shared seller · entity map · attribute as row · product releases.

<a id="lesson-52"></a>

### 52 · Reshaping with tidyr

**Where did the month column come from?**

`cs50r-pivot` · Concept · Group and reshape viewer · Package · Requires [51](#lesson-51)

- **Try** — Rotate a monthly sales grid to long form.
- **Guide** — Trace pivot_longer and pivot_wider with identifiers and missing combinations.
- **Apply** — Return a long table and demonstrate a lossless reverse pivot on unique keys.
- **Review** — duplicate key · dimension change · implicit missing · semester grades.

<a id="lesson-53"></a>

### 53 · Build The Messy Marketplace

**Which departments account for most returns?**

`cs50r-market` · Build · Group and reshape viewer · Package · Requires [48](#lesson-48), [50](#lesson-50), [52](#lesson-52)

- **Try** — Inspect product labels and inconsistent separators.
- **Guide** — Use stringr trimming, str_detect, splitting and replacement before a staged grouped pipeline.
- **Apply** — Import two branch files, normalize text, retain a clean snapshot and rank department totals and branch leaders.
- **Review** — mixed case · group trace · substring mismatch · second market.

<a id="lesson-54"></a>

### 54 · Audit marketplace releases

**Can two launches share a first date?**

`cs50r-audit` · Audit · Group and reshape viewer · Package · Requires [53](#lesson-53)

- **Try** — Compare single and multiple seller fields in a release history.
- **Guide** — Count releases by year and distinguish counting releases from counting sellers.
- **Apply** — Find earliest releases including ties, isolate a named seller and multi-seller launches and reconcile counts after reshaping.
- **Review** — co-launch · year totals · double count · festival programme.
<a id="unit-5"></a>

## Week 5 · Visualizing Data · Visualization Studio

[Official outline](https://cs50.harvard.edu/r/weeks/5/) · [Lecture notes](https://cs50.harvard.edu/r/notes/5/) · Original resident comments and city transport observations.

Official topic group | Studio lessons
--- | ---
ggplot2 | [55](#lesson-55)
Grammar of Graphics: Data, Geometries, Aesthetic Mappings | [55](#lesson-55), [56](#lesson-56)
Columns | [57](#lesson-57)
Scales: Continuous, Discrete | [58](#lesson-58)
Viridis Scale | [60](#lesson-60)
Limits | [59](#lesson-59)
Labels | [61](#lesson-61)
Points | [62](#lesson-62)
Jittering | [62](#lesson-62)
Lines | [63](#lesson-63)
[Short · R Markdown](https://cs50.harvard.edu/r/shorts/r_markdown/) | [64](#lesson-64)

### [Problem set 5](https://cs50.harvard.edu/r/psets/5/) · The Changing City

- [Parked Out By The Lake](https://cs50.harvard.edu/r/psets/5/parked/) → [53](#lesson-53), [55](#lesson-55), [57](#lesson-57), [65](#lesson-65). Read original public feedback text, clean and tokenize, compute word frequencies and make a ggplot. Supply no commercial lyrics.
- [Exploratory Data Analysis](https://cs50.harvard.edu/r/psets/5/eda/) → [59](#lesson-59), [61](#lesson-61), [62](#lesson-62), [63](#lesson-63), [64](#lesson-64), [66](#lesson-66). Choose a dataset, investigate an original question, justify visual encodings and export a reproducible visualization.png.

<a id="lesson-55"></a>

### 55 · The grammar of graphics

**What must a chart specify?**

`cs50r-grammar` · Concept · Chart canvas and notebook · Package · Requires [41](#lesson-41), [49](#lesson-49)

- **Try** — Assemble data, mappings and a geometry from cards.
- **Guide** — Trace a ggplot object before and after adding a layer.
- **Apply** — Produce a plot with specified data, geometry and variable bindings on a new table.
- **Review** — empty data · layer stack · plot never printed · traffic counts.

<a id="lesson-56"></a>

### 56 · Aesthetics and fixed properties

**Why did one colour create a legend?**

`cs50r-aesthetics` · Concept · Chart canvas and notebook · Package · Requires [55](#lesson-55)

- **Try** — Toggle a constant inside and outside aes.
- **Guide** — Separate set colours from mapped fill, colour, shape and grouping.
- **Apply** — Encode category and magnitude with correct mappings and an intentional constant.
- **Review** — one group · legend key · constant mapped · clinic queue.

<a id="lesson-57"></a>

### 57 · Counts and measured columns

**When does a bar count rows?**

`cs50r-bars` · Concept · Chart canvas and notebook · Package · Requires [50](#lesson-50), [56](#lesson-56)

- **Try** — Compare raw observations with summarized totals.
- **Guide** — Choose between geom_bar and geom_col and inspect stack versus dodge.
- **Apply** — Plot known district totals without recounting and verify the bar baseline.
- **Review** — zero total · computed heights · double aggregation · stock levels.

<a id="lesson-58"></a>

### 58 · Continuous and discrete scales

**Why does a numeric district ID yield a gradient?**

`cs50r-scales` · Concept · Chart canvas and notebook · Package · Requires [14](#lesson-14), [56](#lesson-56)

- **Try** — Toggle a field between factor and numeric.
- **Guide** — Connect scale type, breaks and labels to meaning.
- **Apply** — Repair a plot that confuses measured distance with an identifier.
- **Review** — one level · axis breaks · ordered codes · school classes.

<a id="lesson-59"></a>

### 59 · Limits and honest comparisons

**Can zooming change a computed result?**

`cs50r-limits` · Concept · Chart canvas and notebook · Package · Requires [57](#lesson-57), [58](#lesson-58)

- **Try** — Switch between clipping a view and dropping observations.
- **Guide** — Compare scale limits and coordinate zoom and inspect excluded rows.
- **Apply** — Produce comparable views that preserve the underlying data and explain any omitted range.
- **Review** — extreme point · range trace · misleading baseline · ticket sales.

<a id="lesson-60"></a>

### 60 · Accessible colour and Viridis

**Will readers see the categories without colour?**

`cs50r-palette` · Concept · Chart canvas and notebook · Package · Requires [58](#lesson-58)

- **Try** — Preview a chart in grayscale.
- **Guide** — Compare continuous and discrete Viridis scales including scale_fill_viridis_d with redundant cues.
- **Apply** — Make a chart distinguishable by labels or shape as well as colour and provide a text summary.
- **Review** — single colour · legend order · wrong scale type · map legend.

<a id="lesson-61"></a>

### 61 · Labels, themes and export

**What survives a small screen or printed report?**

`cs50r-labels` · Concept · Chart canvas and notebook · Hybrid · Requires [59](#lesson-59), [60](#lesson-60)

- **Try** — Resize a chart with an overlong title.
- **Guide** — Use labs, theme_classic and ggsave with explicit units, size and plot.
- **Apply** — Deliver a legible chart file, source note, units and an equivalent data table.
- **Review** — long labels · export size · wrong last plot · poster.

<a id="lesson-62"></a>

### 62 · Scatter plots and jitter

**Why are fewer marks visible than records?**

`cs50r-points` · Concept · Chart canvas and notebook · Package · Requires [56](#lesson-56), [58](#lesson-58)

- **Try** — Stack measurements at repeated coordinates.
- **Guide** — Compare geom_point and geom_jitter with size, opacity and a seed while retaining raw values.
- **Apply** — Reveal overlap in a discrete scatter plot and report the true count.
- **Review** — one point · overlap count · jitter as measurement · ratings.

<a id="lesson-63"></a>

### 63 · Time, ordering and gaps

**When should a line break?**

`cs50r-lines` · Concept · Chart canvas and notebook · Package · Requires [59](#lesson-59), [62](#lesson-62)

- **Try** — Join unsorted months across two districts.
- **Guide** — Check date types, group, linetype, linewidth and missing intervals with geom_line.
- **Apply** — Plot two independently grouped time series and explicitly show a missing month.
- **Review** — single date · line groups · connected gaps · weather series.

<a id="lesson-64"></a>

### 64 · R Markdown and reproducibility

**Can another analyst regenerate the figure?**

`cs50r-markdown` · Concept · Chart canvas and notebook · Hybrid · Requires [48](#lesson-48), [61](#lesson-61), [63](#lesson-63)

- **Try** — Read a report containing prose and a code chunk.
- **Guide** — Separate YAML, chunks, results and rendering dependencies.
- **Apply** — Write a short Rmd with relative paths, narrative and a chart and render in a clean local session.
- **Review** — missing file · chunk order · workspace dependency · weekly brief.

<a id="lesson-65"></a>

### 65 · Build The Changing City

**What words dominate residents’ comments?**

`cs50r-city` · Build · Chart canvas and notebook · Package · Requires [53](#lesson-53), [57](#lesson-57), [61](#lesson-61)

- **Try** — Inspect an original set of harbour feedback notes.
- **Guide** — Read text, standardize punctuation and case, tokenize, count and sort.
- **Apply** — Produce a frequency table and an accessible plot of recurring words with an explicit tie rule.
- **Review** — empty note · token tally · case duplication · library comments.

<a id="lesson-66"></a>

### 66 · Audit an exploratory chart

**Which finding can the evidence support?**

`cs50r-explore` · Audit · Chart canvas and notebook · Package · Requires [64](#lesson-64), [65](#lesson-65)

- **Try** — Choose a question from a new public or invented city dataset.
- **Guide** — Compare two candidate charts and look for an alternative explanation.
- **Apply** — Export a reproducible visualization.png and submit its script, data attribution, plain-language finding and one limitation using a second dataset.
- **Review** — small sample · chart comparison · causal leap · community brief.
<a id="unit-6"></a>

## Week 6 · Testing Programs · Quality Control Lab

[Official outline](https://cs50.harvard.edu/r/weeks/6/) · [Lecture notes](https://cs50.harvard.edu/r/notes/6/) · Reference strings, invoice examples and deliberately defective functions.

Official topic group | Studio lessons
--- | ---
Exceptions | [67](#lesson-67)
message, warning, stop | [68](#lesson-68)
Unit Tests | [69](#lesson-69)
testthat | [69](#lesson-69), [70](#lesson-70)
Floating-Point Imprecision | [71](#lesson-71)
Test-Driven Development | [72](#lesson-72)
Behavior-Driven Development | [73](#lesson-73)
Test Coverage | [74](#lesson-74)

### [Problem set 6](https://cs50.harvard.edu/r/psets/6/) · The Broken Calculator

- [Measure Twice](https://cs50.harvard.edu/r/psets/6/measure/) → [53](#lesson-53), [69](#lesson-69), [70](#lesson-70), [75](#lesson-75). Write at least four distinct named testthat tests for stringr length behaviour. Check a faulty alternative and distinguish string count from character count.
- [Can You Believe in Machines?](https://cs50.harvard.edu/r/psets/6/believe/) → [72](#lesson-72), [73](#lesson-73), [74](#lesson-74), [76](#lesson-76). Define a function contract and lock tests first. Harvard explicitly calls for an LLM implementation followed by revisions. The Hub uses a supplied independent candidate for free rehearsal. Complete the required LLM step separately for Harvard.

<a id="lesson-67"></a>

### 67 · Exceptions and diagnostic signals

**Which events allow a program to continue?**

`cs50r-conditions` · Concept · Test runner · Base R · Requires [31](#lesson-31)

- **Try** — Predict what runs after a diagnostic.
- **Guide** — Separate values, printed text, messages, warnings and errors in a trace.
- **Apply** — Classify a new run and identify which statements produced values before failure.
- **Review** — no signal · condition order · message as result · import log.

<a id="lesson-68"></a>

### 68 · Message, warning or stop

**When should a function refuse the request?**

`cs50r-signals` · Concept · Test runner · Base R · Requires [67](#lesson-67)

- **Try** — Switch an input among valid, recoverable and invalid states.
- **Guide** — Trace message, warning and stop and document the return contract.
- **Apply** — Write a validator that reports progress, warns on partial omissions and stops on impossible input.
- **Review** — all missing · signal class · warning swallowed · shipping weight.

<a id="lesson-69"></a>

### 69 · Unit tests and expectations

**What makes an expectation meaningful?**

`cs50r-unit` · Concept · Test runner · Package · Requires [41](#lesson-41), [68](#lesson-68)

- **Try** — Run a tiny expected-versus-actual comparison.
- **Guide** — Separate fixtures, action and assertions with testthat test_that and expect helpers.
- **Apply** — Write a passing normal case and show that the same test catches an incorrect implementation.
- **Review** — empty vector · assertion result · self-comparison · price helper.

<a id="lesson-70"></a>

### 70 · Testing boundaries and error paths

**What does the happy path miss?**

`cs50r-edges` · Concept · Test runner · Package · Requires [69](#lesson-69)

- **Try** — Swap in a function with a boundary defect.
- **Guide** — Compare expect_equal, expect_warning, expect_error and expect_no_error on boundary inputs.
- **Apply** — Reject implementations with an off-by-one, wrong type, missing warning or absent error.
- **Review** — one value · signal trace · wrong matcher · route helper.

<a id="lesson-71"></a>

### 71 · Floating-point imprecision and tolerance

**Why can equal-looking totals disagree?**

`cs50r-precision` · Concept · Test runner · Package · Requires [07](#lesson-07), [69](#lesson-69)

- **Try** — Compare printed decimals with exact equality.
- **Guide** — Explore near equality and choose a tolerance from units and scale.
- **Apply** — Accept benign round-off and reject a materially incorrect result near zero and at larger magnitudes.
- **Review** — near zero · error magnitude · oversized tolerance · exchange rate.

<a id="lesson-72"></a>

### 72 · Test-driven development

**How can a failing test guide a design?**

`cs50r-tdd` · Concept · Test runner · Package · Requires [70](#lesson-70), [71](#lesson-71)

- **Try** — Write an expectation before its function exists.
- **Guide** — Walk red, green and refactor stages with the same contract.
- **Apply** — Extend a fare function with a new discount starting from a failing boundary test.
- **Review** — zero discount · run sequence · testing after change · booking fee.

<a id="lesson-73"></a>

### 73 · Behaviour-driven development

**Can a stakeholder recognize the requirement in a test?**

`cs50r-bdd` · Concept · Test runner · Package · Requires [72](#lesson-72)

- **Try** — Translate a client story into examples.
- **Guide** — Express given, when and then with testthat describe and it using observable outcomes.
- **Apply** — Write named scenarios covering normal service and a rejected request without depending on internals.
- **Review** — unavailable route · scenario labels · implementation coupling · loan policy.

<a id="lesson-74"></a>

### 74 · Test coverage and blind spots

**Can all lines run while a defect survives?**

`cs50r-coverage` · Concept · Test runner · Hybrid · Requires [73](#lesson-73)

- **Try** — Inspect a precomputed coverage report.
- **Guide** — Compare branch execution with fault detection and identify an unasserted output.
- **Apply** — Add a targeted expectation that rejects a surviving incorrect implementation and state a remaining risk.
- **Review** — untaken branch · coverage map · green test illusion · parser.

<a id="lesson-75"></a>

### 75 · Build The Broken Calculator

**Does the calculator accept a valid reference code?**

`cs50r-calculator` · Build · Test runner · Package · Requires [53](#lesson-53), [70](#lesson-70), [74](#lesson-74)

- **Try** — Inspect single, empty, Unicode and missing strings.
- **Guide** — Use stringr str_length and organize testthat checks into distinct named behaviours.
- **Apply** — Write at least four separate tests for text lengths, then apply the same method to a money formatter.
- **Review** — empty string · character count · bytes versus characters · account labels.

<a id="lesson-76"></a>

### 76 · Audit an independently written function

**Will an unfamiliar implementation pass your specification?**

`cs50r-independent` · Audit · Test runner · Hybrid · Requires [72](#lesson-72), [75](#lesson-75)

- **Try** — Define a new small calculation with explicit units.
- **Guide** — Freeze tests before revealing a supplied independent implementation and record its defects.
- **Apply** — Compare candidate and corrected versions against unchanged cases, justify edits and document provenance.
- **Review** — boundary rate · test history · moving expectations · new supplier.
<a id="unit-7"></a>

## Week 7 · Packaging Programs · Package Workshop

[Official outline](https://cs50.harvard.edu/r/weeks/7/) · [Lecture notes](https://cs50.harvard.edu/r/notes/7/) · A small original greeting package with a private helper.

Official topic group | Studio lessons
--- | ---
Packages | [77](#lesson-77)
cowsay | [77](#lesson-77)
Source Code | [77](#lesson-77)
Package Structure: DESCRIPTION, NAMESPACE, man/, R/, tests/ | [78](#lesson-78)
Licensing | [78](#lesson-78)
Unit Testing | [81](#lesson-81)
devtools | [81](#lesson-81)
Writing Functions | [79](#lesson-79)
Documenting Functions | [80](#lesson-80)
Markup Languages | [80](#lesson-80)
Building Packages | [82](#lesson-82)
Installing Packages | [82](#lesson-82)
Distributing Packages | [82](#lesson-82)

Week 7 leads directly into the [final project](#unit-8). No separate seventh problem set is needed.

<a id="lesson-77"></a>

### 77 · Reading package source

**What lies behind a single library call?**

`cs50r-source` · Concept · Package tree · Hybrid · Requires [41](#lesson-41), [76](#lesson-76)

- **Try** — Trace a cowsay example from the official notes and inspect an original greeting package.
- **Guide** — Follow a public function into an internal helper and distinguish source from installed code.
- **Apply** — Explain an unfamiliar package’s public interface, dependency and returned value.
- **Review** — unexported helper · call graph · wrong version · chart library.

<a id="lesson-78"></a>

### 78 · Package structure and metadata

**What belongs in each folder?**

`cs50r-structure` · Concept · Package tree · Studio · Requires [77](#lesson-77)

- **Try** — Drag or select loose files into a virtual tree.
- **Guide** — Inspect DESCRIPTION, NAMESPACE, R, man, tests and conditional LICENSE files.
- **Apply** — Repair a package skeleton with missing fields, misplaced tests and a license mismatch.
- **Review** — no dependencies · tree path · license omission · new package.

<a id="lesson-79"></a>

### 79 · Functions and namespaces

**Which functions should users see?**

`cs50r-exports` · Concept · Package tree · Hybrid · Requires [30](#lesson-30), [78](#lesson-78)

- **Try** — Compare source availability with public exports.
- **Guide** — Write a public function and a private helper, trace forwarded arguments through ... and set NAMESPACE.
- **Apply** — Run a namespace check on a new package design and remove an accidental export.
- **Review** — internal only · symbol table · hidden dependency · report helper.

<a id="lesson-80"></a>

### 80 · Documentation and markup

**Can a new user run the example unaided?**

`cs50r-rd` · Concept · Package tree · Hybrid · Requires [79](#lesson-79)

- **Try** — Match an Rd page to its function signature.
- **Guide** — Connect name, description, usage, arguments, value and examples to actual behaviour.
- **Apply** — Author an Rd page with a working example and correct an argument mismatch.
- **Review** — no arguments · usage trace · stale example · formatter.

<a id="lesson-81"></a>

### 81 · Testing a package locally

**Why does the code work only in the author’s session?**

`cs50r-devtools` · Concept · Package tree · Local · Requires [74](#lesson-74), [80](#lesson-80)

- **Try** — Compare a clean-session failure with a loaded workspace.
- **Guide** — Use usethis::use_testthat, devtools::load_all, test and check on a local package and separate errors from notes.
- **Apply** — Fix an undeclared dependency and produce a rerun log from a clean session.
- **Review** — missing test file · check summary · global dependency · another machine.

<a id="lesson-82"></a>

### 82 · Build, install, update and share

**What can another analyst actually install?**

`cs50r-build` · Concept · Package tree · Local · Requires [81](#lesson-81)

- **Try** — Compare a source directory with a built archive.
- **Guide** — Build a source archive, install to a clean library, load, inspect version and rehearse a package update.
- **Apply** — Hand a versioned archive to a second session, run its example and record a distribution checklist.
- **Review** — old version · library paths · stale install · peer review.
<a id="unit-8"></a>

## Final Project · Research Portfolio

[Harvard final project specification](https://cs50.harvard.edu/r/project/) · Keep all personal details out of Hub drafts. Add identifying details privately to the official video.

| Official component | Milestones | Evidence to collect |
| --- | --- | --- |
| Substantive original package | 83–85 | State the beneficiary, explain the problem and provide three related functions. For a group of up to three, agree equal contributions and scale the scope accordingly. |
| Metadata, interface and licensing | 84, 85, 88 | Check DESCRIPTION for at least 100 characters and a Video field with the actual overview URL. List the intended public functions in NAMESPACE. Complete LICENSE where appropriate. |
| Implementation | 85 | At least three separate .R files under R/, with a package function in each. Exercise them individually and together. |
| Documentation | 86 | At least three .Rd files under man/, one per function. Verify name, description, usage, arguments, return value and examples against the implementation. |
| Tests | 87 | At least three .R test files in tests/ or a subfolder, each covering a function. Include ordinary inputs, boundaries and invalid cases. |
| Video | 88 | At most three minutes. Open with the project title, learner name, GitHub and edX usernames, city, country and recording date. Demonstrate the package and make the video accessible to reviewers. Harvard permits an unlisted video. A private link will block review. |
| Official handoff | 88 | Follow the current project page for its form and RStudio submission command, then visit the gradebook to check the result. Nothing is automatically sent by the Hub. |

For rehearsal, budget 20 seconds for the opening, 30 seconds for the user problem, 90 seconds for the three functions and 30 seconds for tests and limitations. That leaves 10 seconds under the cap. The timing breakdown and clean-install rehearsal are Hub recommendations.


<a id="lesson-83"></a>

### 83 · Research Portfolio · Define the package

**Which repeated task merits a package?**

`cs50r-proposal` · Project · Portfolio checklist · Hybrid · Requires [82](#lesson-82)

- **Try** — Compare a one-off calculation with reusable functionality.
- **Guide** — Specify audience, inputs, outputs, scope and success examples for three related functions.
- **Apply** — Submit an original proposal with a real use case, three contracts, sample inputs and contribution plan.
- **Review** — narrow scope · contract table · duplicate functions · new user.

<a id="lesson-84"></a>

### 84 · Prepare a project skeleton

**Could another user identify and load the project?**

`cs50r-skeleton` · Project · Portfolio checklist · Hybrid · Requires [83](#lesson-83)

- **Try** — Inspect a proposed project tree against the current brief.
- **Guide** — Choose package metadata, dependencies, license, exports and consistent paths.
- **Apply** — Create a project folder, draft a substantive DESCRIPTION and reserve the Video field for a real link.
- **Review** — no extra license · metadata fields · missing export · collaborator setup.

<a id="lesson-85"></a>

### 85 · Implement three functions

**Do all three contracts hold without hidden state?**

`cs50r-implement` · Project · Portfolio checklist · Hybrid · Requires [84](#lesson-84)

- **Try** — Run one normal input per function.
- **Guide** — Isolate each definition in a separate R file, verify guards and review exported names.
- **Apply** — Deliver three working functions in three files and demonstrate an end-to-end example on fresh inputs.
- **Review** — invalid input · function trace · shared global · second dataset.

<a id="lesson-86"></a>

### 86 · Write the user manual

**Can a peer reproduce the results from the manual?**

`cs50r-manual` · Project · Portfolio checklist · Hybrid · Requires [80](#lesson-80), [85](#lesson-85)

- **Try** — Give a peer one example without the script.
- **Guide** — Check all six required Rd components against the real signatures and results.
- **Apply** — Provide three matching manual pages in separate files with runnable examples and repair one ambiguity.
- **Review** — optional argument · manual mapping · stale default · peer question.

<a id="lesson-87"></a>

### 87 · Test, build and validate

**What evidence makes the package ready?**

`cs50r-quality` · Project · Portfolio checklist · Hybrid · Requires [81](#lesson-81), [86](#lesson-86)

- **Try** — Predict failures in an empty library.
- **Guide** — Give each function a dedicated test file and inspect normal, boundary and error paths.
- **Apply** — Deliver at least three test files, run checks, install the build and reproduce the examples in a clean session.
- **Review** — empty data · check log · untested branch · version update.

<a id="lesson-88"></a>

### 88 · Demonstrate and hand off

**Can another person understand, install and use the package?**

`cs50r-publish` · Project · Portfolio checklist · Hybrid · Requires [82](#lesson-82), [87](#lesson-87)

- **Try** — Audit a sample release against the project checklist.
- **Guide** — Prepare a timed demo, verify opening details, add the Video URL and rebuild.
- **Apply** — Export the complete package, evidence and demonstration checklist, then confirm the separate official submission steps.
- **Review** — over three minutes · archive contents · missing Video field · clean install.

## Shared framework handoff

Follow the [course guide](../COURSES.md) when implementation is authorized. Reserve `cs50r`, opening lesson `cs50r-console` and tool `sandbox`. Start as a draft and use the shared [lab builder](../../src/curriculum/lab.ts). Keep identical concept and lesson IDs and version 1 for the first playable definitions. Preserve the seven trial keys `try`, `guide`, `apply` and `review-1` through `review-4`. Resolve the CSV’s space-separated prerequisites against earlier IDs. Record versioned progress, hints and review history using existing framework APIs.

1. **Workspace.** Provide a code editor, console, environment inspector, dataset viewer, chart canvas, local dataset library, notebook, test runner and package tree. Switch panels on narrow screens and support keyboard navigation, selectable text, undo, reset and screen-reader equivalents for tables and charts. Offer the first prediction immediately, before downloading R.
2. **Practice and independence.** Three hint levels progress from a concept clue through a trace to a worked example. After a reveal, use a new case for independent evidence. Each audit lesson can open a private copy of the preceding build or an equivalent starter. Use a clean environment for validation, separate from exploratory console state.
3. **Assessment.** Compare object values, types, dimensions, names, factor levels, row order where specified, missingness, emitted conditions and file contents. Allow equivalent implementations. Use explicit tolerances, deterministic seeds and property checks for random outputs. Check charts via data and mappings with a human review of clarity and interpretation. Test the learner’s tests against working and deliberately faulty functions. Leave claim quality, originality and official submission status for human review.
4. **Continuity.** The guest backup retains a bounded script, lesson ID, dataset version, seed, selected pane and short notes. Keep large data, rendered plots and binary archives outside the shared draft. Open imported code as inert text. Offer separate local exports of scripts, public or synthetic fixtures, a README and a package skeleton. Warn before overwriting unsaved edits.
5. **Evidence.** Keep every row planned until authored. Track practice, verified execution, independently reproduced local work and learner observations separately. A recorded trace must carry a visible label. A runtime failure, missing dependency or interrupted download cannot count as an incorrect answer.

### Worked pilot · 28 · Audit the station recommendations

A station appears in both source files. The land log has peak values 80% and 100% and an off-peak value of 70%. The buoy log has a peak value of 60% and an off-peak value of 90%. Ask whether averaging the two peak source averages produces the same answer as pooling observations. The former gives 75% and the latter gives 80%. Make the intended unit of analysis explicit.

Show how keeping the source label exposes the weighting mistake. In Apply, change the station name, observation counts and time bands so the two correct time-band results differ. Test reordered inputs, a station found in only one file, an unknown station and a band with no valid values. Compare both labels and the rounded whole percentages. Never accept a hard-coded result. Declare the missing-data rule in the task.

### Suggested implementation order

- **Pilot** — 01, 05, 13, 28, 36, 53, 65, 75, 81 and 87. These cover input, parsing, multi-file tasks, functional programming, package loading, graphics, test execution and local handoff.
- **First expansion** — complete weeks 1–3 after establishing the execution boundary, backup compatibility and mobile behaviour.
- **Second expansion** — complete weeks 4–6 after validating package groups, chart accessibility and test isolation.
- **Finish** — deliver the native package kit and portfolio, verify each of the 15 problem mappings and check the project specification again.
- **Before release** — validate all 88 IDs, 616 activity definitions and six case handoffs. Exercise 176 individual desktop and phone journeys, both complete guest paths, offline recovery, export, restoration and course withdrawal. Compare the existing 520 lessons and 3,708 activities to their pre-registration snapshot. Run the registration proof and repository verification. Test the native kit on a clean machine before marking it verified.
