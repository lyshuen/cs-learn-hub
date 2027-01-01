# CS50R · Data Science Studio

[Course map](cs50r.md) · [Planning register](cs50r.csv) · [Browser feasibility study](cs50r-runtime.md) · [Course source](../../src/courses/cs50r/) · [Harvard course](https://cs50.harvard.edu/r/)

Start the Hub with `npm run dev`. Open [CS50R](http://127.0.0.1:5173/#/cs50r) for the lesson path or [Data Science Studio](http://127.0.0.1:5173/#/cs50r/tools/studio) for saved experiments.

## Learning path

The shared lab framework registers 88 lessons, 264 core activities and 352 reviews. Each lesson has an original input, a reference expression, a contrasting expression, two observations and a principle. Predict a result, complete a call and justify a repair. Reviews change a boundary, trace the alternate case, reject a misconception and apply the concept in a different setting. Interactive models and guided checks require no R download.

The field guide and notebook retain the larger study tasks and official links from the register. Completing an activity records a guided decision. The independent analysis, code quality and evidence are separate. A result comparison only tests the supplied case. A hard-coded answer can match it. Review the script and repeat with new inputs before relying on it.

| Lessons | Instrument and independent deliverable |
| --- | --- |
| 01–16 | Inspect the console, environment, vectors and data frames. Reconcile the passenger count and check a second manifest for missing codes. |
| 17–28 | Change a row mask, simulate text input and compare tables. Select stations and summarize peak and off-peak observations. |
| 29–40 | Trace calls and loops, then run functions on new samples. Forecast demand and audit a missing survey year. |
| 41–54 | Step through a cleaning pipeline, change grouping keys and reshape data. Reconcile shop totals and multi-seller releases. |
| 55–66 | Compare measured bars, counts and points. Visualize word frequencies, explain the sample and export a PNG. |
| 67–76 | Rehearse a failing boundary test, then run testthat. Check character counts and audit a frozen candidate. |
| 77–82 | Inspect the package tree. Edit metadata, functions, exports, manual pages and tests. Build and install locally. |
| 83–88 | Define an original problem, prepare the package, implement three functions, document them, test the distribution and rehearse the video. |

## Working in Studio

- **Notebook** saves scripts and findings per lesson. The 12 Build and Audit entries supply independent CSV fixtures and result targets. Enter the requested vector as the last expression. Keep the data frame in `d` to preview up to 25 rows and 10 columns. The lesson scratchpad is temporary.
- **Run R** starts a fresh webR session. **Test result** runs a comparison with the example, including attributes and missing values. Plots compare rendered layer data, labels, geometry classes and coordinate type. Check appearance, readability, file output and explanatory text separately. Save the last plot before changing the script.
- **Package files** uses a template with three function names. Replace all TODOs, review the public interface and adapt names consistently in the exported project. The structure checks look for fields and common markers. The rehearsal combines visible function sources and tests in one session. It cannot validate installed namespace behaviour.
- **Export ZIP** includes the package, 12 CSVs, draft scripts and result checks for edited notebook entries, a report example, findings and CHECK.md. The shared draft cap is 20,000 characters including metadata. Export before large edits. Store large data and video outside the Hub. Avoid personal information in shared browser profiles.
- **Native handoff** uses RStudio for interactive input, package management, timing, file persistence, rendering R Markdown, building, installation and clean-session testing. Unzip into a fresh folder. Inspect source before execution, particularly restored or shared drafts. Follow CHECK.md, record remaining issues and review the [official project instructions](https://cs50.harvard.edu/r/project/) before submission. Nothing is submitted automatically.

## Runtime and limitations

The first run loads webR 0.6.1 (R 4.6.0 in local tests). The feasibility trial measured about 14 MB compressed before contributed packages. The runtime comes from jsDelivr. Browser packages load on demand from the webR 4.6 repository and can change there. Only the JS entry has a pinned SHA-256 digest. The bundler ships the Hub adapter, without R binaries. The adapter changes the base URL used in the loader's cross-origin comparison because `location.origin` is the string `null` inside the sandbox.

Each invocation creates an iframe with scripts enabled and an opaque origin. A private MessagePort carries one request and bounded display results. The frame restricts resource loads to the runtime and package paths and creates a disposable webR worker. Stop removes the frame, and timeouts independently cover startup and execution. The parent displays text and canvas output. No restored code runs automatically. The display limits do not bound worker memory consumption. Do not use sensitive data or run untrusted code. The sandbox has not had an independent security review. A dedicated runner host, frozen package mirror, physical low-memory device checks and native package validation remain release considerations.

## Verification

Use `npm run courses:proof`, `npm test` and `npm run build`. Serve the static build and run the course journeys on desktop and phone. For the focused UI checks use `npx playwright test e2e/cs50r.spec.ts`. Set `CS50R_LIVE=1` to exercise real network downloads, cancellation, error recovery, value comparisons, PNG capture and testthat rehearsal against the local app. Use `npm run journeys -- -g cs50r` for the full lesson set. The [initial probe](cs50r-probe.mjs) is independent of the app-level adapter.
