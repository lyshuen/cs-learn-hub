# Browser execution for Creative Coding Studio

[Lesson plan](cs50s.md) · [Source audit](cs50s-audit.md) · [Reproducible probe](cs50s-probe.mjs)

## Studio implementation

The Hub now supports an original constrained [block editor](../../src/courses/cs50s/Editor.tsx). A single [project model](../../src/courses/cs50s/blocks.ts) drives the stage preview, reorderable stacks, [project inventories](../../src/courses/cs50s/inventory.ts) and Scratch 3 output. All 80 [lesson starters](../../src/courses/cs50s/starters.ts) open in the scratchpad and the independent Studio. The three decisions and four reviews per lesson grade reasoning about the given scenario. Editing and running are independent practice. A matching inventory cannot prove reachability, originality or successful play.

**Run Scratch** starts a disposable sandboxed frame with scripts only. The [host](../../src/courses/cs50s/Runner.tsx) pins integrity hashes for the Scratch VM, renderer and storage 16.1.0 from jsDelivr. The [frame](../../src/courses/cs50s/sandbox.js) loads Scratch Audio 2.0.277 from esm.sh only for sound projects. The project travels by private message channel. Art and the chime are generated locally. A recent history samples changing state every 140 ms and can miss short events. Stop, edits, navigation or the five-minute limit end execution. Answer checks and block editing work without downloading this runtime. Execution and .sb3 generation need network and WebGL.

The Studio saves one small project with Hub progress. Keep checkpoint stores a second version in memory for the current visit. Save editable copies as Studio JSON before leaving or replacing work. Imports accept only validated Studio JSON. Use Scratch to reopen exported .sb3 archives, create or import media, use additional extensions, work with full variable monitors and sliders, or submit work. The Hub uses three settings, two poses per sprite, one chime, a timer in place of microphone input and keyboard adjustments for the slider exercise.

Run `npm run build` and `CS50S_LIVE=1 npx playwright test e2e/cs50s.spec.ts` to exercise the network path. [Unit tests](../../tests/cs50s.test.ts) cover the register, decision keys, draft validation and graph generation. The earlier probe and acceptance targets below are separate from these tests. Physical devices, assistive technology, reopening in the public Scratch editor and distribution review remain release checks.

## Original assessment

**Recommendation: pilot real execution with a small editor and a native Scratch handoff.** The local experiment demonstrated genuine VM execution, graphics, block connections and a simple file round trip in three browsers. A complete, accessible project editor and reliable exchange with the public Scratch editor still need integration work. Keep all 80 lessons usable through guided models, visible traces and a direct Scratch route while that work proceeds.

## What was measured

The probe runs four pinned distributions on a loopback server using installed Playwright tooling. It builds an original project with two vector assets, a stage and one teal tile. A green flag event changes x by 23 and a shared variable by 2. A canvas read checks the visible tile. The test saves the starting project to an in-memory .sb3 archive, opens that archive in a second VM with fresh storage and repeats the run. After reopening, it adds a space-key handler programmatically and verifies one clone and cleanup. Separately, Scratch Blocks renders and connects a flag and a motion block. No Harvard, Scratch library or student project assets were downloaded. External browser requests were blocked.

| Local browser | Viewport | First and reopened values | Pixel RGBA | Archive | Keypress → stop | Block workspace |
| --- | --- | --- | --- | ---: | --- | --- |
| Chrome 159.0.8154.113 | 1280 × 800 | x 23, points 2 | 0,136,119,255 | 1,291 B | 1 clone → 0 | 2 blocks, 1 stack |
| Firefox 162.0.1 | 375 × 800 | x 23, points 2 | 0,136,119,255 | 1,260 B | 1 clone → 0 | 2 blocks, 1 stack |
| WebKit 27.2 | 375 × 800 | x 23, points 2 | 0,136,119,255 | 1,284 B | 1 clone → 0 | 2 blocks, 1 stack |

The two SVG fill colours survived. Both asset IDs changed on reopening, and serialization normalized the original self-closing rectangles. Test semantic equivalence and asset references across saves. Byte-identical archives would be an unsuitable acceptance criterion.

The editor and VM were tested separately. The probe injects a stack programmatically and runs an authored block graph. It does not translate a learner’s workspace into the running graph, simulate a drag gesture, test native interoperability, prove archive safety or establish real-device performance. The input handler is added after reload, so the test only demonstrates persistence of the original flag script.

## Distribution footprint

Pinned package version **16.1.0** for all four. Raw and gzip figures are local JavaScript entry file byte counts. They exclude auxiliary workers, the SVG sandbox, media, fonts, localization overhead outside these files and application code.

| npm package | Raw | gzip | Declared license |
| --- | ---: | ---: | --- |
| @scratch/scratch-vm | 5,843,692 | 2,890,468 | AGPL-3.0-only |
| @scratch/scratch-storage | 63,268 | 20,723 | AGPL-3.0-only |
| @scratch/scratch-render | 1,856,049 | 813,926 | AGPL-3.0-only |
| @scratch/scratch-blocks | 2,038,988 | 483,955 | Apache-2.0 |
| **Total** | **9,801,997** | **4,209,072** | |

Load the packages only when a learner opens the editor or runs a project. The figures do not predict transfer time. Preserve worker and sandbox asset paths, including resource query strings. Serving just the entry files caused SVG processing to time out. Create or register both costume assets before loading. An early version ran the motion correctly with a grey placeholder. Initialize Scratch Blocks messages before constructing the workspace. The storage cache call used to seed this isolated test is deprecated. Prefer explicit asset handling for the implementation.

The [Scratch Foundation repository](https://github.com/scratchfoundation/scratch-editor#license) distinguishes the licenses. Review the [AGPL text](https://www.gnu.org/licenses/agpl-3.0.html), [Apache license](https://www.apache.org/licenses/LICENSE-2.0), third-party notices and package trademark files before distributing any runtime. Document what is linked, what is modified and how to publish applicable corresponding source and build instructions. Do not assume a separate frame settles licensing. Keep the Hub’s original visual identity. No runtime is included in this plan.

## Proposed delivery

1. **Lesson shell.** Use the shared framework for navigation, reviews, hints and backups. Supply a keyboard list of blocks with insert, move, edit, nest, undo and remove actions alongside the visual editor. Use one logical block graph for both views. Include a stage description and an ordered text trace. Keep a labelled recorded example for unsupported devices.
2. **Editor bridge.** Test Scratch Blocks’ event stream against the VM adapter for connected, moved, deleted and nested blocks, shadow inputs, variable IDs and custom block mutation. Compare a fresh load with an edited workspace. Preserve sprite selection, undo and the difference between a stage script and a sprite script. An original constrained block picker is a fallback if full workspace integration or licensing is unsuitable.
3. **Run and check.** Use a disposable runner with no access to Hub progress. The parent owns Stop and can destroy a stalled runner. Send bounded typed requests on a private channel. Run only on explicit intent. Use a fresh project for each check and compare event traces, position, visibility, collisions, active clones and variable scope. Test ranges and observable outcomes for random or concurrent scripts. Keep structural rubric checks separate from functional evidence and human feedback.
4. **Storage.** Put small text, fixture versions and project references in the 20,000-character shared draft. Store larger work separately with opt-in IndexedDB, quota handling and explicit export. Warn if a backup lacks its associated project. Preserve a version before the Project 8 refactor. Never execute restored data automatically.
5. **Files.** Begin with trusted fixtures and original art. Enable learner import only after validating archive paths, expansion limits, asset counts, JSON graph integrity, image dimensions, SVG handling and supported extensions. Reject unsupported projects clearly, preserve the original file and provide a direct [Scratch editor](https://scratch.mit.edu/projects/editor/) route. Test a Hub → Scratch → Hub round trip before advertising interoperability.
6. **Hardware and media.** Use supplied sensor readings instead of requesting microphone or camera access. Provide captions, visual beat indicators, non-colour cues and a virtual pointer. Assess sound scheduling, pen, music and colour collision separately. Keep native Scratch available for editor-specific work, unsupported extensions, media capture and final submission. No automatic publishing.

## Pilot acceptance

| Lessons | Demonstration needed before enabling that feature |
| --- | --- |
| 01–06 | Select and rename three sprites, add a backdrop and two poses, verify ownership after reload. Do it with keyboard and touch. |
| 09–14 | Trace timed travel, captions, muted sound timing, isolated note duration and separate pen trails. |
| 15–22 | Verify key down/up, independent simultaneous starts, timer reset and simulated threshold crossings. |
| 23–30 | Submit two different answers and confirm stage output uses the latest answer. Check bounded random outputs. |
| 31–48 | Exercise nested guards, wall colours at two scales, looping and prompt Stop on a nonterminating test. |
| 49–57 | Compare local and shared variables, score once per intended event, stop and reset without stale state. |
| 58–65 | Refactor two call sites, preserve argument order, edit a definition and reopen the project in Scratch. |
| 66–74 | Test cue ordering, clone creation, simultaneous delivery and miss, restart and sustained load with a bounded count. |
| 75–80 | Open an original project in a fresh editor, inspect all nine requirements and recover an earlier version. Leave check50 to Harvard. |

Before general release, repeat on physical low-memory Android and iOS devices, keyboard-only and screen-reader workflows, reduced motion, unavailable WebGL, interrupted loading, full storage and corrupted files. Review privacy, resource isolation, accessibility, redistributable source and licenses. The current result supports a pilot.

## Reproduce

Run from the repository root with npm, tar, the project’s Playwright installation, Chrome, Playwright Firefox and WebKit. This downloads packages into a temporary directory without adding application dependencies. The local server binds only to loopback. The script checks the version and package names, blocks remote browser traffic and exits nonzero on failed assertions.

```sh
work=$(mktemp -d)
for part in vm storage render blocks; do
  name="scratch-$part"
  mkdir "$work/$name"
  (cd "$work/$name" && archive=$(npm pack "@scratch/$name@16.1.0" --ignore-scripts --silent) && tar -xzf "$archive")
done
node docs/curriculum/cs50s-probe.mjs "$work"
```
