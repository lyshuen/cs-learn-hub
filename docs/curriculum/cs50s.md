# CS50 Scratch · Creative Coding Studio

[Source audit](cs50s-audit.md) · [Lesson register](cs50s.csv) · [Execution assessment](cs50s-runtime.md) · [Harvard OpenCourseWare](https://cs50.harvard.edu/scratch/)

**80 lessons.** A new learner directs a harbour scene, gives its actors instructions, adds player controls and turns repeated actions into reusable blocks. The final creation belongs to the learner. Choose any theme and make the interaction understandable to a first-time visitor.

The nine instructional units include 56 concepts, nine builds and nine debugging lessons. Six further workshops guide the same [Project 9](https://cs50.harvard.edu/scratch/projects/9/) that the [Final Project link](https://cs50.harvard.edu/scratch/project/) points to. This is a Hub pacing decision. Harvard sets the assignment criteria.

| Unit | Studio | Lessons | Practice outcome |
| --- | --- | --- | --- |
| 1 · Sprites | Scene designer | [01](#lesson-01)–[06](#lesson-06) · 6 | Wind Watch |
| 2 · Functions | Block playground | [07](#lesson-07)–[14](#lesson-14) · 8 | Beacon Arrival |
| 3 · Events | Event simulator | [15](#lesson-15)–[22](#lesson-22) · 8 | Parcel Pilot |
| 4 · Values | Reporter inspector | [23](#lesson-23)–[30](#lesson-30) · 8 | Talking Postcard |
| 5 · Conditions | Decision lab | [31](#lesson-31)–[39](#lesson-39) · 9 | Tide Gate |
| 6 · Loops | Animation stage | [40](#lesson-40)–[48](#lesson-48) · 9 | Lantern Parade |
| 7 · Variables | Game workshop | [49](#lesson-49)–[57](#lesson-57) · 9 | Harbour Salvage |
| 8 · Abstraction | My Blocks workshop | [58](#lesson-58)–[65](#lesson-65) · 8 | Refit an earlier project |
| 9 · Building from Scratch | Message and clone studio | [66](#lesson-66)–[74](#lesson-74) · 9 | Lantern Relay |
| Final · Final project workshops | Creative portfolio | [75](#lesson-75)–[80](#lesson-80) · 6 | Original Project 9 |

## Shared framework

The [implementation](../../src/courses/cs50s/) uses `cs50s` for the course and `studio` for its workshop. The register captures design intent. See [current capabilities](cs50s-runtime.md#studio-implementation) for the boundary between Hub practice and the full editor. Use [the course framework](../COURSES.md) and [labUnit](../../src/curriculum/lab.ts) with stable IDs from the register. The titles below name the teaching goal. The instrument names are views within a shared editor, stage, trace and notebook.

- **Try** makes a prediction before running a visible starter. **Guide** changes one thing and traces the result. **Apply** gives an independent target with fresh inputs. **Check** specifies what counts as evidence, including observations that need human review.
- **Review 1–4** are four distinct prompts for the shared review slots. Rebuild a small fixture around each question. Provide per-lesson starters, a worked example with different inputs and feedback at the first divergent state. Prerequisites suggest a route without locking direct entry.
- Budget 6–10 minutes per concept, 15–25 minutes per build or debugging session and 20–35 minutes per workshop, plus independent creation. The 240 core steps and 320 reviews yield 560 planned activities. Project 9 is counted once.
- Use one shared, private portfolio. Save a version before each repair. Keep keyboard controls for selecting, inserting, reordering and deleting blocks. Provide equivalent text traces, captions, pause, step, reset and reduced motion. Pair every pointer task with a position control.
- In each project pair compare a successful run, a changed input and a second run starting from a dirty state. A Hub check records practice only. Official work is completed and submitted separately. See the [runtime boundaries](cs50s-runtime.md) before enabling file imports or runtime execution.

## Week 1 · Sprites · Scene designer

[Project 1](https://cs50.harvard.edu/scratch/projects/1/) · Compose a scene with at least three different sprites and at least one backdrop added beyond the default blank.

Count sprite objects, not costumes. Removing the blank after adding a backdrop is different from never adding a backdrop.

<a id="lesson-01"></a>

### 01 · Meet the Stage

`cs50s-stage` · Concept · Stage explorer · Studio · Requires none

Visual programs, block palette, coding area, Stage and sprite selection.

- **Try** · Predict which pane shows the audience view.
- **Guide** · Drag a motion block onto the selected kite’s workspace and click it.
- **Apply** · Select a new tile and move only that actor.
- **Check** · Trace the workspace owner and observe only its tile moving.

**Review 1–4** · Who owns the script? · Where do blocks snap? · What if the Stage is selected? · How would a viewer see only the scene?

Introduce the Scratch Foundation and the relationship between visual and text programs. Keep the palette, workspace and audience view distinguishable at phone width.

<a id="lesson-02"></a>

### 02 · Place a sprite precisely

`cs50s-coordinates` · Concept · Coordinate grid · Studio · Requires [01](#lesson-01)

Origin, signed x and y, names, visibility, size percentages, direction and rotation styles.

- **Try** · Predict the quadrant of (−90,40).
- **Guide** · Drag a kite across the origin and inspect both coordinates.
- **Apply** · Name the kite and place it left of a buoy at half size facing left and upright.
- **Check** · Confirm x is smaller, size is 50% and left-right rotation preserves orientation.

**Review 1–4** · Where is (0,0)? · Which axis rises? · Why did it flip upside down? · How do you hide the marker?

<a id="lesson-03"></a>

### 03 · Choose a cast and costumes

`cs50s-cast` · Concept · Sprite Studio · Model + Scratch · Requires [01](#lesson-01), [02](#lesson-02)

Library search, duplicate, delete, paint, upload, camera option and costume editing.

- **Try** · Count actors when one sprite has three costumes.
- **Guide** · Duplicate an actor, rename the copy and paint one alternate pose.
- **Apply** · Make a two-pose windsock and a separately movable flag using original shapes.
- **Check** · Switching pose preserves actor count and editing the flag leaves the windsock intact.

**Review 1–4** · Does a pose count as an actor? · Which thumbnail is active? · How do you remove a duplicate? · When could an upload replace drawing?

Offer a keyboard alternative to dragging. Camera and upload are discussed through a supplied geometric image.

<a id="lesson-04"></a>

### 04 · Give the scene a setting

`cs50s-backdrops` · Concept · Scene editor · Model + Scratch · Requires [03](#lesson-03)

Stage backdrops, sound library, recording and upload, full screen, local save and load, accounts and sharing.

- **Try** · Predict whether a backdrop moves with an actor.
- **Guide** · Add a painted sky and attach a supplied short effect to the flag.
- **Apply** · Preview full screen, save a private copy and reopen it with the effect still attached.
- **Check** · Check backdrop and sound ownership after reopening and explain the optional account path.

**Review 1–4** · Who owns the sky? · Where is the sound stored? · How do you recover a local copy? · Which sharing step needs an account?

Demonstrate an original effect, its waveform and a text cue. Cover local files and optional online sharing without recording or signing in.

<a id="lesson-05"></a>

### 05 · Build Wind Watch

`cs50s-harbour-build` · Build · Scene editor · Studio + Scratch · Requires [02](#lesson-02), [03](#lesson-03), [04](#lesson-04)

Project 1 scene composition and asset inventory.

- **Try** · Count distinct sprites and backdrops in a blank project.
- **Guide** · Place a kite, windsock and buoy without covering the horizon.
- **Apply** · Compose a different harbour with three distinct sprites and a new painted backdrop alongside the blank one.
- **Check** · Inventory at least three distinct actors and confirm the additional backdrop exists and displays.

**Review 1–4** · Can two actors suffice? · Which layer is the setting? · Do costumes count here? · How would you stage a park?

<a id="lesson-06"></a>

### 06 · Debug Wind Watch

`cs50s-harbour-debug` · Debug · Asset inspector · Studio + Scratch · Requires [05](#lesson-05)

Project 1 duplicate assets, hidden sprites and save integrity.

- **Try** · Spot why a scene with three visible drawings has only two sprites.
- **Guide** · Separate a painted prop from the backdrop and restore the missing background.
- **Apply** · Repair a fresh scene, export it and reopen to audit every actor.
- **Check** · Compare actor names, counts, backdrop inventory and visible positions after reload.

**Review 1–4** · What if a sprite is hidden? · How many actors persisted? · Which drawing needs separating? · What would you verify on another device?

## Week 2 · Functions · Block playground

[Project 2](https://cs50.harvard.edu/scratch/projects/2/) · Create an animation using at least one block in each of Motion, Looks and Sound.

A printed sound caption alone does not demonstrate the Sound category. Inspect connected blocks and replay from a different starting pose.

<a id="lesson-07"></a>

### 07 · Give precise commands

`cs50s-commands` · Concept · Block Playground · Studio · Requires [02](#lesson-02)

Functions as actions, numeric inputs, step distance and clockwise or counterclockwise turns.

- **Try** · Predict a ten-step move while facing right.
- **Guide** · Change the input and reverse the turn direction.
- **Apply** · Move a beacon farther in the same heading before a quarter turn.
- **Check** · Compare distance and final heading independently.

**Review 1–4** · What does zero move? · Which slot sets distance? · What reversed the turn? · How do you face south from east?

Compare heading-relative movement, clockwise and anticlockwise turns and negative steps. The direction dial uses 90 for right.

<a id="lesson-08"></a>

### 08 · Read a stack from top to bottom

`cs50s-scripts` · Concept · Execution Inspector · Studio · Requires [07](#lesson-07)

Snapping, order, running a stack, deleting blocks, comments and random position.

- **Try** · Predict whether turning before moving changes the endpoint.
- **Guide** · Snap two commands, reorder them and annotate intent.
- **Apply** · Add a random starting position followed by a fixed turn and remove a redundant step.
- **Check** · Trace the ordered actions and show that removing a comment leaves behaviour unchanged.

**Review 1–4** · Can a loose block run in this stack? · Which action runs first? · Why is the start unpredictable? · Where would you explain a tricky turn?

Practice disconnecting, duplicating and deleting stacks. Explain why comments can change without changing the output.

<a id="lesson-09"></a>

### 09 · Make travel visible

`cs50s-glide` · Concept · Motion stage · Studio · Requires [02](#lesson-02), [08](#lesson-08)

Absolute coordinates, go to, glide duration and repeatable initialization.

- **Try** · Predict which stops appear in an instant route.
- **Guide** · Replace jumps with timed glides between signed corners.
- **Apply** · Create a three-leg route that starts at the same dock on every replay.
- **Check** · Observe three visible legs and the same final coordinates from two different prior states.

**Review 1–4** · What if duration is zero? · Which stop is second? · Why does replay drift? · How would you slow the final leg?

<a id="lesson-10"></a>

### 10 · Pace a scene

`cs50s-dialogue` · Concept · Animation timeline · Studio · Requires [04](#lesson-04), [09](#lesson-09)

Speech bubbles, timed say, costume changes, visibility and backdrop transitions.

- **Try** · Predict which of two immediate lines survives.
- **Guide** · Add a duration and synchronize the next pose with arrival.
- **Apply** · Stage a two-setting entrance and exit with a readable line and restored opening costume.
- **Check** · Trace speech duration, pose, backdrop and final visibility across two runs.

**Review 1–4** · What if the first line is untimed? · Which pose opens? · Why is the actor invisible? · How would a second setting change the story?

Contrast immediate and timed speech. Restore the starting backdrop, costume, visibility and position before replay.

<a id="lesson-11"></a>

### 11 · Wait for the cue

`cs50s-sound` · Concept · Sound timeline · Model + Scratch · Requires [04](#lesson-04), [08](#lesson-08)

Sound selection, start sound, play until done, wait and sequencing.

- **Try** · Predict whether a light appears before an effect ends.
- **Guide** · Compare a fixed wait with waiting for the effect to finish.
- **Apply** · Chain a short original effect, a pause and a visual response.
- **Check** · Vary the effect length and verify the response follows completion plus the pause.

**Review 1–4** · What if the pause is zero? · When does the next block run? · Why did the effects overlap? · How could a caption show this timing?

Compare a nonblocking sound start with playing until done and an explicit pause. Test with audio muted.

<a id="lesson-12"></a>

### 12 · Explore music and pen extensions

`cs50s-extensions` · Concept · Extension bench · Model + Scratch · Requires [08](#lesson-08), [11](#lesson-11)

Extension picker, instrument, note, beats and tempo, pen down, pen up, erase and colour.

- **Try** · Predict how doubling tempo affects one beat.
- **Guide** · Compare two single-note durations visually, then lower the pen for a turn.
- **Apply** · Draw two disconnected coloured paths with a silent beat indicator and clean replay.
- **Check** · Confirm pen-up transit leaves no mark, reset clears trails and a faster tempo shortens a beat.

**Review 1–4** · Does pen up erase? · How long is a beat at 60 BPM? · Why are the paths joined? · What changes the instrument?

Teach note, instrument, beats and tempo using isolated sounds and a visual clock. Change pen colour and distinguish erase from pen up. Use native Scratch for extension fidelity.

<a id="lesson-13"></a>

### 13 · Build Beacon Arrival

`cs50s-beacon-build` · Build · Animation timeline · Studio + Scratch · Requires [09](#lesson-09), [10](#lesson-10), [11](#lesson-11)

Project 2 Motion, Looks and Sound integration.

- **Try** · Identify the three categories needed for a landing.
- **Guide** · Glide a courier into view and change its pose on arrival.
- **Apply** · Animate a new delivery with visible travel, a readable message and an original sound cue.
- **Check** · Run from start and observe a reachable action in each required category.

**Review 1–4** · Can a silent wait count as Sound? · When does the pose change? · Which block moves the courier? · How would you announce departure?

<a id="lesson-14"></a>

### 14 · Debug Beacon Arrival

`cs50s-beacon-debug` · Debug · Execution Inspector · Studio + Scratch · Requires [13](#lesson-13)

Project 2 missing connections and replay state.

- **Try** · Find a sound block stranded beside the stack.
- **Guide** · Reconnect it and inspect the order of two overwritten bubbles.
- **Apply** · Repair a second animation that starts hidden and loses its last line.
- **Check** · Both runs show travel, the intended line and a triggered sound in order.

**Review 1–4** · What if the sprite starts hidden? · Which sound runs? · Why did text vanish? · How would you audit another scene?

## Week 3 · Events · Event simulator

[Project 3](https://cs50.harvard.edu/scratch/projects/3/) · Let a player steer a sprite with arrow keys. Include at least two events.

One key hat with two motion blocks still handles one event. Test the two keys independently.

<a id="lesson-15"></a>

### 15 · Start scripts together

`cs50s-flag` · Concept · Event Simulator · Studio · Requires [08](#lesson-08), [10](#lesson-10)

Event hats, green flag, parallel scripts, stop and replay.

- **Try** · Predict which sprites respond to one flag click.
- **Guide** · Attach two independent flag stacks and compare their start times.
- **Apply** · Initialize two actors with distinct starting poses and overlapping actions.
- **Check** · Both stacks start on the flag and reset on the next run regardless of previous positions.

**Review 1–4** · What if one hat is missing? · Which actions overlap? · Does stack placement impose order? · How would you restart a race?

Do not depend on a particular order between independent start scripts. Compare overlap with an intentional wait.

<a id="lesson-16"></a>

### 16 · Make each object respond

`cs50s-click` · Concept · Event Simulator · Studio · Requires [04](#lesson-04), [11](#lesson-11), [15](#lesson-15)

Sprite clicks, per-sprite actions, button sprites, backdrop selection and sound pads.

- **Try** · Predict what happens when the inactive pad is clicked.
- **Guide** · Bind two sprites to different settings and effects.
- **Apply** · Create a pair of clickable scene selectors with independent visual responses.
- **Check** · Click both in reverse order and verify each selects only its own scene.

**Review 1–4** · What if the Stage is clicked? · Which actor heard the click? · Why do both pads sound alike? · How would you build a doorbell?

<a id="lesson-17"></a>

### 17 · Steer with keys

`cs50s-keys` · Concept · Control deck · Studio · Requires [02](#lesson-02), [15](#lesson-15)

Key events, arrow keys, signed changes in x and y, heading and rotation style.

- **Try** · Predict the displacement after left then up.
- **Guide** · Map opposite arrows to opposite deltas and set a left-right facing style.
- **Apply** · Steer an upright paper boat in four directions and trigger a space-key signal.
- **Check** · Opposite pairs cancel and the signal changes neither coordinate.

**Review 1–4** · What if no key is pressed? · Which axis did down change? · Why is left moving right? · How would you add a horn?

<a id="lesson-18"></a>

### 18 · Set size from an event

`cs50s-scale` · Concept · Control deck · Studio · Requires [15](#lesson-15), [17](#lesson-17)

Number keys, absolute versus relative size and repeated input.

- **Try** · Predict the size after two identical preset presses.
- **Guide** · Compare setting 75% with changing size by 75.
- **Apply** · Create small, standard and large views on three keys.
- **Check** · A repeated preset gives the same size and another key restores 100%.

**Review 1–4** · What if you press twice? · Which key restores size? · Why does the image keep growing? · How would you make zoom steps?

<a id="lesson-19"></a>

### 19 · Listen for a threshold

`cs50s-threshold` · Concept · Sensor simulator · Model + Scratch · Requires [15](#lesson-15), [18](#lesson-18)

Loudness reporter, microphone permission, threshold crossings and timer events.

- **Try** · Predict the response at exactly 30 for a greater-than-30 trigger.
- **Guide** · Feed synthetic readings 29, 30, 31, 32, 28 and 31.
- **Apply** · Grow a signal once per upward crossing and offer an elapsed-time alternative.
- **Check** · Record two crossings and demonstrate the no-microphone route.

**Review 1–4** · Does equality trigger? · Which reading re-arms it? · Why is a steady high value quiet? · How could a timer replace input?

Use supplied loudness samples below, at and above the threshold. Explain microphone access without requesting it. Show threshold crossing and timer reset separately.

<a id="lesson-20"></a>

### 20 · Coordinate replies and scene changes

`cs50s-scene-events` · Concept · Event timeline · Studio · Requires [15](#lesson-15), [16](#lesson-16), [19](#lesson-19)

Green-flag timer reset, timed responses and backdrop-switch hats.

- **Try** · Predict when a delayed response starts after a restart.
- **Guide** · Trace a flag script and a separate timer-triggered scene switch.
- **Apply** · Make a second actor react only when the lagoon appears.
- **Check** · Reset midway and verify the new timeline starts at zero and the actor reacts to the named setting.

**Review 1–4** · What if the timer resets early? · Which event starts the reply? · Why does the wrong scene respond? · How could a sunset cue lights?

<a id="lesson-21"></a>

### 21 · Build Parcel Pilot

`cs50s-pilot-build` · Build · Control deck · Studio + Scratch · Requires [17](#lesson-17), [20](#lesson-20)

Project 3 arrow inputs and multiple event handlers.

- **Try** · Predict the route from a three-key sequence.
- **Guide** · Wire two arrow hats to the same pilot sprite.
- **Apply** · Navigate a new parcel to two marked stops using at least two distinct arrow events.
- **Check** · Replay two key orders and inspect the pilot position after each press.

**Review 1–4** · What does one handler miss? · Which key reaches stop two? · Why did the parcel rotate? · How would vertical controls work?

<a id="lesson-22"></a>

### 22 · Debug Parcel Pilot

`cs50s-pilot-debug` · Debug · Event timeline · Studio + Scratch · Requires [21](#lesson-21)

Project 3 wrong owner, duplicate mappings and directional mistakes.

- **Try** · Trace two arrow keys that move the same way.
- **Guide** · Find the duplicate key menu and incorrect sign.
- **Apply** · Repair a route where a background prop moves instead of the pilot.
- **Check** · Both arrows move only the intended sprite and opposite inputs restore its starting point.

**Review 1–4** · What if both hats listen for left? · Who moved first? · Which sign is wrong? · How would a second player avoid interference?

## Week 4 · Values · Reporter inspector

[Project 4](https://cs50.harvard.edu/scratch/projects/4/) · Ask the player questions and use ask-and-wait, answer and join in the interaction.

A fixed greeting can look convincing. Try two different replies and inspect the reporter feeding the joined output.

<a id="lesson-23"></a>

### 23 · Read live values

`cs50s-reporters` · Concept · Reporter inspector · Studio · Requires [07](#lesson-07), [17](#lesson-17)

Literal inputs, oval reporter shape, number and text values, x position, y position and direction.

- **Try** · Predict the reported x after moving right.
- **Guide** · Drop live position into a speech input and change location.
- **Apply** · Show current heading and y on demand in separate messages.
- **Check** · Move and rotate twice to verify that each value is read again.

**Review 1–4** · What is x at the centre? · Which slot accepts a reporter? · Why is the number stale? · How could you report size?

Make the rounded reporter shape tangible. A reporter supplies a value to another block, while a command belongs in a stack.

<a id="lesson-24"></a>

### 24 · Compute travel from size

`cs50s-arithmetic` · Concept · Reporter inspector · Studio · Requires [18](#lesson-18), [23](#lesson-23)

Arithmetic operators, nested inputs, size and calculated step lengths.

- **Try** · Predict travel for a 50% sprite using size divided by ten.
- **Guide** · Contrast addition, subtraction, multiplication and division with small inputs.
- **Apply** · Make a sprite step proportionally at three different sizes.
- **Check** · At 50%, 100% and 200% verify moves of 5, 10 and 20 along the chosen heading.

**Review 1–4** · What if size doubles? · Which operation runs first? · Why did travel become huge? · How could you halve the stride?

<a id="lesson-25"></a>

### 25 · Build a readable position label

`cs50s-join` · Concept · Text composer · Studio · Requires [23](#lesson-23), [24](#lesson-24)

Join, nested text, coordinate formatting and spaces.

- **Try** · Predict how joining 2 and 5 differs from adding them.
- **Guide** · Nest a comma and space between x and y.
- **Apply** · Display both coordinates with a new prefix as the sprite moves.
- **Check** · Verify exact separators including minus signs and zero.

**Review 1–4** · What if x is negative? · Which join runs inside? · Where is the missing space? · How would you label a score?

<a id="lesson-26"></a>

### 26 · Sample and round

`cs50s-random` · Concept · Reporter inspector · Studio · Requires [19](#lesson-19), [23](#lesson-23)

Random integer ranges, random heading, timer and rounding.

- **Try** · Predict possible headings for a 0 to 90 picker.
- **Guide** · Inspect sampled directions and compare raw time with rounded seconds.
- **Apply** · Aim a spinner within a new range and report elapsed time as a whole number.
- **Check** · Test range bounds and rounded sample times without demanding a particular random sequence.

**Review 1–4** · Can a bound be drawn? · What does 2.8 become? · Must every draw differ? · How would you time a lap?

Compare several bounded draws, including endpoints. Check a permitted range rather than requiring a particular random run.

<a id="lesson-27"></a>

### 27 · Pause for an answer

`cs50s-ask` · Concept · Input simulator · Studio · Requires [23](#lesson-23), [25](#lesson-25)

Ask and wait, answer, most recent response, numeric movement and axis setters.

- **Try** · Predict which response remains after two prompts.
- **Guide** · Use the first answer to set x before asking for y.
- **Apply** · Collect signed coordinates in order and then ask how many steps to move.
- **Check** · Trace three different replies and confirm position before and after the final move.

**Review 1–4** · What if x is zero? · Which answer remains? · Why are x and y identical? · How would a typed distance guide a boat?

<a id="lesson-28"></a>

### 28 · Let answers change the scene

`cs50s-choices` · Concept · Input simulator · Studio · Requires [10](#lesson-10), [27](#lesson-27)

Costume names and numbers, named backdrops and answer-driven selection.

- **Try** · Predict which named backdrop matches dusk.
- **Guide** · Match a typed costume choice to a renamed pose.
- **Apply** · Use successive prompts to choose both a sail design and a time of day.
- **Check** · Two valid input pairs independently change costume and background with no lost answer.

**Review 1–4** · Which names are valid? · Which reply selects the alternate costume? · Why did the backdrop stay put? · How would you let a visitor choose weather?

Try a costume name, a numeric selection and a backdrop name. Route each answer before asking another question.

<a id="lesson-29"></a>

### 29 · Build a Talking Postcard

`cs50s-postcard-build` · Build · Text composer · Studio + Scratch · Requires [25](#lesson-25), [27](#lesson-27), [28](#lesson-28)

Project 4 typed input, ask and wait, answer and join.

- **Try** · Predict the greeting for a fictional island name.
- **Guide** · Join a welcome phrase to a typed answer.
- **Apply** · Create a new interactive postcard asking for a destination and displaying it in a sentence.
- **Check** · Observe the pause and trace the reply through answer into join on two different runs.

**Review 1–4** · What if the reply has spaces? · Which block pauses? · Why is the message constant? · How could you personalize a ticket?

<a id="lesson-30"></a>

### 30 · Debug a Talking Postcard

`cs50s-postcard-debug` · Debug · Execution Inspector · Studio + Scratch · Requires [29](#lesson-29)

Project 4 overwritten answers, missing delimiters and disconnected reporters.

- **Try** · Spot the destination replaced by a second reply.
- **Guide** · Move the destination output ahead of the next question and restore spacing.
- **Apply** · Repair a fresh two-prompt card without introducing stored variables.
- **Check** · Distinct inputs appear in the intended lines and all three required block types run.

**Review 1–4** · What if both replies match? · Which answer is current? · Why are the words fused? · How would you test a survey?

## Week 5 · Conditions · Decision lab

[Project 5](https://cs50.harvard.edu/scratch/projects/5/) · Make choices affect the outcome. Include both a standalone if and a separate if/else.

Test both choices and also a case where the standalone guard is false. A single two-way branch cannot satisfy both block requirements.

<a id="lesson-31"></a>

### 31 · A question with two answers

`cs50s-boolean` · Concept · Decision lens · Studio · Requires [30](#lesson-30)

Boolean expressions, hexagonal sockets, single-branch if.

- **Try** · Predict whether pressing Space rings a bell while the pointer is away.
- **Guide** · Drag touching pointer into the guard and step through both paths.
- **Apply** · Add a hover-only label to a buoy on keypress.
- **Check** · Only a press over the buoy shows a new label.

**Review 1–4** · What if the pointer leaves? · Which shape fits if? · Why did hover alone do nothing? · How could a map pin respond?

<a id="lesson-32"></a>

### 32 · Which object touched the ferry?

`cs50s-contact` · Concept · Collision stage · Studio · Requires [31](#lesson-31)

Touching another sprite, event timing, target menus.

- **Try** · Overlap a ferry with a buoy and press a test key.
- **Guide** · Switch the sensor from pointer to a named sprite.
- **Apply** · Detect contact with a dock even when the pointer is elsewhere.
- **Check** · Dock overlap triggers a signal and buoy-only contact does not.

**Review 1–4** · What if both overlap? · Which sprite senses contact? · What if the wrong name is selected? · How would you detect a parcel pickup?

<a id="lesson-33"></a>

### 33 · Read a painted boundary

`cs50s-paint-test` · Concept · Palette sampler · Model + Scratch · Requires [31](#lesson-31)

Touching color, color sliders, eyedropper, backdrop design.

- **Try** · Guess which of two similar stripes raises a warning.
- **Guide** · Sample the painted border then move across it in small steps.
- **Apply** · Make a rover announce a marked crossing.
- **Check** · Only the sampled stripe triggers the announcement in two trials.

**Review 1–4** · What if the stripe changes shade? · Which pixel did you sample? · Why did the second stripe fail? · How would you mark a finish line?

Provide an eyedropper, labelled swatches and high-contrast outlines. Test a nearby colour as well as an exact match.

<a id="lesson-34"></a>

### 34 · Catch the exact size

`cs50s-size-test` · Concept · Property monitor · Studio · Requires [31](#lesson-31)

Equality, size reporter, update before test, hide and sound.

- **Try** · Start at 80 percent and grow by 10 per click.
- **Guide** · Trace growth to 120 then compare a step of 15.
- **Apply** · Make a lantern flash once at a reachable target and restore its starting state.
- **Check** · Fourth click at step 10 fires the effect and restart reveals the lantern.

**Review 1–4** · Can steps of 15 reach 120? · When does size change? · Why might equality never fire? · How could a gauge signal full?

<a id="lesson-35"></a>

### 35 · Two routes and a middle case

`cs50s-branch` · Concept · Branch tracer · Studio · Requires [31](#lesson-31)

Ask and wait, answer, greater than, less than, if/else, nesting.

- **Try** · Classify a tide reading above or below zero.
- **Guide** · Test zero and nest a second comparison in the fallback.
- **Apply** · Label negative, zero and positive temperatures distinctly.
- **Check** · Inputs −2, 0 and 3 each produce exactly one correct label.

**Review 1–4** · Where does zero go? · Which test runs second? · Why is a false positive test insufficient? · How could you classify altitude?

<a id="lesson-36"></a>

### 36 · Judge a timed crossing

`cs50s-race-clock` · Concept · Race replay · Studio · Requires [32](#lesson-32), [35](#lesson-35)

Touching edge, timer, rounding, nested tests.

- **Try** · Predict a result for a finish at 4.8 seconds.
- **Guide** · Compare rounding for display with testing raw time against 5.
- **Apply** · Reset the boat and clock then judge a finish only at the far edge.
- **Check** · A 4.8 second finish qualifies, 5 does not and midcourse produces nothing.

**Review 1–4** · What happens at exactly 5? · When is the timer sampled? · Why can rounding change the verdict? · How would you time a relay?

<a id="lesson-37"></a>

### 37 · Navigate the breakwater

`cs50s-wall-test` · Concept · Maze designer · Studio · Requires [33](#lesson-33), [35](#lesson-35)

Stage paint, four arrow handlers, signed x and y changes, wall recovery.

- **Try** · Draw a thick barrier and try a five-step move.
- **Guide** · Duplicate the right handler for other axes and compare random recovery with a safe start.
- **Apply** · Build a four-way path that returns a boat to safe water on contact.
- **Check** · Every direction checks color after moving and a reset ends outside the wall.

**Review 1–4** · Can a thin wall be skipped? · Which moves change y? · Why might random recovery fail? · How would you mark shallow water?

Paint a wall and test every axis. Compare the lecture’s random return with a safe checkpoint and explain why random repositioning can hit a wall again.

<a id="lesson-38"></a>

### 38 · Build the Tide Gate

`cs50s-gate-build` · Build · Story builder · Studio + Scratch · Requires [34](#lesson-34), [35](#lesson-35), [36](#lesson-36), [37](#lesson-37)

Project 5, player choice, distinct single and double branches.

- **Try** · Choose a passenger or cargo route and predict the signs.
- **Guide** · Wire an if/else route response and a separate if for a warning.
- **Apply** · Create a new gate scene with two destinations and an optional warning.
- **Check** · Trace both destinations and show a case where the separate warning stays silent.

**Review 1–4** · What if no warning is needed? · Which choice selects cargo? · Can one if/else satisfy both requirements? · How would an airport gate differ?

<a id="lesson-39"></a>

### 39 · Debug the Tide Gate

`cs50s-gate-debug` · Debug · Trace recorder · Studio + Scratch · Requires [38](#lesson-38)

Project 5, reachable guards, branch coverage, independent handoff.

- **Try** · Replay a scene where every passenger gets the same message.
- **Guide** · Find the unconditional message and move it into the proper arm.
- **Apply** · Repair a second gate with a missing single-branch test and replay three choices.
- **Check** · Both required block types run in context and each choice has the documented effect.

**Review 1–4** · What if the choice is blank? · What ran after the branch? · Why is a detached if insufficient evidence? · How would you test a ticket kiosk?

## Week 6 · Loops · Animation stage

[Project 6](https://cs50.harvard.edu/scratch/projects/6/) · Repeat a behaviour and include both a forever loop and a counted repeat loop.

Repeat-until alone covers neither required form. Check finite completion while a separate script keeps running.

<a id="lesson-40"></a>

### 40 · One start, many passes

`cs50s-continuous` · Concept · Loop stepper · Studio · Requires [39](#lesson-39)

Flag, forever, continuous motion, stop.

- **Try** · Compare a single move with a repeating one.
- **Guide** · Step through the first three passes before stopping.
- **Apply** · Make a beacon sweep repeatedly from one flag click.
- **Check** · Movement continues without repeated input and Stop halts it.

**Review 1–4** · What happens at the edge? · Where does the next pass begin? · Can a block below forever run? · How would you animate a conveyor?

<a id="lesson-41"></a>

### 41 · Turn at the shoreline

`cs50s-bounce` · Concept · Motion stage · Studio · Requires [40](#lesson-40)

Edge bounce, direction, rotation style, repeated turning.

- **Try** · Watch a sprite stall at an edge.
- **Guide** · Add edge bounce and left-right rotation, then compare a small turn each pass.
- **Apply** · Create an upright patrol and a separate curved route.
- **Check** · Patrol reverses at both edges and the curved path changes heading every pass.

**Review 1–4** · What if the turn is zero? · When does direction reverse? · Why is the patrol upside down? · How would you animate a satellite?

<a id="lesson-42"></a>

### 42 · Set the pace of a walk

`cs50s-frames` · Concept · Costume timeline · Studio · Requires [41](#lesson-41)

Next costume, movement, waits, frame pacing.

- **Try** · Count costume changes in a short replay.
- **Guide** · Pair a move and costume switch with a short wait inside forever.
- **Apply** · Animate a seabird crossing the stage with two distinct poses.
- **Check** · Each pass advances the pose and position with a visible pause.

**Review 1–4** · What if there is one costume? · Which pose follows the last? · Why is the walk flickering? · How would a slow wheel turn?

<a id="lesson-43"></a>

### 43 · Follow a moving pointer

`cs50s-tracking` · Concept · Direction monitor · Studio · Requires [40](#lesson-40)

Point towards, live pointer position, continuous pursuit.

- **Try** · Predict what happens when the pointer moves after launch.
- **Guide** · Move point towards from initialization into the repeating stack.
- **Apply** · Build a guide that follows a visitor through three turns.
- **Check** · The guide changes heading at each turn without another flag click.

**Review 1–4** · What if the target is stationary? · When is direction sampled? · Why did the guide keep going straight? · How would you follow another sprite?

<a id="lesson-44"></a>

### 44 · Listen for a nearby visitor

`cs50s-proximity` · Concept · Sensor timeline · Studio · Requires [43](#lesson-43)

Distance reporter, threshold, repeated if, sound until done.

- **Try** · Start outside a 100-unit zone and move closer later.
- **Guide** · Compare a single check with repeated sensing and a blocking cue.
- **Apply** · Make a station give a visible or audible alert only inside the zone.
- **Check** · At 99 a cue begins, at 100 none begins and leaving prevents a new cue.

**Review 1–4** · Does exactly 100 count? · When can the next sound start? · Why did a late arrival go unnoticed? · How would a parking sensor behave?

<a id="lesson-45"></a>

### 45 · Repeat a requested number

`cs50s-finite` · Concept · Counter strip · Studio · Requires [40](#lesson-40)

Fixed repeat, numeric answer as count, continuation.

- **Try** · Predict how many flashes precede a closing sign.
- **Guide** · Replace a fixed count with a whole-number answer.
- **Apply** · Build a signal that flashes the requested number of times then displays Done.
- **Check** · Counts 0, 1 and 4 produce exactly those flashes and one final sign.

**Review 1–4** · What does zero skip? · Which blocks run once? · Why does Done repeat? · How would you count camera flashes?

<a id="lesson-46"></a>

### 46 · Grow until a target is met

`cs50s-until` · Concept · Loop stepper · Studio · Requires [34](#lesson-34), [45](#lesson-45)

Repeat until, pretest, termination, reset.

- **Try** · Compare ten growth steps with a target-based stop.
- **Guide** · Trace 100 to 200 by tens and identify the different 250 target in the notes prose.
- **Apply** · Make a rising marker finish safely even when increments skip the exact threshold.
- **Check** · Starting at the goal runs zero times and overshooting terminates with one finish signal.

**Review 1–4** · Can a zero step finish? · How many tens reach 200 from 100? · Why does equality miss a target? · How would you stop a filling tank?

Run two explicit targets, 200 and 250. Begin at 100 and increment by 10. Then try an unreachable equality with a bounded trace.

<a id="lesson-47"></a>

### 47 · Build the Lantern Parade

`cs50s-parade-build` · Build · Animation stage · Studio + Scratch · Requires [42](#lesson-42), [44](#lesson-44), [45](#lesson-45), [46](#lesson-46)

Project 6, parallel scripts, finite and ongoing repetition.

- **Try** · Choose which animation runs continuously and which ends.
- **Guide** · Place a forever patrol and a three-flash repeat in separate flag stacks.
- **Apply** · Create a moving float and a signal that finishes after a fixed burst.
- **Check** · One sprite repeats indefinitely while the other completes exactly three cycles.

**Review 1–4** · Does the patrol continue after the burst? · Which stack finishes? · Why is the burst unreachable under forever? · How would you animate a lighthouse festival?

<a id="lesson-48"></a>

### 48 · Debug the Lantern Parade

`cs50s-parade-debug` · Debug · Trace recorder · Studio + Scratch · Requires [47](#lesson-47)

Project 6, loop boundaries, restart, project checks.

- **Try** · Replay a parade with an endlessly restarting burst.
- **Guide** · Find a repeat inside forever and compare separate event stacks.
- **Apply** · Repair the timing, restore poses on launch and test a second burst count.
- **Check** · Both forever and counted repeat are present and two launches give matching traces.

**Review 1–4** · What if the count becomes one? · Which changes need a reset? · Does repeat until replace counted repeat here? · How would you audit a timed display?

## Week 7 · Variables · Game workshop

[Project 7](https://cs50.harvard.edu/scratch/projects/7/) · Make a playable game where a variable tracks the player’s score.

Start again with a previous score present. One sustained contact should follow the game’s stated scoring rule.

<a id="lesson-49"></a>

### 49 · Remember a visitor count

`cs50s-counter` · Concept · Variable monitor · Studio · Requires [48](#lesson-48)

Make a variable, naming, storage, readout, set versus change.

- **Try** · Predict the count after three clicks.
- **Guide** · Change a repeated assignment to an increment and show the stored number.
- **Apply** · Build a visitor counter with flag initialization and click updates.
- **Check** · Three clicks yield three, then restarting returns zero.

**Review 1–4** · What happens before any clicks? · Which instruction reads old state? · Why does the count stay at one? · How would you count tickets?

<a id="lesson-50"></a>

### 50 · Who can read the total?

`cs50s-scope` · Concept · Scope inspector · Studio · Requires [49](#lesson-49)

Global and sprite-local variables, visibility, monitor checkbox.

- **Try** · Predict whether two kiosks can change the same value.
- **Guide** · Compare a shared total with one private count per sprite.
- **Apply** · Give two counters a common total and separate local values.
- **Check** · Two clicks on A and one on B show total 3 and local values 2 and 1.

**Review 1–4** · Does hiding a monitor erase data? · Where does each variable live? · Why is B missing A’s private name? · How would teams share a match clock?

<a id="lesson-51"></a>

### 51 · Award a point once

`cs50s-collect` · Concept · Collision replay · Studio · Requires [43](#lesson-43), [50](#lesson-50)

Score variable, touching, pursuit, random relocation, initialization.

- **Try** · Count points when a player stays on a token for three passes.
- **Guide** · Move the token after each touch and keep score reset outside forever.
- **Apply** · Score distinct pickups at changing positions and separate player and token after each pickup.
- **Check** · Two distinct contacts yield two points and no contact leaves score unchanged.

**Review 1–4** · What if relocation lands on the player? · Which sprite awards the point? · Why did the score flood upward? · How would you record a checkpoint?

<a id="lesson-52"></a>

### 52 · End a round cleanly

`cs50s-finish` · Concept · Game state monitor · Studio · Requires [51](#lesson-51)

Victory threshold, backdrop state, stop all, reset on flag.

- **Try** · Predict what still moves after a victory message.
- **Guide** · Switch backdrop at the target and stop all scripts.
- **Apply** · Build a three-point finish with a fresh start scene on replay.
- **Check** · The third point ends motion and the next flag restores play at zero.

**Review 1–4** · What happens at two points? · Which change must precede Stop? · Why does the win screen persist? · How would you end a timed quiz?

<a id="lesson-53"></a>

### 53 · Make a buoy bounce

`cs50s-velocity` · Concept · Motion graph · Model + Scratch · Requires [33](#lesson-33), [50](#lesson-50)

Vertical velocity, acceleration, color contact, sign reversal, damping.

- **Try** · Compare falling five units each pass with changing speed.
- **Guide** · Start at zero, change y by speed then reduce speed by one per pass.
- **Apply** · Bounce on a colored platform, reverse downward speed and reduce the rebound.
- **Check** · Before contact the first three displacements are 0, −1, −2 and a −6 impact rebounds at +4 with loss 2.

**Review 1–4** · What if the impact is tiny? · Which update changes position? · Why can repeated contact trap a sprite? · How would lower gravity look?

Plot vertical position and speed separately. Compare sign reversal with reduced rebound and inspect the first contact frame.

<a id="lesson-54"></a>

### 54 · Let the audience adjust size

`cs50s-range` · Concept · Slider lab · Studio · Requires [49](#lesson-49)

Monitor modes, large readout, slider limits, continuous mapping.

- **Try** · Compare watching a value with controlling it.
- **Guide** · Switch to slider mode and set minimum and maximum.
- **Apply** · Map a bounded slider to a sail’s size during playback.
- **Check** · Both endpoints and a middle value visibly update size without restarting.

**Review 1–4** · Can the handle exceed its maximum? · Which block reads the slider? · Why did the size change only once? · How would you control speed?

<a id="lesson-55"></a>

### 55 · Draw a growing spiral

`cs50s-spiral` · Concept · Pen plotter · Model + Scratch · Requires [41](#lesson-41), [49](#lesson-49)

Pen down, erase, heading reset, variable step length, fractional updates.

- **Try** · Compare fixed steps with growing steps at a constant turn.
- **Guide** · Increase the distance by 0.5 after each segment and slow the trace.
- **Apply** · Draw a new spiral that can restart without stray lines.
- **Check** · First distances are 0, 0.5 and 1 and a second run redraws the same path.

**Review 1–4** · What if the increment is zero? · When is the turn applied? · Why did a line join the old end to the start? · How would you reverse the spiral?

Reset pen marks, position, heading and step size. Compare fixed steps with fractional growth after each turn.

<a id="lesson-56"></a>

### 56 · Build Harbour Salvage

`cs50s-salvage-build` · Build · Game workshop · Studio + Scratch · Requires [52](#lesson-52), [53](#lesson-53), [54](#lesson-54), [55](#lesson-55)

Project 7, player input, shared score, feedback.

- **Try** · Plan how steering and collecting affect points.
- **Guide** · Connect movement, contact and a visible counter with one scoring owner.
- **Apply** · Make a game where a pilot collects floating markers and wins at a chosen total.
- **Check** · Three deliberate pickups give three points and a fresh round resets the score.

**Review 1–4** · Can points rise without play? · Who changes the score? · Why is a static score label insufficient? · How would you score a rescue?

<a id="lesson-57"></a>

### 57 · Debug Harbour Salvage

`cs50s-salvage-debug` · Debug · Replay inspector · Studio + Scratch · Requires [56](#lesson-56)

Project 7, score lifecycle, repeated contact, clean restart.

- **Try** · Hold contact for several frames and record a doubled point.
- **Guide** · Find a second scoring script and compare its writes with the primary one.
- **Apply** · Repair duplicate awards and replay two rounds with different pickup orders.
- **Check** · Each pickup adds one, missed markers add none and both rounds begin at zero.

**Review 1–4** · What if two handlers fire together? · Which write clears the total? · Why does reset inside forever fail? · How would a two-player scoreboard differ?

## Week 8 · Abstraction · My Blocks workshop

[Project 8](https://cs50.harvard.edu/scratch/projects/8/) · Revise an earlier creation. Factor a sequence used in multiple places into a custom block.

Keep the earlier version. Show where the routine repeats and compare both versions under the same inputs.

<a id="lesson-58"></a>

### 58 · Four routes to one dock

`cs50s-duplication` · Concept · Script comparison · Studio · Requires [57](#lesson-57)

Duplicated logic, arrow handlers, contact and elapsed time.

- **Try** · Steer a ferry to a buoy from four directions. Which approaches announce arrival?
- **Guide** · Compare the handlers and mark the shared contact check after each move. Keep the signed coordinate updates distinct.
- **Apply** · Relocate the buoy at flag time and add the missing arrival checks to the faulty routes.
- **Check** · Each direction reports the timer on arrival only. Mark all four places a rounding change would affect.

**Review 1–4** · Which arrow alters x negatively? · When should contact be sampled? · Why does one route stay silent? · Where does a repeated finish rule belong?

<a id="lesson-59"></a>

### 59 · Name a shared action

`cs50s-define-arrival` · Concept · My Blocks workbench · Studio · Requires [58](#lesson-58)

Abstraction, definition, body, call sites and sprite ownership.

- **Try** · Create a named block with an empty body. Does its name alone make the ferry signal?
- **Guide** · Move the condition and time display under one definition on the ferry. Connect one caller and step through it.
- **Apply** · Replace the other copies with calls and trace the return to each handler.
- **Check** · Four reachable calls invoke one definition. A move away from the buoy produces no signal.

**Review 1–4** · What does an empty call do? · Which script owns the definition? · Why does a definition alone stay idle? · How would a fifth route share the check?

<a id="lesson-60"></a>

### 60 · Change the report once

`cs50s-single-edit` · Concept · Replay inspector · Studio · Requires [59](#lesson-59)

Maintenance, operator nesting and regression testing.

- **Try** · Compare reports for arrivals at 4.2 and 4.8 seconds.
- **Guide** · Nest round around the timer in the shared body and replay all four directions with a simulated clock.
- **Apply** · Change the shared arrival label, preserving movement and contact behaviour.
- **Check** · Reports show 4 and 5 with the new label from every direction. Underlying time stays unchanged.

**Review 1–4** · What happens at exactly 4 seconds? · Which value gets rounded? · How could one old label survive? · How would you change units centrally?

<a id="lesson-61"></a>

### 61 · Read a signal at a glance

`cs50s-named-phases` · Concept · Phase timeline · Studio · Requires [59](#lesson-59)

Decomposition, descriptive names, loops and timing.

- **Try** · Trace a light growing from 50% by ten increments of 5 and shrinking back after a pause.
- **Guide** · Extract grow and shrink into separate custom blocks while keeping the pause in the caller.
- **Apply** · Reorder two pulses and explain the resulting timeline without reading their bodies.
- **Check** · Trace shows 50%, 100%, a pause and 50% again. The refactor preserves the pause count.

**Review 1–4** · How does removing the pause affect the two signal phases? · Which phase changes size negatively? · Why did the signal shrink twice? · What could a curtain animation name?

<a id="lesson-62"></a>

### 62 · Give a block an input

`cs50s-pulse-input` · Concept · Parameter inspector · Studio · Requires [61](#lesson-61)

Editing a custom block, number or text inputs, labels and arguments.

- **Try** · Compare pulses needing two and six increments. Which part varies?
- **Guide** · Add a count input and a descriptive label. Drag the parameter reporter into repeat and update each caller.
- **Apply** · Make the reverse phase accept its own count. Start at 50%, grow four steps of 5, then shrink two.
- **Check** · Final size is 60%. A zero-count call leaves size unchanged. Changing label text alone preserves output.

**Review 1–4** · How many changes for zero? · Which caller supplies four? · Why is a literal repeat count inflexible? · What could set a blink count?

<a id="lesson-63"></a>

### 63 · Separate distance and appearance

`cs50s-two-inputs` · Concept · Call inspector · Studio · Requires [62](#lesson-62)

Multiple parameters, parameter order and costume choice.

- **Try** · Compare a courier walking eight steps in rain gear with one walking three in sun gear.
- **Guide** · Label two argument slots, bind the first to repetition and the second to a named costume.
- **Apply** · Call the same block twice with changed values. Make the courier change appearance even on a zero-step call.
- **Check** · Two calls move 11 steps altogether in an unobstructed lane. Costume changes independently of distance.

**Review 1–4** · What changes at zero distance? · Which slot chooses clothing? · What breaks if slots swap? · How could two inputs control a stamp?

<a id="lesson-64"></a>

### 64 · Build a refit of an earlier project

`cs50s-refit-build` · Build · Portfolio comparison · Studio + Scratch · Requires [60](#lesson-60), [63](#lesson-63)

Project 8, reuse and preservation of behaviour.

- **Try** · Open a copy of a previous creation. Identify a repeated sequence within one sprite and record two baseline runs.
- **Guide** · Name the common action, separate changing arguments and extract the repeated blocks into a definition.
- **Apply** · Revise your existing project by replacing at least two repeated uses with calls. Save the original and revised versions separately.
- **Check** · Show the repeated source sequence and the new definition and callers. Compare outcomes for both recorded inputs.

**Review 1–4** · What if there is only one occurrence? · Which sprite owns both copies? · Why keep the original version? · Which other repeated action could benefit?

Use a saved project from lessons 05–57. Offer an original Hub practice copy for direct entry. The official task must revise the learner’s own work.

<a id="lesson-65"></a>

### 65 · Debug the refit

`cs50s-refit-debug` · Debug · Regression bench · Studio + Scratch · Requires [64](#lesson-64)

Project 8, equivalence and stale copies.

- **Try** · Change a shared display effect. Find a path that still uses the old sequence.
- **Guide** · Trace one successful call and one stale copy, checking argument order and the next block after each call.
- **Apply** · Repair the missed route and rerun your original and revised projects from identical starting states.
- **Check** · Every intended route uses the shared action. Show preserved outputs and explain a deliberate change before saving the revision.

**Review 1–4** · What happens on a second start? · Where does execution resume? · Why did one route skip the update? · How would you retest a revised story?

## Week 9 · Building from Scratch · Message and clone studio

[Project 9](https://cs50.harvard.edu/scratch/projects/9/) · Create an original project meeting all nine criteria below. Project 9 is the final project.

Inspect the same reopened file for all nine criteria. A fresh project is required here even though Project 8 specifically revises earlier work.

<a id="lesson-66"></a>

### 66 · Pass a cue between speakers

`cs50s-message-cue` · Concept · Message timeline · Studio · Requires [65](#lesson-65)

Broadcast creation, send and receive events, causal timing.

- **Try** · Shorten a lighthouse keeper’s line while a pilot waits a fixed duration. Predict the gap.
- **Guide** · Create a named message and send it after timed speech. Start the pilot’s response with the matching receive event.
- **Apply** · Vary the opening line from one to four seconds and have a lamp respond to the same cue.
- **Check** · Pilot and lamp respond after the line in both runs. No fixed delay is needed in either receiver.

**Review 1–4** · What if the sender is silent? · Who receives a shared cue? · Why does a misspelt cue fail? · What could start a scene change?

<a id="lesson-67"></a>

### 67 · Send commands from onstage controls

`cs50s-control-signals` · Concept · Event router · Studio · Requires [66](#lesson-66)

Sprite clicks, message names, independent controls and movement.

- **Try** · Click two arrow sprites. Predict what happens if both send the same message.
- **Guide** · Give each control a distinct cue and let a lift handle opposite changes in y.
- **Apply** · Add a second control method that sends the same commands. Replay up, up, down in steps of 12.
- **Check** · Both methods leave the lift 12 units above its start. Controls remain fixed.

**Review 1–4** · What is the net change for up then down? · Which sprite owns movement? · Why do both buttons move up? · How would a reset button signal home?

<a id="lesson-68"></a>

### 68 · Let the stage call the crew

`cs50s-stage-signal` · Concept · Stage event monitor · Studio · Requires [66](#lesson-66)

Stage clicks, broadcast fan-out, pointer direction and glide.

- **Try** · Compare a click on empty scenery with a click on a sprite.
- **Guide** · Add a stage click sender and give two sprites matching receivers that point and glide to the pointer.
- **Apply** · Send a crew to two stationary pointer positions in separate runs and note which actor receives each event.
- **Check** · Each stage click causes both actors to face and visit the chosen point. A separate sprite click triggers its own handler.

**Review 1–4** · What if nobody listens? · Which object sends the cue? · Why did only one actor arrive? · How could a stage click start a tour?

<a id="lesson-69"></a>

### 69 · Make temporary copies

`cs50s-clone-start` · Concept · Clone inspector · Studio · Requires [68](#lesson-68)

Original sprite, create clone of myself, clone-start event and random motion.

- **Try** · Create one copy with no motion and inspect the count despite overlapping shapes.
- **Guide** · Assign each new copy a random glide on clone start. Compare the original’s position before and after.
- **Apply** · Launch three paper lantern copies from one fixed source. Trace the original and each copy separately.
- **Check** · One original and three clones exist after three launches. Every destination is in bounds. Coincident positions are valid.

**Review 1–4** · Can two copies overlap? · Which script runs on creation? · Why does the original drift? · Where could temporary copies replace duplicates?

Distinguish design-time duplication from temporary runtime copies. Count the source separately and retain a visible cue for each clone.

<a id="lesson-70"></a>

### 70 · Start a scene in stages

`cs50s-launch-sequence` · Concept · Startup timeline · Studio · Requires [67](#lesson-67), [69](#lesson-69)

Incremental construction, initialization, instructions and hidden templates.

- **Try** · Press the flag twice and look for stale counters or objects appearing during instructions.
- **Guide** · Reset the player position and two counters, hide the source, show instructions and send a launch cue.
- **Apply** · On receipt, create one copy that shows itself at a random horizontal coordinate within a safe interval.
- **Check** · Before launch there are no visible copies. After launch one appears within bounds and the original stays hidden.

**Review 1–4** · What should a restart clear? · When does the first copy appear? · Why is the source also visible? · How could a tutorial delay play?

<a id="lesson-71"></a>

### 71 · Give each copy one outcome

`cs50s-clone-outcomes` · Concept · Collision trace · Studio · Requires [70](#lesson-70)

Repeated movement, contact checks, shared counters, replacement and deletion.

- **Try** · Follow a drifting parcel toward a receiver and toward the edge. Predict the counter changes.
- **Guide** · Trace movement inside a loop. On each terminal contact, count once, create a replacement if play continues and delete the old clone.
- **Apply** · Test delivery, loss and simultaneous contact. State a priority so exactly one outcome wins.
- **Check** · Three controlled trials yield three total outcomes. Each resolved copy disappears and never scores again.

**Review 1–4** · What if both contacts occur together? · Which counter changes on loss? · Why does a score increase every frame? · How would you retire a moving target?

Compare simultaneous edge and player contact, decide priority and delete the copy after one outcome. Log catches and misses independently.

<a id="lesson-72"></a>

### 72 · Stop the whole performance

`cs50s-shutdown` · Concept · Lifecycle monitor · Studio · Requires [71](#lesson-71)

Paced spawning, loss threshold, game-over broadcast, score display and stop all.

- **Try** · Watch two copies when a third miss ends play. Which scripts still move during the result display?
- **Guide** · Add a timed spawning loop, set a shared end state before broadcasting and join the score into a final message.
- **Apply** · Block new actions during the result display and stop all scripts afterward. Repeat with a shorter spawn interval.
- **Check** · The third miss sends one end cue. Score freezes, no new copies appear, and restart resets both counters.

**Review 1–4** · What if two losses coincide? · Which loop creates new actors? · Why does a result screen keep moving? · What other scenes need a shutdown cue?

Compare a delayed game-over message with a continued spawner. Check that final speech finishes and all scripts stop.

<a id="lesson-73"></a>

### 73 · Build the Lantern Relay rehearsal

`cs50s-lantern-build` · Build · Project rehearsal · Studio + Scratch · Requires [65](#lesson-65), [72](#lesson-72)

Project 9 rehearsal, integrated controls, scenes, clones and procedures.

- **Try** · Sketch a start pier, a crossing and a destination. Assign roles to a boat, a lantern source and a guide.
- **Guide** · Use the flag and a broadcast to change scenes. Create a moving light and let a named block check delivery.
- **Apply** · Build an original practice relay with three sprites and three backdrops, scoring, a loop, a decision and an ending.
- **Check** · Identify all nine required features in the practice file. Demonstrate launch, delivery, loss and a visible ending.

**Review 1–4** · Can one actor wear three costumes instead? · Which event launches play? · Why do clones fail to show? · How could this become an interactive story?

<a id="lesson-74"></a>

### 74 · Debug the Lantern Relay rehearsal

`cs50s-lantern-debug` · Debug · Failure replay · Studio + Scratch · Requires [73](#lesson-73)

Project 9 rehearsal, race conditions, repeated play and evidence.

- **Try** · Seed a stale score and a second launch cue. Identify the earliest incorrect state.
- **Guide** · Replay a miss near the finish, inspect duplicate receivers and compare the active clone count across restarts.
- **Apply** · Repair one synchronization fault and one cleanup fault. Export the practice file for a clean replay.
- **Check** · Two independent starts and a restart during play each create one launch sequence. A complete run stops cleanly.

**Review 1–4** · What if the flag is pressed mid-run? · Where did the extra launch originate? · Why is the score carried over? · Which tests suit a different original idea?

## Final project workshops · Creative portfolio

[Project 9](https://cs50.harvard.edu/scratch/projects/9/) · Create an original project meeting all nine criteria below. Project 9 is the final project.

Keep a separate portfolio version for each milestone. The official nine-criterion checklist is in [the audit](cs50s-audit.md#project-9-evidence).

<a id="lesson-75"></a>

### 75 · Plan your own final creation

`cs50s-capstone-intent` · Workshop · Portfolio storyboard · Portfolio review · Requires [74](#lesson-74)

Project 9 final workshop, original scope and acceptance criteria.

- **Try** · Choose a new story, simulation or game and describe what a visitor can do.
- **Guide** · Sketch three scenes and assign a real role to each of three distinct sprites. Map the remaining seven criteria to actions.
- **Apply** · Start a fresh project with your own premise. Record the opening event, interaction, visible state and ending.
- **Check** · Each of the nine requirements has a planned location and a way to demonstrate it. The design is distinct from the rehearsal.

**Review 1–4** · What if there are only two scenes? · Which actor changes state? · Why does a clone fail the sprite count? · How could a visitor control the pace?

<a id="lesson-76"></a>

### 76 · Stage the first playable moment

`cs50s-capstone-scene` · Workshop · Sprite and backdrop inventory · Studio + Scratch · Requires [75](#lesson-75)

Project 9 final workshop, distinct assets, event entry and reset.

- **Try** · Inspect which assets belong to the stage and which belong to sprites.
- **Guide** · Create three distinct sprites and at least three total backdrops. Assign initial positions, visibility and a starting event.
- **Apply** · Make the first visitor action cause a visible transition and establish a route through all scenes.
- **Check** · Inventory shows the required counts. A fresh start restores the opening view from any scene.

**Review 1–4** · Can two costumes count as two backdrops? · Where does the opening event live? · Why is a sprite hidden on replay? · How would a different start screen work?

<a id="lesson-77"></a>

### 77 · Build a responsive interaction

`cs50s-capstone-control` · Workshop · State trace · Studio + Scratch · Requires [76](#lesson-76)

Project 9 final workshop, event, variable, loop, condition and custom block.

- **Try** · Describe a repeated action and predict when its result should change.
- **Guide** · Name the common action, define its body and call it from a reachable script. Initialize a variable and test it inside a loop.
- **Apply** · Implement one complete interaction whose repeated behaviour changes at a clear boundary.
- **Check** · Demonstrate both outcomes of the condition, a visible variable update and a reachable custom-block call. Restart from each outcome.

**Review 1–4** · What occurs at equality? · Which block changes the state? · Why is the procedure unreachable? · What else could the variable represent?

<a id="lesson-78"></a>

### 78 · Coordinate actors and copies

`cs50s-capstone-messages` · Workshop · Message and clone monitor · Studio + Scratch · Requires [77](#lesson-77)

Project 9 final workshop, broadcasts, clone creation and lifetime.

- **Try** · Choose an action requiring coordination and decide which actor should send the cue.
- **Guide** · Connect a sender and receiver, then use an actual clone with independent start behaviour and an explicit end.
- **Apply** · Integrate the interaction into your project and test rapid repeated cues. Keep the source actor available for reuse.
- **Check** · Show a received broadcast and the appearance and retirement of a runtime clone. Repeated use keeps the active count bounded.

**Review 1–4** · What if a cue arrives twice? · Which object created the clone? · Why does the source disappear? · How could a broadcast drive a different scene?

<a id="lesson-79"></a>

### 79 · Rehearse the nine criteria

`cs50s-capstone-audit` · Workshop · Portfolio checklist · Portfolio review · Requires [78](#lesson-78)

Project 9 final workshop, structural review, functional tests and peer feedback.

- **Try** · Ask a new player to start without coaching and record one confusing action.
- **Guide** · Inspect the three sprites, three backdrops, broadcast, clone, custom block, variable, loop, condition and event in the same project.
- **Apply** · Run a normal path, boundary path and restart. Fix the first observed failure and record the replay evidence.
- **Check** · Every criterion has a concrete example. The visitor can complete a route after the revision. Mark Hub checks as practice only.

**Review 1–4** · Can eight criteria pass the final check? · Which evidence shows a live clone? · Why can unused blocks mislead a reviewer? · Which route should a second tester try?

Use the nine-row checklist in the source audit. Also check that reset clears old clones, restores variables and returns to a known scene.

<a id="lesson-80"></a>

### 80 · Save, reopen and hand off Project 9

`cs50s-capstone-handoff` · Workshop · Export checklist · Scratch handoff · Requires [79](#lesson-79)

Project 9 final workshop, Scratch file portability and official verification.

- **Try** · Compare the project title and last saved change with the version running on stage.
- **Guide** · In Scratch save and download the .sb3, review its size and reopen a copy in a clean editor. Keep a backup.
- **Apply** · Replay the final version, then independently follow Harvard’s Project 9 upload instructions and inspect the official result.
- **Check** · The reopened file behaves as intended. Only an official 100% check50 result confirms Project 9. Record fixes and resubmit separately if needed.

**Review 1–4** · What if the archive exceeds 10 MB? · Which version did you reopen? · Why does a local save leave submission pending? · Where would you verify the course record?

Check the live brief for deadlines and upload instructions. Export a local Scratch file. Do not assume a Studio draft is valid for submission.
