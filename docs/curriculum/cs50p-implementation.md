# CS50P lesson map

30 December 2026 · [Expansion plan](cs50p.md) · [Coverage](../../COVERAGE.md#cs50p) · [Authoring guide](../COURSES.md#expand-an-existing-course)

**80 lessons, 262 lesson steps and 320 reviews.** The original 21 lessons retain their identifiers and versions. The 59 additions include ten weekly builds and five checkpoints after the original project rehearsal. Each new lesson has two recorded explorations, an independent Python challenge, a boundary case, a different representation, a diagnosis and repair, and a new use of the idea.

## Try the course

- Start at [the ferry](http://127.0.0.1:5173/#/cs50p) or go straight to [loops](http://127.0.0.1:5173/#/learn/p-countdown). At the [garden survey](http://127.0.0.1:5173/#/learn/p-garden), write a tally from scratch. Try empty plots and a species that appears twice. Explain when the loops stop.
- At the [return desk](http://127.0.0.1:5173/#/learn/p-returns-desk), test the last valid day, a late return and a negative age. Two correct versions should pass. The feedback identifies any faulty behaviour that escaped.
- Use [the project workshop](http://127.0.0.1:5173/#/cs50p/workshop/project) across visits. The checklist records your own assessment. Local checks compare one example and run your tests, then look for a top-level main and three helpers with corresponding tests. They cannot judge originality, test quality or usefulness.

The links use the default development server. Solved lesson copies open in the Python workshop. Existing workshop edits take priority over a new solution. Keep invented data in the examples. The project ZIP includes the two Python files, sample input, handover text, expected output and dependencies. The remaining planning fields, review ticks and project notes stay out of the ZIP. A full backup includes private drafts.

## Weekly lessons

The numbers below match the proposals within each section of the plan. The first line of each section gives its complete sequence, including the original lessons. The named challenges use local Python 3.12. The recorded cases use the reference interpreter. All exercises and examples are original Hub material.

### Week 0 · Functions and variables

`p-variables` → `p-run` → `p-dialogue` → `p-tidy` → `p-precision` → `p-functions` → `p-defaults` → `p-packets`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [From file to output](../../src/curriculum/cs50p/practice/functions.ts) | Which part of a saved line appears on screen? | Write a program in project.py that prints Tools ready on one line and Dock 4 on the next. Run it. Remove a closing parenthesis, find the SyntaxError, then repair and check. |
| 2 | [Plan a conversation](../../src/curriculum/cs50p/practice/functions.ts) | Which answer goes into which name? | Start with a # comment describing the plan. Read a place, then a time with input() and no prompts. Print the time followed by the place, separated by one space. |
| 3 | [Text in a template](../../src/curriculum/cs50p/practice/functions.ts) | Can stripping the ends also fix spaces in the middle? | Define badge(name) with def badge(name): and an indented return line. Strip outside spaces, uppercase the name and return a greeting such as Hi SAM! Keep internal spaces and punctuation. |
| 4 | [Keep precision until display](../../src/curriculum/cs50p/practice/functions.ts) | When should a calculation lose digits? | Write def portion(total, parts, used): with an indented return line. Return the cost of used portions as text with exactly two decimals. Divide total by positive parts, then multiply by used. |
| 5 | [One helper, two calls](../../src/curriculum/cs50p/practice/functions.ts) | What does the caller receive if you only print? | Write caption(text, mark="!") returning the text with the mark appended. A caller may supply an empty mark. Call it twice and compare both results. |
| 6 | [Build a seed packet label](../../src/curriculum/cs50p/practice/functions.ts) | How can a single helper label different batches? | Write packet(crop, mass, count). Trim outer spaces, title-case each word, and return a label like Red Bean \| 2.50 g with mass per packet to two decimals. The packet count is positive. |

### Week 1 · Conditionals

`p-conditions` → `p-command` → `p-dispatch` → `p-logic` → `p-threshold` → `p-room`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Read a short instruction](../../src/curriculum/cs50p/practice/conditions.ts) | How do spaces change the parts of a command? | Write command(line) for two whitespace-separated words. Return a pair (lowercase verb, integer step). A step may be negative. |
| 2 | [Exact commands and ordered rules](../../src/curriculum/cs50p/practice/conditions.ts) | What happens when no named command matches? | Write delta(command, amount). Use match or if. Return amount for "add", its negative for "take", and None for unknown commands. Amounts are nonnegative. |
| 3 | [Pin down the boundary](../../src/curriculum/cs50p/practice/conditions.ts) | Which three nearby cases tell you whether equality belongs? | Write fits(size, limit). Return a Boolean for a positive group within the limit. Generate three examples around the limit and try a group of zero. |
| 4 | [Build a rehearsal selector](../../src/curriculum/cs50p/practice/conditions.ts) | Which rule wins if the room is closed and the group is too large? | Write room(kind, size, closed). Return "closed" for any closure. Otherwise "keys" seats 4 in "Blue", "drums" seats 2 in "Gold". Unknown kinds return "unknown". Return "large" if a positive group exceeds capacity. |

### Week 2 · Loops

`p-countdown` → `p-choose-loop` → `p-steps` → `p-loops` → `p-transitions` → `p-stream` → `p-aliases` → `p-collections` → `p-rows` → `p-garden`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [A loop that stops](../../src/curriculum/cs50p/practice/loops.ts) | Which change brings a while loop closer to stopping? | Write trips(crates, capacity). Return how many trips carry all crates. Each trip takes up to capacity crates. Both are whole numbers and capacity is positive. Try a while loop. |
| 2 | [One turn per item](../../src/curriculum/cs50p/practice/loops.ts) | Do you know the items in advance or only the stopping rule? | Write flags(colors). Return a string joining the first letter of each nonempty color in order. Skip empty strings. Try a for loop. |
| 3 | [Ranges in both directions](../../src/curriculum/cs50p/practice/loops.ts) | How can a range land exactly on a target? | Write floors(start, end). Return every integer floor visited, including both endpoints, up or down. |
| 4 | [Remember the previous signal](../../src/curriculum/cs50p/practice/loops.ts) | Can a legal character make an illegal pair? | Write safe(path) for a string of L and R commands. Return False if L immediately follows R anywhere. Otherwise return True, even on an empty path. |
| 5 | [Skip or stop](../../src/curriculum/cs50p/practice/loops.ts) | What happens to readings after a bad one? | Write steps(readings). Ignore negative numbers and sum all others until None. Zero is a reading, not the end. |
| 6 | [Two names or two lists](../../src/curriculum/cs50p/practice/loops.ts) | Will an edit through one name appear under the other? | Write add_item(order, item). Return a new list ending with item. Leave the input list unchanged, even if it was empty. |
| 7 | [One subtotal per row](../../src/curriculum/cs50p/practice/loops.ts) | Where should a subtotal return to zero? | Write bright(rows). Return a list counting readings above 5 in each row, including empty rows. |
| 8 | [Build a garden survey](../../src/curriculum/cs50p/practice/loops.ts) | Can one tally survive a change of plot order? | Write survey(plots) from scratch. Each plot is a list of plant names. Strip outside spaces, ignore blanks and return a dictionary of counts across all plots. Keep the original case. Why does your loop stop? |

### Week 3 · Exceptions

`p-diagnose` → `p-exceptions` → `p-narrow` → `p-retry` → `p-end-input` → `p-rain`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Read the last line first](../../src/curriculum/cs50p/practice/exceptions.ts) | Did the program fail to parse, find a name or convert a value? | Write locate(line, error). For SyntaxError return "syntax", for NameError "name", and for ValueError "value", followed by a space and the line number. Read the last traceback entry for the failing line. |
| 2 | [Protect one operation](../../src/curriculum/cs50p/practice/exceptions.ts) | What if a later step also raises ValueError? | Write send(text, save). Convert text to an integer. Return None on a bad conversion. Otherwise call save(number) and return its result. Let errors raised by save reach the caller. |
| 3 | [Blank, invalid or finished](../../src/curriculum/cs50p/practice/exceptions.ts) | Is a blank line the same as running out of lines? | Write read_one() to call input() once. Return "end" for EOF, "blank" for whitespace or an empty line, "bad" for other non-integers, and the integer otherwise. |
| 4 | [Build a rainfall log](../../src/curriculum/cs50p/practice/exceptions.ts) | How do you distinguish no valid observations from a dry day? | Write rainfall() to read decimal lines with input() until EOF. Skip blanks. Count negative or unparseable lines as invalid. Return (total, invalid_count), using None for the total if there are no valid readings. Inputs are ordinary finite measurements. |

### Week 4 · Libraries

`p-modules` → `p-imports` → `p-samples` → `p-argv` → `p-packages` → `p-libraries` → `p-reply` → `p-sky`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [An import without a prompt](../../src/curriculum/cs50p/practice/libraries.ts) | What runs when another file imports your program? | In project.py define double(n) returning twice n. When run directly, read one integer and print its double. An import from test_project.py must be silent and read nothing. |
| 2 | [Test a random draw](../../src/curriculum/cs50p/practice/libraries.ts) | How can two different draws both be correct? | Write pick(values) for at least three distinct integers. Return (median of all values, list of three randomly sampled values without replacement). Use statistics and random. The checks accept any valid draw. |
| 3 | [Command arguments and exit status](../../src/curriculum/cs50p/practice/libraries.ts) | Does the argument list include the program name? | Write parse(argv) including the program name. Exactly one nonblank argument returns (0, stripped argument). Missing, blank or extra arguments return (2, "usage"). Do not exit the interpreter. |
| 4 | [Install name or import name](../../src/curriculum/cs50p/practice/libraries.ts) | Which name belongs in a dependency list? | Write dependency(message, manifest). Given a message like No module named 'PIL.Image' and a dictionary from import root to package name, return the package for the root or None. No packages are installed here. |
| 5 | [A failed request or bad data](../../src/curriculum/cs50p/practice/libraries.ts) | What can you conclude when no response arrives? | Write seats(reply). Return "offline" for None or a status other than 200. With status 200, return a nonnegative integer from seats, otherwise "invalid". Reject Booleans. |
| 6 | [Build an observatory display](../../src/curriculum/cs50p/practice/libraries.ts) | How can the display keep working when a report is reordered? | Write sky(place, reply). A supplied reply has status and an optional cloud dictionary mapping names to percentages. Return "offline" for None or non-200 status, "missing" for absent or null data, otherwise a label like Bay 0%. No network is used. |

### Week 5 · Unit tests

`p-pure` → `p-assertions` → `p-partitions` → `p-tests` → `p-raises` → `p-discovery` → `p-returns-desk`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [A calculation you can test](../../src/curriculum/cs50p/practice/testing.ts) | Can a test run the calculation without answering a prompt? | Refactor the rehearsal selector. Write available(size, closed) returning a Boolean for 1–4 people when open. Do not read input or print inside the helper. |
| 2 | [Cases that separate behaviours](../../src/curriculum/cs50p/practice/testing.ts) | Can the wrong type still compare equal? | Import admitted(age) from project. Write tests requiring a Boolean that becomes True at age 12. Include the last excluded and first included ages. |
| 3 | [Prove an error is raised](../../src/curriculum/cs50p/practice/testing.ts) | Would the test still pass if the function returned normally? | Test quantity(n) from project. Nonnegative integers pass through. A negative must raise ValueError, and another exception class must fail the test. |
| 4 | [Find the missing test](../../src/curriculum/cs50p/practice/testing.ts) | Did a test fail or did the runner find none? | Write report(found, failed) for the simple runner. Return "none" if no tests were found, "failed" if any failed and "passed" otherwise. External exercise after download: run python -m pytest -q on your computer and compare collection with an assertion failure. |
| 5 | [Build a return desk test suite](../../src/curriculum/cs50p/practice/testing.ts) | Which faulty return policies can your tests expose? | Import allowed(days) from project. Write plain Python tests. Returns are allowed through day 14 inclusive, refused later and invalid before day zero. Negative ages must raise ValueError. |

### Week 6 · File I/O

`p-files` → `p-count-lines` → `p-sort-key` → `p-csv` → `p-roundtrip` → `p-pixels` → `p-ledger`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Count meaningful lines](../../src/curriculum/cs50p/practice/files.ts) | Does a line of spaces count as a record? | Write count_lines(path). Return the number of nonblank lines in a text file. Ignore whitespace-only lines. Return None for a missing file. |
| 2 | [Sort numbers stored as text](../../src/curriculum/cs50p/practice/files.ts) | Why does 10 come before 2 in a text sort? | Write by_rank(rows). Each pair contains a name and a numeric rank string. Return names from smallest rank to largest, keeping arrival order for ties. |
| 3 | [Write and reopen a CSV](../../src/curriculum/cs50p/practice/files.ts) | How can you tell whether a comma survived as part of a name? | Write save(rows) for a list of dictionaries with string fields name and id. Write labels.csv with columns id,name in that order. Read it back and return the parsed list. Preserve the input. |
| 4 | [Pixels and raw bytes](../../src/curriculum/cs50p/practice/files.ts) | How many bytes does a cropped row keep? | Write crop(rgb, left, right) for one row of raw RGB bytes. Return bytes for pixels from left up to but excluding right. Positions are valid. External stretch with Pillow: draw your own image and compare Image.crop with this row. |
| 5 | [Build an equipment ledger](../../src/curriculum/cs50p/practice/files.ts) | How do you make a sorted repair file without altering the inspection log? | Write ledger() to read inspections.csv with fields item, status, priority in any order. Write repairs.csv with columns item,priority. Keep only fix rows sorted by increasing numeric priority, preserving ties. Retain original text and leave the source unchanged. |

### Week 7 · Regular expressions

`p-regex` → `p-full-field` → `p-groups` → `p-captures` → `p-validators` → `p-shelf`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [A whole field or a fragment](../../src/curriculum/cs50p/practice/patterns.ts) | Can a match inside a sentence certify the entire field? | Write valid(code) accepting exactly two uppercase ASCII letters, a hyphen and three ASCII digits. Return a Boolean. Try both valid examples and counterexamples. |
| 2 | [Shape and meaning](../../src/curriculum/cs50p/practice/patterns.ts) | Could 29:90 look like a time but fail as a value? | Write clock(text). Return (hour, minute) as integers for exactly HH:MM using ASCII digits, hours 00–23 and minutes 00–59. Otherwise return None. |
| 3 | [Choose a validator](../../src/curriculum/cs50p/practice/patterns.ts) | Which layer knows that a date really exists? | Write audit(text) returning three Booleans in a tuple. Check for two hyphens, then exact ASCII YYYY-MM-DD shape, then whether that shaped date exists using datetime.date. The editor runs the library locally. |
| 4 | [Build a shelf-label reader](../../src/curriculum/cs50p/practice/patterns.ts) | How can you preserve a leading zero while checking the shelf number? | Write label(text) for one uppercase ASCII aisle letter and two digits 01–16. Return the unchanged label or None. Also write scan(note) returning all valid whole labels in order, separated from words by whitespace or punctuation. |

### Week 8 · Object-oriented programming

`p-reservation` → `p-objects` → `p-construct` → `p-properties` → `p-invariant` → `p-factory` → `p-lengths` → `p-calendar`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Choose a representation](../../src/curriculum/cs50p/practice/objects.ts) | What should stay fixed when a booking changes? | Write reserve(name, seats) returning a dictionary with keys name and seats. Write snapshot(record) returning the tuple (name, seats). Updating the record later must leave the snapshot intact. |
| 2 | [A readable instance](../../src/curriculum/cs50p/practice/objects.ts) | Can changing one ticket change the other? | Write Ticket(name, seat) with editable name and seat attributes. str(ticket) must read like Ada #7 and reflect later edits. Two tickets stay independent. |
| 3 | [Keep the last valid value](../../src/curriculum/cs50p/practice/objects.ts) | What survives a rejected update? | Write class Group(size). The size property accepts integers 1–6. Raise ValueError for any other value at creation or assignment. A rejection must preserve the old size. |
| 4 | [Which method owns the job?](../../src/curriculum/cs50p/practice/objects.ts) | Can a factory preserve the subclass that called it? | Write class Tag(text) storing text as .text. Define clean(s) usable without an instance to trim and uppercase, and a factory from_line(s) returning a cleaned Tag or the calling subclass. |
| 5 | [A method and an operator](../../src/curriculum/cs50p/practice/objects.ts) | When should addition create a new object? | Write Length(cm) storing .cm. Both a.plus(b) and a + b must return a new Length without changing either operand. External stretch: use a PDF library class on your computer to make an original measurement card. |
| 6 | [Build a rehearsal calendar](../../src/curriculum/cs50p/practice/objects.ts) | Does a slot starting exactly at closing time overlap? | Write Room() with book(start, end) for integer times. Return False for a nonpositive duration or overlap. Return True and save an accepted slot. Allow touching endpoints. A failed call leaves every schedule intact. |

### Week 9 · Scope, tools and iteration

`p-scope` → `p-annotations` → `p-options` → `p-unpack` → `p-comprehensions` → `p-generators` → `p-lazy` → `p-trail`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Replace global state](../../src/curriculum/cs50p/practice/tools.ts) | Does a second call depend on who called the function first? | Write count(readings, limit) returning how many values meet or exceed limit. Replace any global counter with a local value. Repeated calls must be independent. |
| 2 | [Hints and runtime behaviour](../../src/curriculum/cs50p/practice/tools.ts) | Will Python enforce a type hint by itself? | Write double(n) with an int parameter annotation, int return annotation and a short docstring. Return n + n. Test an integer. Outside the Hub, compare a type checker warning for a string with a runtime error from adding incompatible types. |
| 3 | [Default options and help](../../src/curriculum/cs50p/practice/tools.ts) | What happens when a caller omits an option? | Write options(args) with argparse and an explicit list. Return the integer value of --rows, default 3. Return "help" for --help and "invalid" for an unknown option or bad number. Catch SystemExit instead of closing the runner. |
| 4 | [Unpack a call](../../src/curriculum/cs50p/practice/tools.ts) | Can two arguments claim the same parameter? | Write deliver(args, kwargs). Call an inner function tag(name, n=1) that repeats name n times. Unpack args and kwargs. Return "bad" for missing, extra or duplicate arguments. |
| 5 | [Measure how far you read](../../src/curriculum/cs50p/practice/tools.ts) | How much input must you read to produce just the first result? | Write first(source). Return the first even number or None. Leave the iterator positioned immediately after the match. Compare a loop, a list comprehension and a generator expression. |
| 6 | [Build a trail counter](../../src/curriculum/cs50p/practice/tools.ts) | When is it already too late to stop reading? | Write trail(source, n). From a one-pass iterator of integers and None, return the first n nonnegative readings in order. Stop immediately, even if n is zero. For a short stream return what exists. n is nonnegative. |

### Final project

`p-project` → `p-capstone-scope` → `p-capstone-design` → `p-capstone-build` → `p-capstone-revise` → `p-capstone-handoff`

| Plan | New lesson | Question | Independent task |
| --- | --- | --- | --- |
| 1 | [Scope one useful exchange](../../src/curriculum/cs50p/practice/capstone.ts) | What would a volunteer need to decide after reading one line? | A seed-swap volunteer needs a count for one crop. Write request(crop, n). Return "check" for blank names or nonpositive integer counts, otherwise return the trimmed name and count as a pair. Then write your own brief in the project checklist. |
| 2 | [Three jobs, three helpers](../../src/curriculum/cs50p/practice/capstone.ts) | Which helper can you test without a terminal? | Write clean(name) to strip and lowercase a crop, left(total,taken) to return a remaining count floored at zero, and display(crop,n) returning text like pea: 3. In your own design record a sample call for each helper. |
| 3 | [Connect the first working path](../../src/curriculum/cs50p/practice/capstone.ts) | Can someone import your program without answering it? | Write main() from scratch. Read one line containing a crop word and an integer. Print its lowercase name, a space and the count plus one. Run main only when project.py runs directly. Try a second crop in your own project. |
| 4 | [Catch a regression](../../src/curriculum/cs50p/practice/capstone.ts) | Could one fix break an earlier example? | Write test_clean, test_left and test_display for the seed swap. Check trimming and lowercase, a count floored at zero, and exact punctuation. After the checks, record one change from trying another scenario in your project. |
| 5 | [Hand over a reproducible example](../../src/curriculum/cs50p/practice/capstone.ts) | Can a second person reproduce the output from your instructions? | Write demo(crop,n) returning three lines joined by newlines. First python project.py, then the input crop and count, then the expected lowercase crop and count plus one. Use single spaces. In the workshop export both files and try an unseen input. |

## Optional work outside the Hub

The supplied reports use local data. Import and package examples do not install software. Run pytest in a separate environment. Use an original image for a Pillow crop or make an original PDF for the optional library tasks. Static type checking, third-party packages, a live service and any formal submission belong in a separate environment. See the [official project instructions](https://cs50.harvard.edu/python/project/) for submission details. Hub progress confers no Harvard credit.
