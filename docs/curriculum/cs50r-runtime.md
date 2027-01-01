# Browser R for Data Science Studio

31 December 2026 · [Curriculum](cs50r.md) · [Lesson register](cs50r.csv) · [Runnable probe](cs50r-probe.mjs)

**Recommendation — prototype a hybrid studio.** Use webR for real R execution on small datasets, with on-demand binary packages and native RStudio for full package development. Offer a lightweight, labelled walkthrough when a device cannot run R. Keep the existing five programming and AI paths and Cyber Defense Lab independent of the runtime. The trial establishes feasibility for selected operations. A production sandbox, native kit and mobile performance study remain to be built.

For the subsequent local implementation, including the sandbox and native handoff, see [Data Science Studio](cs50r-implementation.md). The measurements below describe the initial feasibility study.

## What ran

The local Playwright probe used the npm distribution of [webR](https://docs.r-wasm.org/webr/latest/) 0.6.1, R 4.6.0, and a loopback HTTP server with gzip. It exercised the browser entry `webr.js`. Loading the npm distribution’s `webr.mjs` directly in a plain browser failed on a Node module import. This observation concerns the extracted npm files. A bundler or hosted distribution can resolve entries differently.

| Browser on this Mac | Worker mode | Import through R initialization | Median of 10 warm mean calls | Base plot |
| --- | --- | ---: | ---: | --- |
| Chrome 159 | PostMessage | 968 ms | 0.70 ms | 1 image |
| Chrome 159 | SharedArrayBuffer | 520 ms | 0.73 ms | 1 image |
| Firefox 162 | PostMessage | 514 ms | 1 ms | 1 image |
| WebKit 27.2, 375 px viewport | PostMessage | 320 ms | 1 ms | 1 image |

Each browser wrote a synthetic CSV to the virtual filesystem, read three rows, defined a function and returned **7** from 5, missing and 9. The deliberately raised R error was caught, the next call correctly detected the missing value, and the graphics device produced a plot. Isolated Chrome interrupted a repeating computation and subsequently returned 42. Chrome in PostMessage mode closed and initialized a fresh worker in about 544 ms and confirmed that the old data object was gone.

These are observations from one instrumented run. The first browser paid for server-side gzip creation. Later runs shared the server’s compressed-byte cache. Do not rank browser speed from this table. The probe excludes public network latency, real phone RAM limits, thermal throttling, Hub rendering and production headers. WebKit at a narrow viewport is desktop emulation. No native R executable was available on this machine.

## Download and package evidence

The base server sent **22,887,127 uncompressed bytes**, **14,323,560 gzip body bytes** per initial trial. At 10 Mbit/s that is about 11.5 seconds of transfer for base R alone under ideal conditions. The following sequence ran in the same Chrome session, using the default package repository. Times are approximate. Incremental byte counts sum available Content-Length headers on newly observed external URLs. They are estimates, exclude protocol overhead and can miss responses without lengths. A zero means no new counted bytes.

| Package | Loaded version | Incremental MB, decimal | Install and check | Evidence |
| --- | --- | ---: | ---: | --- |
| dplyr | 1.2.1 | 8.27 | 2.64 s | A filter returned exactly one row |
| tidyr | 1.3.2 | 15.84 | 1.82 s | A wide two-field record became two rows |
| stringr | 1.6.0 | 0.00 | 1.60 s | Trimmed text matched the expected string after preceding installs |
| ggplot2 | 4.0.3 | 12.82 | 2.42 s | A point chart returned one captured image |
| testthat | 3.3.2 | 5.01 | 2.29 s | One passing expectation ran and emitted output |
| devtools | unavailable in this run | 34.69 | 7.02 s | The namespace check failed after installation was requested. Exclude from the browser bundle. |

The first five groups together added roughly **41.94 MB** of observed response lengths. Loading the complete stack up front could therefore cost around **56 MB** with this distribution. No blanket guarantee follows from a successful package load. In particular, test deliberate testthat failures, file device exports, fonts, graphics differences and package installation on each supported browser before shipping. [webR package documentation](https://docs.r-wasm.org/webr/latest/packages.html) explains binary repository handling.

## Lesson routing

| Path | Lessons | Decision |
| --- | --- | --- |
| Base R | 38 | Worker first. Check vectors, frames, conditions, iteration and local virtual files. |
| Package | 28 | Preflight only the dependencies for this task. Load wrangling, plotting and test packages separately. Reuse prepared binaries across visits where permitted. |
| Hybrid | 19 | Provide the browser exercise, record which portion ran and offer the corresponding native or human step. |
| Local | 2 | Lessons 81–82 require local package tests, build, clean installation, update and sharing. |
| Studio | 1 | Lesson 78 uses a virtual file tree and metadata inspection. |

For lessons 01, 05 and 22, use a simulated pane map and explicit input fields. Supply actual console and readline work in the downloadable scripts. For 38, bound random output and replace sleeping with a replay control. For 41 and 48, teach CRAN and native files locally alongside curated web packages and trusted synthetic snapshots. For 61 and 64, compare captured plots with actual file export and render R Markdown locally using a configured RStudio environment. For 74 and 76, provide a coverage trace and a frozen independent implementation. The official LLM step remains separate. For 77, 79 and 80, rehearse file edits in a virtual tree, then verify package behaviour locally. For 83–88, export the entire source tree and require a clean native check and independent review. Never mark an upload or submission complete from a Hub simulation.

## Proposed runtime boundary

1. **Load on intent.** Keep only the studio shell and small synthetic fixtures in the initial app. Show estimated transfer before the first run. Load a pinned browser entry, worker, R assets and required binary dependencies from a controlled versioned manifest. No external downloads on another course’s landing page. Retain the last working asset set through an upgrade. Cache failures must leave a usable editor, retry and download.
2. **Isolate execution.** webR runs a JavaScript worker and exposes [R to JavaScript interoperability](https://docs.r-wasm.org/webr/latest/api/r.html). A worker alone is insufficient isolation for arbitrary learner programs. Use a dedicated, credential-free runner origin, separate from progress, cookies and backups. Validate exact message origins, schemas, request IDs and sizes. Restrict outbound requests and worker loading to the approved runtime resources. Review containment before enabling arbitrary code. Render text as text, display graphics as images and never execute imported scripts or render arbitrary report HTML in the Hub.
3. **Select the channel deliberately.** Start the compatibility pilot with PostMessage. The [serving guidance](https://docs.r-wasm.org/webr/latest/serving.html) documents its limits on input and interrupt. Implement Stop by disposing of the entire runner and recreating it from trusted fixtures. Confirm termination under load. Preserve editor text and warn that console state is cleared. Test cross-origin isolation separately for native interruption. The [communication guide](https://docs.r-wasm.org/webr/latest/communication.html) describes SharedArrayBuffer. Check the entire embedding chain, isolation flags, cross-origin resources and browser support before choosing that mode.
4. **Separate practice and checking.** Adapt the [plugin contract](../../src/engine/plugin.ts) to structured run results. The practice environment may retain state. Grading gets clean, deterministic fixtures, bounded wall time, an output cap, limited file sizes and explicit disposal. Pass only the script and fixture reference needed. Use R-side comparisons for NA, NaN, factors and dimensions before JSON serialization. Release proxies and plot resources in finally blocks. An incomplete worker startup, timeout or download failure should trigger recovery rather than an incorrect grade.
5. **Store small drafts.** The shared draft limit is 20,000 characters. Keep code, selection, seed, fixture version and short explanations there. Never silently truncate. Keep imported datasets, full workspaces, images and archives out of shared progress. Provide explicit file export and opt-in local storage for larger projects. A user should be able to retrieve source after a failure.
6. **Plan the release.** The [release validator](../../scripts/discovery/release.ts) currently recognizes specific Python and SQLite Wasm assets. The project’s generated static headers cover immutable assets. They do not establish cross-origin isolation. If serving R on the Hub, extend the allowlist narrowly with exact provenance, hashes, path, MIME, caching and notice checks for each asset. If using the recommended separate runner, give it its own audited release manifest and verify the Hub-to-runner version handshake. Keep third-party licenses, redistribution terms and any required source offers in scope. Do not upload a raw npm tree.

## Pilot gates

| Gate | What would count as a pass |
| --- | --- |
| First run | Zero R traffic before opting in, visible loading and cancellation, successful retry on throttled connections |
| Execution | A fresh session detects deliberately incorrect work, accepts equivalent solutions and discards hidden state |
| Stop and recovery | Long-running task stops, next run succeeds and code survives. Test both modes independently. |
| Data and charts | Compare representative CSVs, tibbles, missing values, plots and PNG exports with desktop R. Supply a keyboard-accessible table and text summary. |
| Safety and privacy | Verify storage separation, restrictive network policy, hostile output handling and no automatic execution of restored work |
| Devices | Exercise actual low-memory Android and iOS devices, full keyboard navigation, reduced motion and reload after memory pressure |
| Native path | Rebuild a package in clean RStudio, render the report, run its tests and verify the archive on a second machine |

Proceed first with a small pilot covering lessons 01, 05, 13, 28, 36, 53, 65, 75, 81 and 87. Defer general availability until the isolation, recovery, native handoff and device checks pass. A viable first fallback is a downloadable exercise with a clearly labelled recorded trace and a local test script.

## Reproduce locally

The [probe](cs50r-probe.mjs) is a standalone engineering experiment. Use the repository’s installed Playwright tooling, Chrome, Playwright Firefox and WebKit, Node 25 or a compatible version, npm and tar. From the repository root, use a fresh temporary directory. The optional package run makes network requests to the configured webR package repository and downloads dependencies. The small fixture is invented. No local course registration or release configuration is needed.

```sh
work=$(mktemp -d)
npm pack webr@0.6.1 --ignore-scripts --pack-destination "$work"
tar -xzf "$work/webr-0.6.1.tgz" -C "$work"
node docs/curriculum/cs50r-probe.mjs "$work/package"
PKGS=1 node docs/curriculum/cs50r-probe.mjs "$work/package"
```

The server binds only to loopback. The runner prints the browser version, initialization and warm-call timings in milliseconds, the R result, image count and server payload sizes. Package rows report name, loaded version or unavailability, elapsed milliseconds and additional observed bytes. Repository versions may change. The script reports devtools availability separately from the core checks. Reassess package compatibility when pinning production dependencies.
