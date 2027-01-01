# CS50 2D · Evidence and project checks

[96-lesson plan](cs502d.md) · [Source register](cs502d-sources.csv) · [Lua file index](cs502d-files.csv) · [Runtime assessment](cs502d-runtime.md)

## What was checked

The [current 2D course](https://cs50.harvard.edu/games/) names eight weekly units and one final. Use the [week index](https://cs50.harvard.edu/games/weeks/) for scope. The distribution links and submission paths use **2025/x**. Preserve that path even when the calendar year differs. The project index pages displayed 30 June 2027 at 23:59 UTC when checked. Always recheck each live deadline before submitting. No Unity or 3D unit is in this sequence.

The coverage unit is a teaching section of the written notes, supplemented by lecture material and specifications. All **82 sections** are mapped below. Welcome and wrap-up text frame each week. Read the 8 sets of notes, extracted slide text, indexed the English subtitle files and compared the 8 objective lists, specifications, errata and submission instructions with the final brief. Lecture links identify the associated video. No claim of watching every frame, transcribing diagrams, testing official games or grading submissions is made. Subtitles and transcripts point to the same SRT on the week pages. A first keyword hit can occur in an introduction.

The source register covers 8 sets of 9 links plus the final route, index and specification. The Lua index inventories **1,509 Lua paths** across 16 archives including repeats of shared files. Byte ranges retrieved ZIP directory metadata, all 97 lecture entry points including the standalone Lua demonstration, and 148 project Lua files outside the library filter. The function column lists named declarations found by text scan. Empty cells can represent declarative data, anonymous functions or metadata-only files. The other 1,264 entries were inventoried by path. Per-example lesson links identify useful comparisons, not proof that each file introduces a new concept. No audio, art, official game binaries or solution code are included in the deliverables.

## What counts as evidence

Prefer the specific written brief and its submission section over a compressed objective or assignment slide. The matrix below has **30 weekly items** and seven planning groups for the final. A Hub pass records a practice outcome. Only Harvard records official credit. [FAQs](https://cs50.harvard.edu/games/faqs/) describe the 70% minimum on each required assignment and the [gradebook](https://cs50.me/cs502d). The [academic honesty rules](https://cs50.harvard.edu/games/honesty/) require students to produce their own work and restrict external AI assistance. Keep worked examples separate from assessed projects. Link to materials under the [course license](https://cs50.harvard.edu/games/license/). Use original art, names, audio and mechanics exercises in the Studio.

For each weekly debug lesson and lesson 96, provide this private rehearsal checklist.

1. Follow the live authorization and course enrolment links once. Work on the official distribution separately. Comment the changed logic where requested. Keep the supplied layout and only the relevant project on its own branch. A nested wrapper directory can invalidate a submission.
2. Verify the remote root and files after using Git or submit50. The observed branch prefix is `games50/projects/2025/x/` with suffixes `pong`, `flappy`, `breakout`, `match`, `mario`, `zelda`, `angry`, `pokemon` and `final`. Keep the final README.md at the root. Recheck the live instructions for any change.
3. Rehearse a gameplay demonstration of at most five minutes. The opening slide or overlay shows the edX and GitHub usernames. Demonstrate the running game without a code tour. Use a regular public or unlisted YouTube video, not a Short or private upload. The video must be less than a month old at form submission. Do not collect account names or upload recordings in the Hub.
4. For weekly videos, mark the first time each required feature appears in the description. The final instructions do not specify that same timestamp list. Follow the form linked in the exact brief and verify the course record separately. Nothing in My Arcade submits on the learner’s behalf.

## Week 0 · Pong

[Week](https://cs50.harvard.edu/games/weeks/0/) · [Lecture](https://video.cs50.io/MY2y3dDwgMk?screen=0hk8ubOAsv8) · [Notes](https://cs50.harvard.edu/games/notes/0/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/0/lecture0.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/0/lang/en/lecture0.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/0/src0.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/0/pong.zip)

The first code sample is a standalone Lua demonstration. The court sequence then adds callbacks, the push library, frame-rate independence, classes, collision, sound tools and resize support. Compare the first and last entry points with the starter’s Paddle and Ball modules. The slide uses Player 2 as its example. The brief accepts either player or both. Lesson 12 checks continuous control, not an unbeatable policy.

**Lecture evidence.** 68 slides, 4,276 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Lua and LÖVE2D](https://cs50.harvard.edu/games/notes/0/#lua-and-löve2d) | Lua · 00:04:11 | 01, 02 |
| [Game Loops](https://cs50.harvard.edu/games/notes/0/#game-loops) | loop · 00:15:31 | 03 |
| [2D Coordinate Systems](https://cs50.harvard.edu/games/notes/0/#2d-coordinate-systems) | coordinate · 00:20:47 | 04 |
| [Virtual Resolution](https://cs50.harvard.edu/games/notes/0/#virtual-resolution) | resolution · 00:26:41 | 04 |
| [Drawing Shapes](https://cs50.harvard.edu/games/notes/0/#drawing-shapes) | shapes · 00:04:30 | 05 |
| [Delta Time and Velocity](https://cs50.harvard.edu/games/notes/0/#delta-time-and-velocity) | delta · 00:04:36 | 06, 11 |
| [Object-Oriented Programming](https://cs50.harvard.edu/games/notes/0/#object-oriented-programming) | class · 00:03:26 | 07, 11 |
| [Collision Detection](https://cs50.harvard.edu/games/notes/0/#collision-detection) | collision · 00:04:55 | 08, 11, 12 |
| [Scoring and Game States](https://cs50.harvard.edu/games/notes/0/#scoring-and-game-states) | score · 00:04:43 | 09, 12 |
| [Sound Effects](https://cs50.harvard.edu/games/notes/0/#sound-effects) | sound · 00:05:07 | 10 |

**Lecture example index.** `lua_demo.lua` → 02 · `pong-0` → 01, 03 · `pong-1` → 04 · `pong-2` → 05 · `pong-3` → 06 · `pong-4` → 06 · `pong-5` → 07 · `pong-6` → 07 · `pong-7` → 08 · `pong-8` → 08 · `pong-9` → 09 · `pong-10` → 09 · `pong-11` → 10 · `pong-12` → 10 · `pong-final` → 11, 12

[Deadline and routing](https://cs50.harvard.edu/games/projects/0/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/0/pong/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P0.1 · Autonomous tracking | Either side or both must continuously try to intercept along the Y axis. Mark the AI control site in comments. Show sustained autonomous movement through a rally. | 11–12 |

## Week 1 · Flappy Bird

[Week](https://cs50.harvard.edu/games/weeks/1/) · [Lecture](https://video.cs50.io/2rboPz0plD8?screen=zjVxGf8y20o) · [Notes](https://cs50.harvard.edu/games/notes/1/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/1/lecture1.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/1/lang/en/lecture1.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/1/src1.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/1/flappy.zip)

The entry points move from drawing and scrolling to key edges, obstacle creation, separate states, sound and pointer input. Compare Bird, PipePair and the play, countdown and score states. A different vertical position does not prove a different opening size. Have learners record both time intervals and sizes. Use an original visual marker for audio events in muted mode.

**Lecture evidence.** 34 slides, 3,245 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Infinite Scrolling and Parallax](https://cs50.harvard.edu/games/notes/1/#infinite-scrolling-and-parallax) | parallax · 00:01:46 | 14 |
| [Images and Sprites](https://cs50.harvard.edu/games/notes/1/#images-and-sprites) | image · 00:01:28 | 13 |
| [Gravity and Input](https://cs50.harvard.edu/games/notes/1/#gravity-and-input) | gravity · 00:24:44 | 15, 21 |
| [Procedural Generation](https://cs50.harvard.edu/games/notes/1/#procedural-generation) | random · 00:02:10 | 16, 19 |
| [Pipe Pairs](https://cs50.harvard.edu/games/notes/1/#pipe-pairs) | pair · 00:05:00 | 16, 17, 19 |
| [Collision Detection](https://cs50.harvard.edu/games/notes/1/#collision-detection) | collision · 00:29:33 | 17 |
| [State Machines](https://cs50.harvard.edu/games/notes/1/#state-machines) | state · 00:02:32 | 18, 20, 21 |
| [Scoring](https://cs50.harvard.edu/games/notes/1/#scoring) | score · 00:04:58 | 17, 18, 19 |
| [Sound Effects and Music](https://cs50.harvard.edu/games/notes/1/#sound-effects-and-music) | sound · 00:07:30 | 20, 21 |
| [Mouse Input](https://cs50.harvard.edu/games/notes/1/#mouse-input) | mouse · 00:03:03 | 15, 21 |

**Lecture example index.** `bird-0` → 13 · `bird-1` → 14 · `bird-2` → 13 · `bird-3` → 15 · `bird-4` → 15 · `bird-5` → 16 · `bird-6` → 16 · `bird-7` → 17 · `bird-8` → 18 · `bird-9` → 17, 18 · `bird-10` → 18 · `bird-11` → 20 · `bird-12` → 15, 19, 21

[Deadline and routing](https://cs50.harvard.edu/games/projects/1/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/1/flappy/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P1.1 · Opening size | Vary vertical clearance independently of obstacle position. | 16,19,21 |
| P1.2 · Spawn spacing | Vary elapsed time between successive pairs. A moving gap alone cannot demonstrate this. | 16,19,21 |
| P1.3 · Medals | Display three distinct images tied to chosen score tiers beside the run score. Rehearse exact thresholds. | 18–19 |
| P1.4 · Pause | Toggle with a key. Show a large central pause symbol and a cue. Freeze gameplay and music, then resume both from the previous position. | 20–21 |

## Week 2 · Breakout

[Week](https://cs50.harvard.edu/games/weeks/2/) · [Lecture](https://video.cs50.io/TgZBoMRKSzk?screen=o3XbeIsF7vk) · [Notes](https://cs50.harvard.edu/games/notes/2/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/2/lecture2.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/2/lang/en/lecture2.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/2/src2.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/2/breakout.zip)

The deck distinguishes high-score storage, initials entry, skin selection and the final audio pass. LevelMaker creates row and column variations. PlayState owns the victory test. Require collision and score evidence for every additional ball. Extra points for a lock are an optional balance choice.

**Lecture evidence.** 64 slides, 3,810 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Project Organization](https://cs50.harvard.edu/games/notes/2/#project-organization) | dependencies · 00:10:54 | 22 |
| [State Machines](https://cs50.harvard.edu/games/notes/2/#state-machines) | state · 00:01:45 | 22 |
| [Sprite Sheets and Quads](https://cs50.harvard.edu/games/notes/2/#sprite-sheets-and-quads) | quad · 00:14:56 | 23, 30 |
| [Paddle and Ball](https://cs50.harvard.edu/games/notes/2/#paddle-and-ball) | paddle · 00:00:44 | 23, 25, 29 |
| [The Level Maker](https://cs50.harvard.edu/games/notes/2/#the-level-maker) | level · 00:01:02 | 24, 30 |
| [Collision](https://cs50.harvard.edu/games/notes/2/#collision) | collision · 00:04:39 | 25, 29, 31 |
| [Hearts and Score](https://cs50.harvard.edu/games/notes/2/#hearts-and-score) | health · 00:02:28 | 26, 30, 31 |
| [Tiers and Colors](https://cs50.harvard.edu/games/notes/2/#tiers-and-colors) | tier · 00:36:03 | 26, 30 |
| [Particle Systems](https://cs50.harvard.edu/games/notes/2/#particle-systems) | particle · 00:02:12 | 27 |
| [Progression and Levels](https://cs50.harvard.edu/games/notes/2/#progression-and-levels) | victory · 00:06:53 | 28, 29, 31 |
| [High Scores and Persistence](https://cs50.harvard.edu/games/notes/2/#high-scores-and-persistence) | high score · 00:01:45 | 28 |

**Lecture example index.** `breakout-0` → 22 · `breakout-1` → 23 · `breakout-2` → 23 · `breakout-3` → 24 · `breakout-4` → 25 · `breakout-5` → 26 · `breakout-6` → 26 · `breakout-7` → 26 · `breakout-8` → 27 · `breakout-9` → 28 · `breakout-10` → 28 · `breakout-11` → 28 · `breakout-12` → 23 · `breakout-13` → 29, 30, 31

[Deadline and routing](https://cs50.harvard.edu/games/projects/2/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/2/breakout/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P2.1 · Multiball | Random descending pickup adds two fully functional balls on paddle contact. Demonstrate scoring, collisions and a return to one after level victory. | 29,31 |
| P2.2 · Paddle size | A lost heart shrinks the paddle and a score milestone grows it. Clamp both ends and match artwork to geometry. | 23,26,30 |
| P2.3 · Locks | Occasionally generate locked bricks. A normal hit cannot break one until the descending random key is caught. Check atlas selection. | 24,30–31 |

## Week 3 · Match 3

[Week](https://cs50.harvard.edu/games/weeks/3/) · [Lecture](https://video.cs50.io/Qxh0KheWftU?screen=_85aAdm0-IA) · [Notes](https://cs50.harvard.edu/games/notes/3/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/3/lecture3.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/3/lang/en/lecture3.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/3/src3.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/3/match.zip)

The deck separates quad, timer, tween, chain and swap studies from the integrated board. Inspect initialization, run detection, removal and falling as distinct operations. The summary describes row clearing. The detailed specification distinguishes vertical and horizontal matches. Demonstrate both. A timed particle treatment and animated reset are useful slide practice in 40–41. Do not require both dragging and clicking.

**Lecture evidence.** 134 slides, 3,098 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Quads and Sprite Sheets](https://cs50.harvard.edu/games/notes/3/#quads-and-sprite-sheets) | quad · 00:03:30 | 32 |
| [Timers](https://cs50.harvard.edu/games/notes/3/#timers) | timer · 00:02:25 | 33, 42 |
| [Tweening](https://cs50.harvard.edu/games/notes/3/#tweening) | tween · 00:02:25 | 34 |
| [Chaining Tweens](https://cs50.harvard.edu/games/notes/3/#chaining-tweens) | chain · 00:27:29 | 35 |
| [Tile Swapping](https://cs50.harvard.edu/games/notes/3/#tile-swapping) | swap · 00:01:27 | 36, 41, 42 |
| [Calculating Matches](https://cs50.harvard.edu/games/notes/3/#calculating-matches) | match · 00:00:29 | 37, 40, 41 |
| [Falling Tiles](https://cs50.harvard.edu/games/notes/3/#falling-tiles) | falling · 01:30:53 | 38, 40 |
| [State Transitions](https://cs50.harvard.edu/games/notes/3/#state-transitions) | transition · 00:02:53 | 39, 42 |
| [Sprite Art and Palettes](https://cs50.harvard.edu/games/notes/3/#sprite-art-and-palettes) | palette · 01:46:39 | 32, 39 |

**Lecture example index.** `quads-0` → 32 · `quads-1` → 32 · `quads-2` → 32 · `quads-3` → 32 · `quads-4` → 32 · `timer-0` → 33 · `timer-1` → 33 · `timer-2` → 33 · `tween-0` → 34 · `tween-1` → 34 · `tween-2` → 34 · `chain-0` → 35 · `chain-1` → 35 · `swap-0` → 36 · `swap-1` → 36 · `swap-2` → 36 · `match-3` → 37, 38, 39, 40, 41, 42

[Deadline and routing](https://cs50.harvard.edu/games/projects/3/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/3/match/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P3.1 · Time award | Add one second per matched tile. Test a longer run and a cascade, documenting how intersecting sets are counted. | 33,39 |
| P3.2 · Variety | Start with flat tiles only. Later patterns are worth more. | 32,39 |
| P3.3 · Shiny tiles | Generate special variants at random. A horizontal match clears the row and a vertical one clears the column. Credit the clears. Timed particles are a slide extension. | 37,40 |
| P3.4 · Move validity | Undo unproductive swaps. Search possible neighbour swaps and reset if none work. A settled board may still have legal moves. | 36,41–42 |
| P3.5 · Mouse | Support click or drag matching with scaled pointer coordinates and guard input during falls. | 36,42 |

## Week 4 · Super Mario Bros.

[Week](https://cs50.harvard.edu/games/weeks/4/) · [Lecture](https://video.cs50.io/wjzaqNwZrPM?screen=llhvMuUva10) · [Notes](https://cs50.harvard.edu/games/notes/4/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/4/lecture4.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/4/lang/en/lecture4.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/4/src4.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/4/mario.zip)

TileMap converts points to cells. The later project separates falling, jumping, idle and walking and has an independent enemy state family. Slide 33 compresses the requirements. The brief asks for six demonstrations, separating the delayed goal from the longer next level. Stage a return trip to show that the goal really was absent before the unlock.

**Lecture evidence.** 35 slides, 2,630 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Tile Maps](https://cs50.harvard.edu/games/notes/4/#tile-maps) | tile · 00:00:49 | 43 |
| [Camera Scrolling](https://cs50.harvard.edu/games/notes/4/#camera-scrolling) | camera · 00:06:16 | 44 |
| [Character Sprites](https://cs50.harvard.edu/games/notes/4/#character-sprites) | sprite · 00:02:54 | 45 |
| [Character Movement](https://cs50.harvard.edu/games/notes/4/#character-movement) | movement · 01:06:19 | 46 |
| [Animation](https://cs50.harvard.edu/games/notes/4/#animation) | animation · 00:02:43 | 47 |
| [Jumping and Gravity](https://cs50.harvard.edu/games/notes/4/#jumping-and-gravity) | gravity · 00:06:09 | 48, 54 |
| [Tile Sets and Toppers](https://cs50.harvard.edu/games/notes/4/#tile-sets-and-toppers) | topper · 00:38:19 | 49 |
| [Procedural Level Generation](https://cs50.harvard.edu/games/notes/4/#procedural-level-generation) | procedural · 00:03:05 | 50, 53 |
| [Platformer Collision](https://cs50.harvard.edu/games/notes/4/#platformer-collision) | collision · 00:05:16 | 51, 54 |
| [Entities and Entity States](https://cs50.harvard.edu/games/notes/4/#entities-and-entity-states) | entity · 01:01:05 | 52, 54, 55 |
| [Game Objects](https://cs50.harvard.edu/games/notes/4/#game-objects) | object · 00:06:47 | 52, 53, 54, 55 |
| [Enemies and AI](https://cs50.harvard.edu/games/notes/4/#enemies-and-ai) | enemy · 00:39:17 | 52, 55 |

**Lecture example index.** `tiles-0` → 43 · `tiles-1` → 44 · `character-0` → 45 · `character-1` → 46 · `character-2` → 46 · `character-3` → 47 · `character-4` → 48 · `level-0` → 49 · `level-1` → 50 · `level-2` → 50 · `mario` → 51, 52, 53, 54, 55

[Deadline and routing](https://cs50.harvard.edu/games/projects/4/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/4/mario/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P4.1 · Safe spawn | Always place the player over solid ground, even on an unlucky seed. | 50,53 |
| P4.2 · Key and lock | Generate a randomly coloured matching pair. Acquire the key before contact can remove the lock. | 52–53 |
| P4.3 · Goal appearance | Only after unlocking, assemble the goal at the far end with aligned flag and pole pieces. Visit before and after. | 53 |
| P4.4 · Next level | Contact regenerates a longer route with a safe start, preserved score and updated level parameters. | 53 |
| P4.5 · Climbing | Ground pillars at least four default tiles tall with full-height nonblocking ladders on both sides. Up from walking or jumping enters a visible climb. Release suspends, top caps and walking or jumping exits. Test a mid-climb jump. | 54 |
| P4.6 · Supercharge | Sometimes replace a gem with a pickup. For ten seconds show particles, prevent enemy damage and destroy enemies on contact. Check expiry. | 55 |

## Week 5 · Legend of Zelda

[Week](https://cs50.harvard.edu/games/weeks/5/) · [Lecture](https://video.cs50.io/iwjilbptPFM?screen=AZm-PV5HlsU) · [Notes](https://cs50.harvard.edu/games/notes/5/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/5/lecture5.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/5/lang/en/lecture5.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/5/src5.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/5/project5.zip)

Inspect DungeonMaker’s queue, visited entries and coroutine, then compare Room, GameObject and Projectile responsibilities. The standalone dungeon demo belongs with 59. Slides 35–36 are historical reading on homebrew and disassembly, not implementation requirements. The starter is named project5.zip. The published erratum allows an incidental dead end in the supplied generator. Reset and retest without penalizing it. A fault introduced by the learner is a different case.

**Lecture evidence.** 39 slides, 3,450 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [Top-Down Perspective](https://cs50.harvard.edu/games/notes/5/#top-down-perspective) | top down · 00:07:18 | 56 |
| [Entity Definitions and Data-Driven Design](https://cs50.harvard.edu/games/notes/5/#entity-definitions-and-data-driven-design) | definition · 00:12:02 | 57 |
| [Room Generation](https://cs50.harvard.edu/games/notes/5/#room-generation) | room · 00:05:32 | 58 |
| [Dungeon Generation](https://cs50.harvard.edu/games/notes/5/#dungeon-generation) | dungeon · 00:01:11 | 59, 67 |
| [Hitboxes and Hurtboxes](https://cs50.harvard.edu/games/notes/5/#hitboxes-and-hurtboxes) | hurt · 00:03:20 | 60, 65, 66 |
| [Enemies and Damage](https://cs50.harvard.edu/games/notes/5/#enemies-and-damage) | damage · 00:03:35 | 61, 66, 67 |
| [Game Objects and Triggers](https://cs50.harvard.edu/games/notes/5/#game-objects-and-triggers) | event · 00:03:42 | 62, 65, 66, 67 |
| [Screen Scrolling](https://cs50.harvard.edu/games/notes/5/#screen-scrolling) | scroll · 00:01:26 | 63 |
| [Stenciling](https://cs50.harvard.edu/games/notes/5/#stenciling) | stencil · 00:03:57 | 64 |
| [The Dungeon Generator](https://cs50.harvard.edu/games/notes/5/#the-dungeon-generator) | queue · 01:43:06 | 59 |

**Lecture example index.** `zelda-0` → 56 · `zelda-1` → 57 · `zelda-2` → 58, 59 · `zelda-3` → 60 · `zelda-4` → 61 · `zelda-5` → 61 · `zelda-6` → 62, 63 · `zelda-7` → 64 · `dungeon` → 59 · `zelda` → 65, 66, 67

[Deadline and routing](https://cs50.harvard.edu/games/projects/5/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/5/zelda/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P5.1 · Recovery | Defeated enemies sometimes drop a heart. Collect once for two health units capped at six. Demonstrate both drop outcomes. | 61 |
| P5.2 · Carry | Randomly placed pots obstruct walking. Lift from the front, animate overhead pickup and carrying movement, suppress sword attacks. | 65 |
| P5.3 · Throw | Throw straight along facing. Remove on wall, enemy or travel beyond four tiles. Deal one damage on hit. Show a defeat and range expiry. | 66 |
| P5.4 · Returning item | Begin without it. Place an openable chest in a room. Use E after acquisition. Rotate on a four-tile outward path, reverse early at walls or damaging hits, home to a moving owner, show availability and prevent a second launch. | 59,67 |

## Week 6 · Angry Birds

[Week](https://cs50.harvard.edu/games/weeks/6/) · [Lecture](https://video.cs50.io/Wh5cDuJFHz8?screen=jrHDX-V3mOA) · [Notes](https://cs50.harvard.edu/games/notes/6/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/6/lecture6.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/6/lang/en/lecture6.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/6/src6.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/6/angry.zip)

The examples isolate bodies, collision and joints before the integrated launcher. Inspect Level’s registration of all four contact phases. The short objectives omit the separate multi-hit requirement. Score three different damage thresholds by counting qualifying contacts, not by object lifetime. Slide 21 suggests alternative shapes, data-defined levels, launch variants and density tuning as extensions to 70, 73 and 76.

**Lecture evidence.** 24 slides, 1,878 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [The Box2D World](https://cs50.harvard.edu/games/notes/6/#the-box2d-world) | world · 00:00:20 | 68 |
| [Bodies](https://cs50.harvard.edu/games/notes/6/#bodies) | body · 00:08:44 | 69 |
| [Body Types](https://cs50.harvard.edu/games/notes/6/#body-types) | kinematic · 00:10:19 | 69, 77 |
| [Fixtures and Shapes](https://cs50.harvard.edu/games/notes/6/#fixtures-and-shapes) | fixture · 00:02:55 | 70, 76 |
| [Mouse Input](https://cs50.harvard.edu/games/notes/6/#mouse-input) | mouse · 00:03:07 | 71, 75 |
| [Collision Callbacks](https://cs50.harvard.edu/games/notes/6/#collision-callbacks) | callback · 00:33:39 | 72, 75, 76, 77 |
| [User Data](https://cs50.harvard.edu/games/notes/6/#user-data) | user data · 00:40:39 | 72, 75, 76 |
| [The Alien Launch Marker](https://cs50.harvard.edu/games/notes/6/#the-alien-launch-marker) | launch · 00:31:03 | 73, 75, 77 |
| [Joints](https://cs50.harvard.edu/games/notes/6/#joints) | joint · 00:03:01 | 74, 76 |

**Lecture example index.** `static` → 68, 69 · `dynamic` → 69 · `kinematic` → 69 · `ballpit` → 68, 70 · `ground` → 70 · `pong` → 69, 72 · `pendulum` → 74 · `pulley` → 74 · `rope` → 74 · `weld` → 74 · `angry50` → 71, 72, 73, 75, 76, 77

[Deadline and routing](https://cs50.harvard.edu/games/projects/6/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/6/angry/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P6.1 · Split | Space after release but before first contact yields three player projectiles with diverging velocities. Reset only when all are nearly still. | 71–73,75,77 |
| P6.2 · Materials | Include glass and metal in the initial scene. Glass is more sensitive and breaks against the ground. | 70,76 |
| P6.3 · Durability | Qualifying impacts destroy glass in one, wood in two and metal in three. Expose cracks after each nonterminal hit. Ignore weak contacts. | 72,76 |
| P6.4 · Joint | Connect obstacles with at least one working joint and demonstrate its constraint. | 74,76–77 |

## Week 7 · Pokémon

[Week](https://cs50.harvard.edu/games/weeks/7/) · [Lecture](https://video.cs50.io/pdBhw2QirRI?screen=CCsoL_0qGtw) · [Notes](https://cs50.harvard.edu/games/notes/7/) · [Slides](https://cdn.cs50.net/2d/2025/x/lectures/7/lecture7.pdf) · [Captions](https://cdn.cs50.net/2d/2025/x/lectures/7/lang/en/lecture7.srt) · [Examples](https://cdn.cs50.net/2d/2025/x/lectures/7/src7.zip) · [Starter](https://cdn.cs50.net/2d/2025/x/projects/7/pokemon.zip)

The GUI and stack demos lead into the integrated project. PlayState handles the field and TakeTurnState orders actions. In this starter equal speed favours the opponent and the experience comparison is strict. Compare equality with one point above in 84–85. The 25% capture cutoff is inclusive. The slide’s fourth bullet belongs to the third assessed feature. Inventory, abilities, trainers, evolution, additional regions, breeding and day/night ideas are optional design material for lesson 89.

**Lecture evidence.** 17 slides, 2,272 English cues. The timestamps are search hits in the subtitles, not inferred chapter boundaries. Slide numbers in the plan locate the closest deck material. The written specification governs project-only additions.

| Notes section | Caption search · first cue | Studio lessons |
|---|---|---|
| [GUI Elements](https://cs50.harvard.edu/games/notes/7/#gui-elements) | GUI · 00:03:45 | 78 |
| [Panels](https://cs50.harvard.edu/games/notes/7/#panels) | panel · 00:10:28 | 78, 86 |
| [Text Boxes](https://cs50.harvard.edu/games/notes/7/#text-boxes) | text · 00:08:06 | 79 |
| [Selections and Menus](https://cs50.harvard.edu/games/notes/7/#selections-and-menus) | selection · 00:10:49 | 80, 86 |
| [Progress Bars](https://cs50.harvard.edu/games/notes/7/#progress-bars) | progress · 00:08:28 | 81 |
| [State Stacks](https://cs50.harvard.edu/games/notes/7/#state-stacks) | stack · 00:03:38 | 82, 86, 88 |
| [The Field State](https://cs50.harvard.edu/games/notes/7/#the-field-state) | field · 00:04:11 | 83, 86 |
| [Random Encounters](https://cs50.harvard.edu/games/notes/7/#random-encounters) | encounter · 00:02:59 | 83 |
| [The Battle State](https://cs50.harvard.edu/games/notes/7/#the-battle-state) | battle · 00:01:42 | 84, 87, 88 |
| [Take Turn State](https://cs50.harvard.edu/games/notes/7/#take-turn-state) | turn · 00:02:16 | 84, 87, 88 |
| [Experience and Leveling](https://cs50.harvard.edu/games/notes/7/#experience-and-leveling) | experience · 00:07:52 | 85, 87, 88 |

**Lecture example index.** `gui-0` → 78 · `gui-1` → 79 · `gui-2` → 80 · `gui-3` → 81 · `stack` → 82 · `pokemon` → 83, 84, 85, 86, 87, 88

[Deadline and routing](https://cs50.harvard.edu/games/projects/7/) · [Detailed brief and submission](https://cs50.harvard.edu/games/projects/7/pokemon/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| P7.1 · Growth report | Immediately after the level-up message present each prior stat, increment and result in a cursorless menu. Keep ordinary menu selection intact. | 80,85,88 |
| P7.2 · Party screen | Open from the field by key. Show front image, name, level and stats simultaneously. Page left and right and indicate both position and total. | 82,86 |
| P7.3 · Catch | Offer a combat option at or below 25% HP, only with space among six. Distinguish too healthy from full. Success shows a distinct animation, adds one member and exits without XP. | 87–88 |

## Final project

The [course link](https://cs50.harvard.edu/games/project/) leads through the deadline page to the full brief. There is no ninth lecture or required final starter. These seven groups organize the requirements for rehearsal.

[Deadline and routing](https://cs50.harvard.edu/games/projects/final/) · [Detailed brief and submission](https://cs50.harvard.edu/games/final/)

| Item | Evidence to rehearse | Lessons |
|---|---|---|
| F.1 · Ownership and ambition | Choose a distinct game with greater complexity than prior games. Most logic must be your own handwritten Lua. Reused course work can underpin it but cannot count as new work. | 89–90 |
| F.2 · Runtime | Build and test in LÖVE 11.5 using Lua. Preserve evidence of a clean launch outside the Hub. | 91,94 |
| F.3 · Structure | At least three reachable game states and a cohesive launch, play, ending and quit flow. | 92 |
| F.4 · Outcome | A clear win or indefinite scoring plus a definite loss, playable end to end. | 93–94 |
| F.5 · Provenance | Credit external assets, libraries and other contributions in source or documentation. Identify reused material explicitly. | 90,95 |
| F.6 · Documentation | Multi-paragraph root README.md explains gameplay, implementation choices, complexity and distinction from prior coursework. | 95 |
| F.7 · Handoff | Isolate the final branch, verify root README.md, demonstrate gameplay and complete the official delivery checklist. | 96 |
