# Game Development Studio · Browser execution assessment

[Lesson register](cs502d.csv) · [Source audit](cs502d-audit.md) · [Reproducible probe](cs502d-probe.mjs)

## Implemented Studio

The [runtime](../../src/courses/cs502d/runtime.ts) pins Wasmoon 1.16.0 and love.js compatibility commit `c4f04e185033a7c9fbefa9be3bec88c41a90421b`. Each download uses SHA-384 integrity checks. The Lua worker accepts text, exposes a subset of standard functions and caps tracked allocations at 6 MiB. A two-second execution deadline terminates the disposable worker. Recorded examples remain available without either engine.

The [frame](../../src/courses/cs502d/frame.js) resolves the pilot's storage failure by mounting the archive in memory and releasing the failed IndexedDB sync dependency on the pinned port. The browser sandbox grants scripts only. No persistent filesystem is required. The host sends only original scene code plus numeric settings. A version check requires 11.5.0. Stop, changing a setting or leaving the editor disposes of the frame. A five-minute limit also applies. This depends on the pinned port's startup sequence. Repeat the browser tests on upgrades.

Use `npm run build` then `CS502D_LIVE=1 npx playwright test e2e/cs502d.spec.ts` for network-enabled checks. For a local replay, set `CS502D_CACHE` to a directory with the pinned index.js, glue.wasm, love.js and love.wasm. Browser integrity checks still apply. The default tests cover local authoring and export without engine downloads. For custom games, export main.lua in a .love and verify with native LÖVE. Passing a lesson checks reasoning. Project evidence, assets, device behavior and official submission require independent review.

## Original pilot decision

**Pilot the 11.5 compatibility build on a separate origin.** Use a disposable [Wasmoon](https://github.com/ceifa/wasmoon) worker for pure Lua practice, deterministic models for step-by-step teaching, and the [LÖVE browser port](https://github.com/Davidobot/love.js) for trusted, bounded scenes. Keep full projects local in [LÖVE 11.5](https://love2d.org/) for the [official final](https://cs50.harvard.edu/games/final/). The probe establishes feasibility for a small original scene. It does not establish a safe general-purpose public code runner.

## Experiments

A 320 × 180 original scene runs in a 390 × 844 browser viewport. A dynamic circle falls toward a static floor under gravity in a Box2D world. Each update advances one 1/60-second simulation step. The first contact triggers an image capture. The probe reads a pixel, performs a write and immediate read in LÖVE’s filesystem and checks a Space key after focus. The Lua worker separately integrates 120 units per second for 60 steps from 4, catches invalid syntax, starts a nonterminating fixture, gets terminated by its parent and repeats the calculation in a fresh worker. The timeout is external to Lua. This checks recovery, not a measured instruction or memory quota.

| Runtime and placement | Chrome 159.0.8154.113 | Firefox 162.0.1 | WebKit 27.2 |
|---|---|---|---|
| Wasmoon 1.16.0 worker | 124 twice, syntax caught | Same | Same |
| npm love.js 11.4.1, top level | 11.4.0, pass | Pass | Pass |
| Upstream 11.5, top level | Pass | Pass | Pass |
| Upstream 11.5, opaque frame | No boot, IndexedDB denied | No boot signal | No boot, IndexedDB denied |
| Upstream 11.5, separate origin frame | Pass | Pass | Pass |

Engine pass means a version log, successful file round trip, contact at rounded y = 115, green channel 1 at (100,115) and receipt of Space. The floor is centred at 130, its half-height is 5 and the circle radius is 10. Input was checked after focusing the canvas. An initial unfocused WebKit run did not report Space. Provide a visible focus control and touch keys. A successful write does not establish persistence across visits. The two origins here were loopback ports on one machine. Private browsing, third-party storage restrictions, physical phones and production headers still need tests.

**Pin the actual binary.** The npm command and upstream package metadata both say 11.4.1. The installed npm engine printed 11.4.0. The [pinned upstream tree](https://github.com/Davidobot/love.js/tree/c4f04e185033a7c9fbefa9be3bec88c41a90421b) printed 11.5.0. Check `love.getVersion()` on every release. The compatibility mode avoids the threaded build’s deployment requirements. The [port maintainer](https://github.com/Davidobot/love.js#readme) flags audio limitations. Only silent graphics, physics and input were exercised here.

| Files measured | Raw bytes | Local gzip bytes |
|---|---:|---:|
| Wasmoon JS and Wasm | 423,233 | 150,005 |
| 11.5 love.js and love.wasm | 5,056,415 | 1,704,250 |
| Example HTML, game loader and data | 16,569 | about 5,464 |

Sizes exclude browser memory, fonts, assets, future UI and scene-specific data. These are file measurements, not network timings. Download on Run only. Use a fingerprinted cache for engine assets, check Wasm MIME type, and report progress, failure and retry without touching learner drafts.

## What to build first

| Route | Primary lessons | Execution and evidence |
|---|---:|---|
| Worker | 7 | Run only the shared language subset for numeric, table and rule exercises. Compare returned values, errors and invariants. |
| Model | 31 | Use inspectable states for clocks, tweens, generation, callbacks and stack order. Label them simulations and cross-check representative traces against the engine. |
| LÖVE | 51 | Run curated fixtures with input playback. Record snapshots and tolerances, never require exact cross-browser physics trajectories. |
| Native | 4 | Rehearse packaging and launch. The student verifies actual LÖVE 11.5 behaviour outside the Hub. |
| Portfolio | 3 | Track design, reuse, documentation and peer review. |

Routes refer to primary practice, not a limit on switching tools. **Wasmoon reports Lua 5.4. LÖVE reports Lua 5.1.** Compare nil and truthiness, one-based tables, iteration, operator support, unpacking, integer division, bit operations, random sequences, module loading and coroutine behaviour before sharing a fixture. Avoid relying on identical seeded random streams. Supply recorded draws and dt values. Never grade LÖVE-specific APIs using Wasmoon alone.

1. **Trusted pilot.** Ship curated source with a small typed parameter panel and resettable replay. The probe packages a .love file with Node before serving. It does not dynamically compile edited projects in the page. A separate prototype must show that changing a Lua function actually changes the next run, including source locations in errors and cache invalidation for two different archives.
2. **Isolation.** Place the runner on a dedicated origin without Hub credentials or shared storage. The opaque frame blocked this loader. The successful test used `allow-scripts allow-same-origin` on a different origin. Never use that combination to isolate same-origin code. See [iframe sandbox guidance](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox). Restrict connections and navigation, verify origin and sender, constrain message sizes and expose only narrow data interfaces. The permissive loopback test server is not a production configuration.
3. **Stop and recover.** A worker alone does not prevent network access or excessive memory use. Remove host bridges and unnecessary libraries, cap work and output, and verify termination on runaway code before exposing free editing. Do not rely on a frame timer to interrupt a blocked main thread. Until isolation, termination and memory tests pass, keep LÖVE code trusted and let independent authors export source for native execution.
4. **Save and export.** Store the version, selected lesson, seed and small edits in the shared draft. Use explicit versioned local project storage for larger files, with quota and backup warnings. Test a save, refresh, import into a fresh profile and clean launch. Export a source folder and a .love ZIP with main.lua at root. Distinguish official branch structure from the practice archive. Avoid arbitrary uploads in the pilot.
5. **Release checks.** Exercise 06 at two frame rates, 20 with blocked and enabled audio, 28 with storage denied, 36 with scaled touch input, 59 with generator replay, 64 with a stencil, 72 with simultaneous contacts, 74 with joint removal and 84 with a suspended menu. Verify native parity, low-memory devices, keyboard-only use, muted cues, context loss, offline fallback, stopped sessions and library notices. If an engine check fails, offer recorded state tables and the native route.

## Reproduce

Copy the probe to an empty temporary directory and run there. Requires Node, zip and Chrome. The commands fetch runtime tooling only. Playwright versions and output sizes may differ on other machines. Review upstream code before executing it.

```sh
npm init -y
npm install --ignore-scripts --no-audit --no-fund playwright@1.66.1 wasmoon@1.16.0 love.js@11.4.1
npx playwright install firefox webkit
rev=c4f04e185033a7c9fbefa9be3bec88c41a90421b
mkdir -p upstream/src/compat/theme
cp node_modules/love.js/package.json upstream/
for f in index.js src/game.js src/compat/index.html src/compat/love.js src/compat/love.wasm
do
  curl -fsSL "https://raw.githubusercontent.com/Davidobot/love.js/$rev/$f" -o "upstream/$f" || exit 1
done
EXPECT_LOVE=11.4.0 node cs502d-probe.mjs top
LOVE_DIR=upstream node cs502d-probe.mjs top
LOVE_DIR=upstream node cs502d-probe.mjs separate
# Negative control. Expect a nonzero exit when boot is blocked.
LOVE_DIR=upstream node cs502d-probe.mjs opaque
```

During browser tests, Playwright blocks requests outside the two local origins. The browser has no access to the course archives. The probe generates and deletes its own temporary project. No application dependency or deployment is required.
