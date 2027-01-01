# CS Learn Hub

Learn computer science by making predictions, running experiments and fixing mistakes. The [live site](https://cslearnhub.vercel.app/) offers **784 free lessons across nine courses**. No signup required.

All nine courses are included in this repository. [Run them locally](#start-locally) or try a lesson below.

[Open CS Learn Hub](https://cslearnhub.vercel.app/) · [Try a practice question](https://cslearnhub.vercel.app/practice/) · [Find a first contribution](https://github.com/lyshuen/cs-learn-hub/contribute) · [Build your own site](docs/DISCOVERY.md)

**Does Python print 8?** Predict the last number in `for i in range(2, 8, 2): print(i)`. [Check your prediction](https://cslearnhub.vercel.app/practice/python-range/) and try changing the direction of the loop.

## Choose a course

| Course | Lessons | What you’ll build or investigate |
| --- | ---: | --- |
| [CS50x](https://cslearnhub.vercel.app/#/home) | 110 | Send a signal with four switches and design a two-button machine |
| [Python](https://cslearnhub.vercel.app/#/cs50p) | 80 | Predict program output, test your code and build a Python project |
| [SQL](https://cslearnhub.vercel.app/#/cs50sql) | 62 | Track a missing atlas and design a SQLite database |
| [Web](https://cslearnhub.vercel.app/#/cs50w) | 88 | Respond to client briefs and build a web app |
| [AI](https://cslearnhub.vercel.app/#/cs50ai) | 96 | Route a ferry and investigate prediction errors |
| [Cybersecurity](https://cslearnhub.vercel.app/#/cs50cyber) | 84 | Investigate service failures and prepare an incident briefing |
| [R](https://cslearnhub.vercel.app/#/cs50r) | 88 | Visualize a changing city and prepare an R package |
| [Scratch](https://cslearnhub.vercel.app/#/cs50s) | 80 | Animate sprites and direct an interactive story |
| [2D games](https://cslearnhub.vercel.app/#/cs502d) | 96 | Experiment with Lua and build a game |

The [coverage register](COVERAGE.md) maps every lesson to its learning goal. See the [curriculum guide](docs/curriculum/README.md) and [verification notes](PROGRESS.md). This independent project has no Harvard affiliation and awards no course credit.

## Licensing

The software is open source under [MIT](LICENSE). The [lessons and teaching artwork](CONTENT-LICENSE.md) use [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). We adapted topics from nine courses by the CS50 team at Harvard University. See [credits and third-party terms](docs/SOURCES.md).

## Start locally

Use Node.js 22.13 or newer and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the local address that Vite prints, normally [127.0.0.1:5173](http://127.0.0.1:5173/). The app runs in the browser. You can start without API keys or a local compiler. Running Scratch projects requires a connection to jsDelivr. Keep the same browser profile, host and port to return to local work. For a separate production preview, run `npm run build` and then `npm run preview`.

## Run a beginner playtest

After `npm ci`, run `npm run playtest`. This checks and builds the app, then serves it on [127.0.0.1:4173](http://127.0.0.1:4173/) on this computer. Keep the terminal open. Stop it with Control-C before running the verification suites in the same folder. Use a fresh browser profile for each new participant and the same profile for a return visit. The [facilitator guide](docs/PLAYTEST.md) includes a short setup check, a neutral invitation and a blank observation form. Keep the examples below out of sight until the learner has made their own choices.

The [printable kit](docs/PLAYTEST-SHEET.pdf) separates private observation notes from three cut-apart puzzles. It contains no answer key or recorded results.

## Try it

The first visit opens CS50x. Light 8 and 4, send the signal and use the boat's reply to find the missing switch. Or select CS50P in the header and try changing the ferry name. In the first Python lesson, compare printing a variable with printing its name in quotes. Solve an exercise and choose **Edit in Python workshop** to try a variation.

| To do this | Open |
| --- | --- |
| Browse all subjects and filter by level | [Hub home](http://127.0.0.1:5173/#/hub) · [Courses](http://127.0.0.1:5173/#/courses) |
| Follow a suggested sequence toward a goal | [Roadmaps](http://127.0.0.1:5173/#/roadmaps) |
| Find local drafts, upcoming reviews and projects | [My learning](http://127.0.0.1:5173/#/dashboard) |
| Resume a CS50x lesson or see why one is suggested | [CS50x overview](http://127.0.0.1:5173/#/home) |
| Animate a sprite or rehearse your own project | [CS50 Scratch](http://127.0.0.1:5173/#/cs50s) · [Creative Coding Studio](http://127.0.0.1:5173/#/cs50s/tools/studio) |
| Debug a game or design a level | [CS50 2D](http://127.0.0.1:5173/#/cs502d) · [Game Development Studio](http://127.0.0.1:5173/#/cs502d/tools/studio) |
| Meet your first web client, experiment with a page or trace an app request | [Web Studio](http://127.0.0.1:5173/#/cs50w) · [Studio portfolio](http://127.0.0.1:5173/#/cs50w/tools/portfolio) · [Project workshop and local lab](http://127.0.0.1:5173/#/cs50w/tools/workshop) |
| Practice joins and design an original case | [Duplicate inspections](http://127.0.0.1:5173/#/learn/cs50sql-totals) · [Case database](http://127.0.0.1:5173/#/cs50sql/tools/casebook) |
| Open the missing book case or experiment with a script | [SQL Detective](http://127.0.0.1:5173/#/cs50sql) · [Detective notebook](http://127.0.0.1:5173/#/cs50sql/tools/desk) |
| Start Python or see the weekly outline | [CS50P](http://127.0.0.1:5173/#/cs50p) |
| Write Python from an empty editor | [Garden survey](http://127.0.0.1:5173/#/learn/p-garden) · [Test a return policy](http://127.0.0.1:5173/#/learn/p-returns-desk) · [Trail counter](http://127.0.0.1:5173/#/learn/p-trail) |
| Find a Python topic or return to a past attempt | [Explore CS50P](http://127.0.0.1:5173/#/cs50p/explore) · [Review CS50P](http://127.0.0.1:5173/#/cs50p/review) |
| Write, test and download Python files | [Python workshop](http://127.0.0.1:5173/#/cs50p/workshop) · [Final project](http://127.0.0.1:5173/#/cs50p/workshop/project) |
| Search by idea, choose a subject or try a surprise question | [Explore](http://127.0.0.1:5173/#/explore) |
| Compare a mistake with its correction, change a copy of earlier work or try a new problem | [Review](http://127.0.0.1:5173/#/review) |
| Draw a 5 × 5 picture that fits in five characters | [Pixel postcard](http://127.0.0.1:5173/#/lab) |
| Name a ferry and compare the bytes behind two identical-looking signs | [Inside a letter](http://127.0.0.1:5173/#/letters) |
| Test a C expression at every square and inspect the steps | [Draw with code](http://127.0.0.1:5173/#/patterns) |
| Create, test, remix and download a playable project | [Pocket studio](http://127.0.0.1:5173/#/studio) |
| Understand what is saved, download a copy, restore or clear it | [My data](http://127.0.0.1:5173/#/data) |
| See the limits of simulations and the original sources | [About and credits](http://127.0.0.1:5173/#/about) |

The links use the default local address. Use the same path after your own local address if it differs. The course switcher preserves each course’s lessons, recommendations and review history. Anyone with the same browser profile can see the guest record. Use invented data. A single backup includes attempts, drafts, notes and projects for all courses. A warning explains if a change stays only in the current tab. Restore and clear affect all courses after confirmation.

In SQL Detective, use **Run SQL** to experiment and **Check evidence** or **Check work** to record an attempt. SQLite loads on demand and runs in a browser worker. Each run starts with fresh data. The notebook keeps a script, personal notes and the clues from completed lessons. Practice file downloads include the sample tables and your SQL. Use **Case database** to build a schema, compare two reports and reopen your exported ZIP. Save a backup from My data to keep your notes, project, private review and progress together.

In Game Development Studio, choose a lesson starter and try **Run Lua**. Compare the result with the recorded examples, then change a scene setting and choose **Run LÖVE**. Use Step to inspect one frame. Download edited game source as a .love archive for native LÖVE 11.5. See [execution and limits](docs/curriculum/cs502d-runtime.md).

In Creative Coding Studio, edit a starter and predict which sprite will move. **Run Scratch** loads the Scratch engine from jsDelivr in an isolated browser frame. Lesson checks and block editing work without that download. Use the [Scratch editor](https://scratch.mit.edu/projects/editor/) for the complete block library and test your own work there before following the [official project instructions](https://cs50.harvard.edu/scratch/projects/). Hub progress and Harvard submissions are separate.

In Web Studio, use **Compare** to see a phone and desktop side by side. **Run script**, **Run samples** and **Run SQL** let you experiment before **Check work** records a result. In **Studio portfolio**, revisit a client project, start in the front-end playground or open **My own app**. Try a search and step through the request to see the Python value, SQLite rows and page update. A ZIP contains one project. A My data backup preserves all projects and progress. Review code before running downloaded files outside the studio.

Each of the 80 CS50P lessons includes an optional code prediction, feedback on mistakes and an independent practice brief. CS50P combines recorded traces with real Python programs. **Run examples** lets you try code without recording an attempt. Use **Check work** for the challenge. Choose **Edit your solution** to take an independent copy into the Python workshop. The final project checklist keeps practice checks and personal review separate. The ZIP export includes both files, example input, expected output, instructions and dependencies. Inspect those files before sharing.

The Python workshop loads its own copy of CPython 3.12 on the first run (about 25 MiB before compression). It runs locally, with a fresh memory-only folder, a four-second limit and a subset of the standard library. Supply one line per `input()` call. **Run tests** calls ordinary zero-argument `test_` functions that check results with `assert`. A **Show line** button jumps to the failing statement when a traceback points to either file. You can download the two files separately. For third-party packages and official project submissions, use an external Python environment and follow the [official requirements](https://cs50.harvard.edu/python/project/).

Once the opening page has loaded, the first six lessons, the pixel postcard, backup download and clearing work are available even if the rest of the course cannot load. A returning learner can resume an available foundation lesson or review while waiting. Keep the tab open while working offline. Download a copy before reloading if saving is unavailable. Restoring a backup and reviewing evidence need the full course.

## Verify changes

Install Chromium with `npx playwright install chromium` or use an installed Google Chrome. Run `npm run check` for lint, behaviour tests, type checks, catalogue and credit validation, a production build and desktop and phone browser tests. Missing compilers or reference interpreters can cause reported skips in this smaller run.

For the complete check, set up a C17 compiler, Python 3 and the [Flask fixture](docs/TESTING.md). Install the additional browsers with `npx playwright install webkit firefox`. Then run `npm run verify`. It checks for the reference tools, runs the smaller suite, walks every lesson and review, tests enlarged text, scans accessibility and repeats browser journeys in WebKit and Firefox. Use the [testing guide](docs/TESTING.md) for platform-specific setup and individual commands. The checks use temporary browser contexts.

## Contribute

Browse [open starter tasks](https://github.com/lyshuen/cs-learn-hub/contribute) and read the [contributing guide](CONTRIBUTING.md). You can improve a single hint, test a lesson with a keyboard or build a new course. If a question confused you, tell us [which answer you expected and why](https://github.com/lyshuen/cs-learn-hub/issues/new). Use a public lesson link and invented examples. Keep learner backups private.

Run `npm run course:new -- circuits "Circuit Lab"` to create a working draft in `src/courses/circuits/`. The [course folder guide](docs/COURSES.md) covers customization and publishing. The starter uses [Lamp Lab](examples/courses/signals-demo). Add `--plugin` for [Boundary Lab](examples/courses/boundaries) with a custom editor, instant checks, Python grading and an independent workshop. Both start as drafts. Run `npm run courses:proof` to try the registration and withdrawal workflow in a disposable copy.

Follow the [worked example and author guide](docs/AUTHORING.md). Open the [two-lamp challenge in preview](http://127.0.0.1:5173/#/author/bits/battery) to inspect a task without changing the guest record. Use `npm run coverage` to regenerate the register after a curriculum change. Commit the register with the activity, checks and evidence.

The [design notes](docs/DESIGN.md) explain the first interaction. The [voluntary playtest](docs/PLAYTEST.md) separates enjoyment, transfer and later recall. [Sources and rights](docs/SOURCES.md) distinguish application code, original teaching material and third-party terms. A [historical comparison with MIT 6.0001](docs/NEXT-COURSE.md) records earlier planning.
