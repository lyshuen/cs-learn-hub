# Can a beginner use the idea without help?

Learning quality audit · 1 January 2027 · [original 784 lesson records](curriculum/learning-quality-baseline.csv) · [current lesson records](curriculum/learning-quality.csv)

**Fix the feedback and transfer checks before adding more lessons.** A learner can complete a long sequence of decisions in R, Scratch or 2D without ever having to make the corresponding change independently. The studios offer that opportunity. Required answers and optional practice currently give very different evidence of competence.

The strongest example to copy is Python’s first reservation challenge. It asks a learner to preserve a text identifier while doing arithmetic on a quantity. The first hint narrows the decision, the guide supplies a counterexample, and the learner still has to decide what to convert. The weakest recurring pattern is a hint about the opening example followed by a general rule, even when the learner has moved to a different problem.

## Production changes after the audit

The original findings below describe the audited release. The table below covers the shared framework changes and revisions across all 110 CS50x lessons. The current inventory also includes the published CS50P revision and local CS50 SQL revision.

| Structural check | Audited release | Live revision |
|---|---:|---:|
| Recaps combining challenge and last review feedback | 420 | 0 |
| Recaps matching the final review answer check | 237 | 0 |
| Worked text beginning with the answer twice | 1,581 | 0 |
| Lessons using one opening hint throughout | 451 | 393 |
| Reviews using the opening hint | 2,036 | 1,776 |

The shared recap uses completed work or a separate authored example. The scan detects specific text patterns. It cannot rule out paraphrased spoilers or establish that feedback is effective.

### CS50x revision

- **Teaching and progression.** Each lesson introduces a technique in guided practice. The challenge offers “Try a smaller example” before independent work. Learners can enter a prediction, retry or reveal the reasoning. A worked field is available in guided two-field exercises, with a separate partial trace for the challenge. The lesson order, prerequisites, time labels and graded tasks are unchanged. The extra work is optional.
- **Feedback.** All 816 graded activities now have a first hint distinct within their lesson. Opening-hint reuse in reviews fell from 260/450 to 0/450. A panel identifies which field to revisit and a sequence can identify how far the learner got. Some second-level guides share the lesson principle. Each of the 110 smaller examples recognises a specific likely mistake. Other answers receive a technique reminder, a case correction or a numerical clue when applicable. The practice answer stays in the open page and never enters the learner’s score.
- **Independent work.** Replaced 97 generic prompts with concrete builds, traces and tests. Preserved 13 existing project briefs. The first six lessons use the same material in the initial download and full course. The independent work remains self-reviewed.
- **Sample task.** In “Keep the search interval”, the smaller case probes index 5 in a range from 2 through 8. If a learner keeps 5 after ruling it out, the feedback calls attention to the discarded index. The graded task applies this idea to two remaining positions. The independent task asks for a full trace of an unsuccessful search, with a shrinking range as the check.
- **Verification.** [Unit checks](../tests/learningQuality.test.ts) cover feedback, prompt coverage and the two downloads. [Practice journeys](../journeys/practice.spec.ts) check the misconception, explanation, correction and layout of all 110 smaller examples. [Progress checks](../e2e/lessonPractice.spec.ts) exercise the first lesson, a search lesson and the handoff through the normal course path including reload. Compare this with voluntary learner observations before estimating difficulty or retention.

## CS50P revision · production

[Live Python course](https://cslearnhub.vercel.app/#/learn/p-variables)

All 80 lessons now offer a smaller Python example before the challenge and a separate task to try independently after completion. For instance, the opening lesson asks learners to keep leading zeros in a route code while adding a passenger to a group. Later lessons ask them to test boundaries, repair code and check whether another person can run a project. Learners can skip the extra work. The independent tasks are self-reviewed.

| CS50P check | Before | Live |
|---|---:|---:|
| Distinct first hints counted within each lesson | 346 | 582 |
| Distinct second guides counted within each lesson | 464 | 582 |
| Guides identical to the explanation | 295 | 0 |
| Repeated prompts within lessons | 59 | 0 |

The prediction checker recognizes one anticipated mistake per example and explains the correct output on request. Other responses can get a case check, an off-by-one clue or a reminder of the technique. Predictions stay on the page and leave progress untouched. Selected live coding checks also use the Python error category to suggest a next step. The test-writing exercises retain their separate checks.

The course keeps the same prerequisites, 582 graded activities and answer keys. The new scaffolding changes the support available at each stage. The audit measures wording and automated checks, not learning gains. A beginner study is still needed to judge pacing and independent transfer.

## CS50 SQL revision · local preview

All 62 lessons now move from a technique cue to a graded challenge with an optional prediction, then offer a separate brief for independent work. The first case uses three loans to distinguish a midnight return, an unreturned book and a different unreturned title. Later cases ask learners to trace repeated imports, reason about transaction boundaries and reproduce a report with new records.

- **Smaller examples.** 35 predictions show the inputs as tables, so beginners can inspect the rows without learning setup syntax first. Others use short scripts to show a change in state or a named intermediate result. An automated test runs each example with its displayed data in a fresh SQLite database and verifies its single result. MySQL, PostgreSQL and permission examples use models to reason about behavior. They do not execute on database servers.
- **Feedback.** Every prediction has a response to a likely mistake and optional reasoning. Graded SQL checks distinguish missing and excess rows. In 46 expanded lessons, decision retries now give a clue before explaining the answer. Across 434 activities the number of distinct first hints counted within lessons rose from 204 to 434. Guides identical to the final explanation fell from 322 to zero.
- **Continuity.** The 62 lesson and 434 task IDs, prerequisites, versions and reference answers are unchanged. The optional predictions are temporary and unscored. Independent work is self-reviewed. Automated checks cannot establish whether beginners can transfer the skills without help.

## Evidence and priorities

I looked for four things from a beginner’s seat. Can I explain why the result happened? Does the next exercise add a manageable decision? Do I need to think again when the context changes? After a mistake, can I tell what to try while still doing the reasoning myself?

| Course | Lessons | Tasks incl. reviews | Same Hint throughout¹ | Same Guide throughout¹ | Reviews reusing opening Hint | Reused prompt² | Recap from feedback³ | First teaching change |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| CS50x | 110 | 816 | 58 | 0 | 260/450 | 0 | 67 | Adapt misconception hints to the current operation |
| CS50P | 80 | 582 | 0 | 0 | 0/320 | 59 | 59 | Bridge recognition and independent test writing |
| CS50 SQL | 62 | 434 | 0 | 0 | 0/248 | 0 | 46 | Separate row selection, missing data and compound conditions |
| CS50W | 88 | 616 | 0 | 48 | 0/352 | 0 | 68 | Ask for a working handover |
| CS50 AI | 96 | 672 | 45 | 45 | 384/384 | 0 | 96 | Teach state traces before search implementation |
| CS50 Cybersecurity | 84 | 588 | 84 | 84 | 336/336 | 0 | 84 | Ask for evidence and a trade-off |
| CS50R | 88 | 616 | 88 | 88 | 352/352 | 296 | 0 | Require a changed input and an observed result |
| CS50 Scratch | 80 | 560 | 80 | 80 | 320/320 | 80 | 0 | Have learners change and replay a scene |
| CS50 2D | 96 | 672 | 96 | 96 | 384/384 | 358 | 0 | Connect predictions to an editable game behaviour |
| **Total** | **784** | **5,556** | **451** | **441** | **2,036/3,146** | **793** | **420** | |

1. Number of lessons with one distinct text at that level across every step and review. Both levels stay fixed in **393 lessons**. The two levels can differ from each other.
2. Tasks whose prompt string occurs elsewhere in the course, counting every occurrence. Different code, inputs and options can make the same wording useful. Unique prompts can still require identical decisions.
3. The entire optional “Go a little deeper” text equals the challenge explanation followed by the last review explanation. A useful worked example can still appear there.

### Fix in this order

1. **Preserve independent review.** In 237 recaps the last review explanation begins with its literal expected answer of at least four characters and appears in full before that review (87 AI, 84 Cybersecurity, 66 Web). For example, the first AI recap names the quantity required in the later lift question. A learner opening the optional panel could recall the phrase without identifying the state variable. Use a different worked example and a contrasting failure case. Check that the learner can explain the later answer on a fresh example. Review all 420 generated recaps, including ones the literal check misses.
2. **Make help respond to the current error.** Start with the 393 lessons above. Give one observable clue, then a partial trace or comparison, then the worked reasoning. Preserve the answer at “Show solution”. In 1,581 tasks the worked text starts by printing the expected response twice (621 AI, 504 Cybersecurity, 456 Web). Remove the duplicate. In 719 tasks “Guide me” exactly equals the explanation. Inspect whether reasoning remains for the learner, especially in SQL (322) and Python (295). Equality alone does not establish a spoiler.
3. **Require one small demonstration at each major transition.** All 2,436 graded activities across Cybersecurity, R, Scratch and 2D use choice groups. Multiple groups can require both a result and a reason. Keep prediction as a low-pressure start. Replace one repeated decision per unit with a change, observation and explanation. Provide a small editable starter and a lightweight fallback where a runtime is unavailable. Record self-review separately from a successful run.
4. **Pilot progression edits** in SQL’s first lesson, Python’s first testing boundary and AI’s first search sequence. Keep established lesson IDs. Split decisions inside the existing lesson first. Check the amount of help needed on the next example before adding material.

## Course walkthroughs

Each heading lists the opening, midpoint and final lesson positions used in the browser. Additional adjacent examples come from the curriculum. The proposed hints and checks below are editorial recommendations.

### CS50x · 1, 56, 110

- **Depth and progression.** In `bits` the learner constructs a signal, crosses a binary carry and reads a five-light rainfall value. The failed initial attempt reports the remaining amount. That makes place value visible. `queues` to `trees` changes the question from order of removal to how insertion order changes shape. Trying sorted and middle-first insertions is a good comparison. The tree guide supplies the root and split before asking learners to predict height.
- **Repetition and help.** Every prompt is distinct. In `cs50x-encoding` the same one-symbol/one-byte misconception spans different calculations. It identifies a trap but offers little help separating storage per symbol from total size. `cs50x-handoff` asks for a sequence while the independent task asks another person to run the work. A correct sequence leaves reproducibility open.
- **Try in encoding.** Hint — “Circle each different symbol. Do they all take the same space in this encoding?” Guide — “Make one row per symbol with count and bytes per copy. What does multiplying one row tell you?” Check with a new mixed message and ask why character count alone fails.

### CS50P · 1, 41, 80

- **Depth and progression.** `p-variables` gives text and numbers different jobs, then `p-run` asks for a small program. Keep the example about leading zeros. Around `p-assertions` and `p-partitions` learners move from selecting checks to importing a function, writing tests, choosing boundary cases and distinguishing a Boolean from a number. Supply a partly written test with just the expected behaviour missing before asking for a whole file.
- **Repetition and help.** The exact-output trace instruction appears 59 times. Precise output matters, but alternate some traces with a request to find the first wrong intermediate value. The partitions guide names both ages and assertions. At `p-capstone-handoff` formatting demo text is a useful component of a handover. Pair it with reproducing a run from the instructions.
- **Try in partitions.** Hint — “Where does the decision first change?” Guide — “Write two neighbouring inputs on either side of the change. Could a number pass a value comparison even if the contract asks for a Boolean?” Check that the tests reject both a shifted cutoff and a wrong return type.

### CS50 SQL · 1, 32, 62

- **Depth and progression.** `cs50sql-library` gives excellent initial feedback about expected versus returned columns. Its challenge already combines projection, an exact title, missing values and AND. The recap distinguishes midnight from missing data after the challenge. Bring that contrast forward with three rows. `cs50sql-retire` to `cs50sql-maintenance` adds a trigger, repeat import and change logging to editing records. Predict the log after each operation before running the batch.
- **Repetition and help.** The prompts and first hints vary. “Other titles can also be missing” is a good counterexample. The guide then gives the predicate and connector. At `cs50sql-handover` the guide asks for comparison across datasets without identifying what should stay constant.
- **Try in the library.** Hint — “Which row records a return at midnight? Which row has no observation?” Guide — “Make a yes/no column for the title and one for the missing hour. Mark the rows that satisfy both, then write your filter.” Check with a midnight return and an unrelated unreturned title.

### CS50W · 1, 45, 88

- **Depth and progression.** `cs50w-menu` connects semantic markup to a visible preview. `cs50w-tree` then asks for one element name. Similarly `cs50w-admin` asks for a flag before `cs50w-owner` requires a three-condition function. Add a request example where exactly one condition fails. Have learners predict the outcome before writing the function.
- **Repetition and help.** 408 activities in the expanded practice set supply options. Even unique prompts can become repeated recognition. In `cs50w-handoff` the challenge asks for a Markdown filename, and the guide names the document. The independent prompt asks about setup. The graded answer gives little evidence that someone else could start the app.
- **Try in handoff.** Hint — “Your reviewer has only the files. What is the first step they cannot infer?” Guide — “Give the starting folder, one setup step and one visible sign of success.” Check whether another person can follow the instructions without asking for a missing step.

### CS50 AI · 1, 49, 96

- **Depth and progression.** `cs50ai-agent` separates observations, actions, goals and state through different settings. Then `cs50ai-model` requires Python over destination/cost pairs, `cs50ai-frontier` returns a pair with a remaining list, and `cs50ai-depth` requires a full path or a failure result by lesson four. All 96 time labels are eight minutes, including recursive `cs50ai-backtrack`. Treat Python collections, functions and recursion as readiness checks. Time estimates need learner evidence.
- **Repetition and help.** The 51 programming challenges share a first hint about the example call. That is a reasonable habit, but it cannot locate a missing undo step. All 384 review hints repeat their opener. The final `cs50ai-interpret` question appropriately asks how far the evidence supports a claim. Ask for an example that would challenge that claim too.
- **Try in backtracking.** Hint — “When the first branch fails, what should still be in the partial assignment?” Guide — “Draw two rows for the same depth, before choosing and after returning. Circle any choice that leaked into the next branch.” Check on a small case where the first choice fails and a sibling succeeds.

### CS50 Cybersecurity · 1, 43, 84

- **Depth and progression.** `cs50cyber-risk` moves from comparing losses to a kiosk privacy decision. The wrong response returns a general principle about likelihood, harm and costs. It leaves the learner to connect that rule to the next visitor. `cs50cyber-malware` asks for a decision under uncertainty. Distinguishing observations from assumptions would make that step more meaningful. `cs50cyber-briefing` recognises when to revise a rehearsal. The independent task carries the actual communication practice.
- **Repetition and help.** Every prompt is unique, yet every graded task uses supplied choices. Selecting a response and rationale can hide an inability to explain a trade-off. The opening question about what is worth protecting persists even when a review asks about the impact of losing access to care.
- **Try in the risk case.** Hint — “Who uses the kiosk next, and what could they still see?” Guide — “Describe one harm to the previous visitor and one inconvenience a safeguard might cause.” Check with a different shared device and ask for a recommendation, one observed fact and a cost. Use fictional records only.

### CS50R · 1, 45, 88

- **Depth and progression.** `cs50r-console` asks about line breaks while its guide covers console, script and restart behaviour. Wrong-answer feedback mentions both replay and newlines. Separate the two demonstrations. In `cs50r-pipes` the changed output gives a useful reason to trace which vector flows forward. In `cs50r-publish` choosing an inclusive comparison checks a limit, while the independent task expects a complete package and evidence. Add a small clean-session rehearsal.
- **Repetition and help.** The same opening question appears 88 times. Predicting, filling a gap and explaining a repair are useful stages. Choosing among supplied results at every stage can conceal confusion about how to run the expression. Have learners change one value in the studio and record the effect.
- **Try in pipes.** Hint — “Which values come out of the first operation?” Guide — “Write that vector where the next function receives its input. Compare it with the original vector before calculating.” Check with a different input length and ask for the intermediate value as well as the result.

### CS50 Scratch · 1, 41, 80

- **Depth and progression.** In `cs50s-stage` the wrong-answer feedback connects movement to script ownership. The guide and challenge both ask how to move just the buoy, with a reason added to the latter. Swap the owner between attempts. In `cs50s-bounce` motion direction and visual rotation are separate decisions. Show two runs with identical movement and different appearances.
- **Repetition and help.** “What happens in this scene?” starts every lesson. Tracing the actor and event helps early on. In `cs50s-capstone-handoff` that same instruction does little to help a learner verify an exported file. The project prompt already asks for replay. Bring a tiny replay check into the lesson.
- **Try in bounce.** Hint — “After the edge, does the sprite travel the wrong way or just look upside down?” Guide — “Keep the motion blocks fixed. Change only how the costume follows direction and predict the next two bounces.” Check by having the learner reproduce the behaviour with a second sprite, then reopen the saved project.

### CS50 2D · 1, 49, 96

- **Depth and progression.** `cs502d-launch` teaches file placement through the return value of a Lua model. A novice may know that value and still package the wrong folder. Pair it with two directory trees and a launch observation. `cs502d-topper` usefully separates decoration from collision. `cs502d-handoff` returns to tracing a model for a demonstration constraint. Ask the learner to inspect a package and identify what a reviewer would actually see.
- **Repetition and help.** All 96 challenges have the exact same instruction to trace repaired code and select a result and rule. Inputs vary. The repeated instruction about the last assignment before return gives little direction when the real question concerns rendering or packaging. A successful model trace alone cannot confirm a LÖVE run.
- **Try in topper.** Hint — “Which tile is drawn, and which tile stops the player?” Guide — “Hide the decorative layer. Predict the landing height before comparing the two runs.” Check with a new tile arrangement and ask for evidence from a collision observation. Label model output and runtime observation separately.

## How to verify the audit

The [scanner](../scripts/learning-quality.ts) reads the compiled paths. These checks used local Chromium and no learner data.

- **Inventory.** 2,410 main steps and 3,146 reviews. Run `node_modules/.bin/tsx scripts/learning-quality.ts > /tmp/learning-quality.csv` and compare with `cmp /tmp/learning-quality.csv docs/curriculum/learning-quality.csv` from the repository root. Each row includes the course position, ID, prerequisites, authored minutes, counts, challenge tool and lesson URL. Frequency fields count matching challenges within the course including the current one. String comparisons are exact. Each guide and worked-solution count is per task. The last two numeric columns are lesson flags as defined above.
- **Interaction limits.** The choice columns detect supplied option groups in the Web practice, AI, Cybersecurity, R, Scratch and 2D registries. Zero can mean an unclassified tool. Other editors, mixed SQL evidence tasks, visual simulations, Python labs and optional studios were not classified by this measure. A repeated prompt is a review lead. Compare inputs, scaffolding and the decision needed before replacing any exercise.
- **Browser sample.** On desktop (1440 × 960) and emulated phone (375 × 812), open each indicated lesson directly in a fresh profile. Submit the starting state, request Hint, reload, then request Guide me and Show solution. Compare each level against the authored text. Complete every main step and the first review using reference responses. All 54 runs passed. Five additional desktop checks chose an incorrect opening response in AI, Cybersecurity, R, Scratch and 2D, inspected feedback, then corrected it. All five passed. This tests the help path and recovery. It does not test unaided learning, all alternative responses, every review in the browser or native project execution.
- **Teaching judgments.** These come from sampled content and task transitions. Structural counts cover all lessons. No beginner took part in this audit. Difficulty, frustration, time to learn and retention remain hypotheses.

## Next evidence to collect

Use the [voluntary playtest](PLAYTEST.md). Start with one short session per learner. Record prior experience, including Python comfort for AI. Offer an opening task, one changed input without hints and a related task after a delay. Let the learner request help and record the first level that leads to a meaningful change. Ask “What changed your mind?” after a correction.

| Decision | Evidence to collect | When to revise |
|---|---|---|
| Keep or split a transition | First unaided attempt, point of hesitation, prerequisites used | Learner explains the idea but cannot start the next operation |
| Keep or replace a review | New example, prediction and reason before seeing choices | Learner recognises the old wording but cannot predict the changed case |
| Keep or rewrite a hint | Wrong response, next edit and learner’s explanation | Learner can only repeat the guide or needs the solution to act |
| Count a project milestone | Small runnable change or inspectable artifact and observed outcome | Learner passes the quiz but cannot demonstrate the claimed behaviour |

Compare the existing and revised versions on equivalent unseen tasks. Record cases where help was unnecessary too. Keep completion, assisted success and delayed independent success separate.
