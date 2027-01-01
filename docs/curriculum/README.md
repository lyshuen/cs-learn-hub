# Course plans and four-course curriculum audit

**[Creative Coding Studio · 80-lesson plan](cs50s.md) · [Source audit](cs50s-audit.md) · [CSV register](cs50s.csv) · [Browser execution](cs50s-runtime.md).** Proposed eighth course. The six final workshops guide Project 9, the capstone.

**[CS50R · Data Science Studio](cs50r.md) · [88-lesson register](cs50r.csv) · [Browser R assessment](cs50r-runtime.md).** The [local implementation](cs50r-implementation.md) adds the seventh course. Six paired investigations draw on 15 problems. The package project follows Week 7.

**[Cyber Defense Lab implementation](cs50cyber-implementation.md) · [Cyber Defense Lab plan](cs50cyber.md) · [84-lesson register](cs50cyber.csv).** Local sixth course with five assignment-aligned investigations and six final project milestones. Official form questions require edX access.

**[AI Lab implementation](cs50ai-implementation.md) · [CS50 AI lesson plan](cs50ai.md) · [CSV register](cs50ai.csv).** The local build adds 96 lessons across seven weeks, including 12 original build-and-test pairs. The historical audit and published course totals below remain unchanged.

30 December 2026 · [Search the plan](guide.html) · [Audit baseline](lessons.csv) · [Proposed additions](additions.csv)

**Implementation update, 31 December 2026.** The [CS50x lesson map](cs50x-implementation.md) covers 67 additions, [CS50P](cs50p-implementation.md) covers 59, [CS50 SQL](cs50sql-implementation.md) covers 46 and [CS50W](cs50w-implementation.md) covers 68. The local [coverage register](../../COVERAGE.md) tracks 340 lessons. The field guide, figures below and CSV files preserve the original 100-lesson comparison.

**Deepen the four published paths before starting CS50 AI.** The Hub already introduces every main course area. The largest gap appears when a learner must decide what to do without a supplied program, schema or series of steps. Keep the short experiments, add focused lessons where several ideas compete for attention, and give each section a piece of work the learner can explain and change.

**First decision.** Pilot the CS50x memory exercise, then the CS50P loops sequence. Both test whether learners can use a familiar visual idea in work of their own. Use what happens there to adjust the SQL and Web pilots before committing to the full lesson budgets.

## What is here

Open [the searchable guide](guide.html) in a browser. Choose a course to compare its sections, select **Pilot sections** to see the first experiments, or search for an idea such as “missing values”. Expand a section for the evidence, new lessons and independent check. The guide runs locally. The four linked plans below are the source of the proposed sequence and include specific tool and migration requirements.

| Plan | Sections | Keep | Add | Proposed total | The learner should be able to… |
| --- | ---: | ---: | ---: | ---: | --- |
| [CS50x](cs50x.md) | 13 | 43 | 67 | 110 | Trace a failure, justify a repair and hand another person a working program. |
| [CS50P](cs50p.md) | 11 | 21 | 59 | 80 | Write a program from an empty editor, test it and change it when the input changes. |
| [CS50 SQL](cs50sql.md) | 8 | 16 | 46 | 62 | Design a database, defend a conclusion and reproduce it on different records. |
| [CS50W](cs50w.md) | 10 | 20 | 68 | 88 | Build a feature from form to database and recover from a failed request. |
| **Total** | **42** | **100** | **240** | **340** | |

**These are planning estimates.** Each addition names a different decision or skill. Merge it into a current lesson if the intended outcome is the same. Split tasks when one decision depends on another idea the learner has never seen. No extra lesson is counted for a workshop, review, project demonstration or optional external exercise. A project milestone can take several visits.

## Evidence and limits

We compared each area in the [Hub catalogue](../../src/curriculum/catalogue.ts) with Harvard's [CS50x 2026 syllabus](https://cs50.harvard.edu/x/2026/syllabus/), [Python course](https://cs50.harvard.edu/python/), [SQL course](https://cs50.harvard.edu/sql/) and [Web course](https://cs50.harvard.edu/web/). For each section the plans link the relevant weekly material and assessment briefs. The comparison treats a weekly topic, actual practice and demonstrated independence as three separate questions. It is a section-level comparison with selected exercise checks. It does not certify equivalence to every Harvard assignment.

The baseline comes from the local working tree on the audit date, including course files beyond the Git commit. We counted steps and reviews from [each registered path](../../src/curriculum/index.ts), inspected closing challenges and checked how the tools evaluate them. [Coverage](../../COVERAGE.md) links each current outcome to its source and tests. [Course review](../REVIEW.md) records model limitations. [No beginner observations](../PLAYTEST.md#evidence-to-date) are recorded. The gaps below describe what the design requires a learner to demonstrate. They cannot establish how much any learner retained.

| Current path | Explore | Guided | Closing challenge | Reviews | All activities |
| --- | ---: | ---: | ---: | ---: | ---: |
| CS50x | 43 | 79 | 43 | 182 | 347 |
| CS50P | 21 | 43 | 21 | 84 | 169 |
| CS50 SQL | 16 | 16 | 16 | 64 | 112 |
| CS50W | 20 | 20 | 20 | 80 | 140 |
| **Total** | **100** | **158** | **100** | **410** | **768** |

The 358 teaching steps include all 100 closing challenges. A challenge describes a place in the sequence. Its format can still provide substantial help. For example, all 21 CS50P closing challenges currently supply selectable code fragments. In SQL Detective, a correct query and evidence-based conclusion still use a supplied database. Adding more variants of either activity alone would leave the independent project gap.

At the current [authoring minimum](../AUTHORING.md#add-a-session-with-existing-interactions), a new lesson includes an experiment, at least one guided step, an independent challenge and at least four fresh reviews. With exactly 240 additions that implies at least 720 new teaching steps and 960 reviews, or **2,448 activities overall**. Add more guidance where observed mistakes warrant it. The earlier 2,500–3,000 estimate is not a target to fill.

## First experiments

The four pilots below use 17 of the 240 proposed lessons. The numbers refer to the ordered additions in each plan. They identify where to start development. Learners still see the recommended prerequisite order and can choose any topic.

| Order | Pilot | Scope | What would change our design |
| --- | --- | --- | --- |
| 1 | [CS50x memory](cs50x.md#week-4--memory-lifetime-and-files) | Week 4, addition 3. One new exercise sequence on aliases and copies. | If the learner can fix the diagram but mispredicts a new edit, add a before-and-after trace and try a new case. |
| 2 | [Python loops](cs50p.md#2--loops) | Week 2, all eight additions. End with a garden survey written from a function contract. | If the learner recognises a loop yet cannot start the survey, compare two partial plans and fade that help before a fresh task. |
| 3 | [SQL relationships](cs50sql.md#1--relating) | Week 1, addition 7. Repair double counting after joining two sets of events. | If the totals only work on one dataset, make learners predict the intermediate row counts before running the query again. |
| 4 | [Web forms](cs50w.md#3--django) | Week 0, additions 2–4 and week 3, additions 1, 5–7. Seven sessions connect controls to validation and redirect. | If the learner can submit a form but cannot locate a missing value, add a comparison of the browser payload, server input and rendered response. |

**Evidence to collect.** Use fresh, voluntary profiles under the [playtest protocol](../PLAYTEST.md). Before showing a solution, capture the first independent decision, any help requested, the explanation and the result on a different problem. Offer another variation after a break. Record observed success, success with help, unresolved confusion and missing follow-up separately. Do not assign a completion percentage to an unobserved outcome. Keep participation optional and store no learner files in this audit.

## Implementation sequence

1. **Protect existing work.** Save synthetic baseline backups for an in-progress lesson, a pending review, a completed path and a workshop with edits in each course. Reopen each after inserting a lesson. Require stable URLs, IDs, attempts, versioned drafts and completed project milestones. Show newly available work separately. A change in the denominator should not erase prior achievements.
2. **Remove order assumptions where they occur.** Update the lightweight CS50x next link, check the CS50P workshop handoff, separate SQL story clues from practice and map Web portfolio files to stable IDs. The [SQL](../../src/courses/cs50sql/evidence.ts) and [Web](../../src/courses/cs50w/evidence.ts) maps currently mark entries verified by construction. Require actual evidence for new entries. Keep planned rows outside the published catalogue.
3. **Run the four pilots in order.** Use the existing [course framework](../COURSES.md). Add one capability when a pilot needs it. Keep the browser path free and guest accessible. Label a simulated request, a real browser run and a locally executed external project distinctly. Show a recoverable state if a runtime cannot load. Never count an unavailable runner as a wrong answer.
4. **Expand in the order CS50x, CS50P, SQL, Web.** Follow the waves within each linked plan. Share execution and feedback tools where the languages overlap. Keep CS50x focused on connecting ideas and reserve deeper independent authoring for the specialist paths. A CS50x learner should be able to use a Python or SQL exercise without changing course or overwriting a specialist draft.
5. **Review each increment before publishing.** Require a likely misconception, independent task and alternate valid solution for each outcome. Test malformed input, boundaries, hint recovery, reload, keyboard and touch, reduced motion, narrow screens and old backups. Update [coverage](../../COVERAGE.md) from the course evidence. Follow [testing](../TESTING.md), run `npm run courses:proof` for registration changes and `npm run verify` before release. Publishing and production deployment remain separate decisions.
6. **Revisit CS50 AI after the four paths have evidence.** Review what learners can independently build and explain, the remaining gaps and whether the shared tools can support experiments with unfamiliar inputs. Reconsider lesson counts using those observations. Keep the existing CS50x AI unit available throughout.

## How to use the files

- [lessons.csv](lessons.csv) is a point-in-time inventory of all 100 existing lessons, their permanent IDs, prerequisites, outcomes, misconceptions, activity counts, challenge formats and links. Minutes are catalogue estimates. Module paths are relative to the repository root.
- [additions.csv](additions.csv) lists all 240 proposals. Filter the pilot column to plan the first increment. Section IDs identify existing areas. The sequence number is a planning position, never a permanent activity ID.
- The Markdown plans hold the reasoning, sources and acceptance criteria. The guide and CSVs are snapshots of this audit. Reconcile them with the catalogue and plans if scope changes. The implementation source of truth stays in [src/courses](../../src/courses/).
- All proposed tasks, datasets and briefs are original Hub designs. Follow the [source and authorship guide](../SOURCES.md). Official submissions, assessment and certification stay with Harvard.
