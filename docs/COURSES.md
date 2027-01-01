# Add a course

A course lives in one folder under `src/courses/`. The app discovers folders when it starts or builds. You can reuse the existing activities or ship a course-specific tool. The shared layout provides navigation, Explore, lesson playback, reviews, author preview and guest backups.

## Create your draft

With [the project installed](../README.md#start-locally), run these commands from the repository root.

```sh
npm run course:new -- circuits "Circuit Lab"
npm run dev
```

Open [Circuit Lab](http://127.0.0.1:5173/#/circuits). The first command creates `src/courses/circuits/` with a working light-switch lesson and a draft manifest. It leaves existing folders alone. Replace the example material, check the source and set your own edition before publishing. For a draft with a custom editor, Python grading and independent practice, use `npm run course:new -- limits "Limits Lab" --plugin`. Both forms accept `--source` followed by an HTTPS URL. The server also discovers new folders while running.

## Try an example by hand

You can also copy a complete folder directly. Choose a destination that doesn't already exist.

```sh
cp -R examples/courses/signals-demo src/courses/signals-demo
npm run dev
```

Open [Lamp Lab](http://127.0.0.1:5173/#/signals-demo) or select it from the course picker. Switch on a lamp, reload and check that your answer survived. Use the [disposable preview](http://127.0.0.1:5173/#/author/signals-demo-weights/light-5) to experiment without recording attempts. Use the address Vite prints if the port differs. The server watches the course folders and reloads when the registration changes.

The [Lamp Lab example](../examples/courses/signals-demo) starts as a draft. To turn it into your own course, rename the folder, match its `id` and replace the lesson IDs in all three files before distributing it. For a graded tool and a separate workshop, copy [Boundary Lab](../examples/courses/boundaries) instead, with the destination `src/courses/boundaries`. Try its [lesson](http://127.0.0.1:5173/#/boundaries), [Python check](http://127.0.0.1:5173/#/author/boundary-capacity/fits) and [workshop](http://127.0.0.1:5173/#/boundaries/tools/capacity).

## The three required files

| File | What to put there |
| --- | --- |
| [course.json](../examples/courses/signals-demo/course.json) | Identity, publishing status and optional presentation settings. |
| [content.ts](../examples/courses/signals-demo/content.ts) | The default export contains ordered `areas` and `units`. Each unit supplies a concept, a lesson, one Explore question and search keywords. |
| [evidence.ts](../examples/courses/signals-demo/evidence.ts) | The default export maps each lesson ID to its source and evidence. This feeds the [coverage register](../COVERAGE.md). |

A minimal manifest looks like this.

```json
{
  "id": "signals-demo",
  "name": "Lamp Lab",
  "edition": "Lamp Lab 1",
  "source": "https://cslearnhub.vercel.app/",
  "first": "signals-demo-weights",
  "status": "draft"
}
```

Use the actual reference URL over HTTPS. Choose short, permanent IDs beginning with a lowercase letter, followed by lowercase letters, digits or hyphens, up to 101 characters total. The course ID matches its folder. Avoid [reserved routes](../scripts/courseRegistry.ts) and inherited object names. Lesson IDs must be unique **across all courses**, including any you have withdrawn. Prefix them with the course ID. A task ID must be unique within its lesson, including reviews. Tool IDs belong to their course.

Use the [TypeScript definitions](../src/curriculum/courseTypes.ts) with `satisfies CourseContent`. One lesson is enough to start.

1. Define at least one area with an `id` and `title`. Optional `label`, `official` and `url` override the display label, source name and course reference. Area IDs can repeat across different courses.
2. In each unit, use [topic](../src/curriculum/opening.ts) to describe the outcome, misconception and practice. The concept and lesson share an ID. Set `first` to the first unit's lesson ID. Place prerequisites earlier in the same course. Add a distinct question of at most 78 characters ending in a question mark and a string of search terms in `keywords`.
3. Follow the [lesson guide](AUTHORING.md). Include an experiment, guidance, one final challenge, at least four different reviews and three levels of help per activity. Use `afterFeedback` to name a relevant follow-up review and give a reason longer than ten characters. The [task helper](../src/curriculum/task.ts) combines the worked answer and its reasoning in the final hint. Start lesson and task versions at 1.
4. Start each evidence entry with `{ source: 'content', status: 'playable', unit: [], browser: [] }`. Source paths start at your course folder and omit `.ts`. Unit and browser names start at `tests/` and `e2e/` and omit `.test.ts` and `.spec.ts`. Use `verified` after review and focused tests. Reserve `learner-tested` for real observations documented in `observations`. The original CS50x and CS50P adapters retain source paths relative to `src/curriculum/`.

## Expand an existing course

Keep the existing lesson, step and review IDs, versions, answer formats and workshop keys. Take a synthetic backup with a lesson draft, a review, prior completions and workshop data. Check it against the expanded path before publishing. See the [CS50x tests](../tests/field.test.ts) and [browser checks](../e2e/field.spec.ts).

1. Use [extendPath](../src/curriculum/expand.ts) to insert groups before or after an existing lesson by ID. The course overview uses the added concept marker to recognise previous finishers. Each group stays in the anchor’s area and appears in declaration order. The function rejects missing anchors, mismatched IDs and prerequisites that have not appeared yet. The catalogue still allows direct visits to any lesson.
2. For an exercise sequence, [labUnit and labIndex](../src/curriculum/lab.ts) share the task IDs used by the lesson and its plugin. Provide an experiment, guided task, independent challenge and at least four reviews. Append new reviews without reordering saved ones. An optional `lesson.independent` title and prompt add a self-reviewed build on the summary. See [the CS50x modules](../src/curriculum/field/index.ts). A [mixed Python lab](../src/curriculum/cs50p/practice/model.ts) can also pass complete native tasks at the same stable IDs. Only plugin activities enter the exercise index.
3. Use the local [Python](../src/engine/python/grade.ts), [SQLite](../src/engine/sql/client.ts) or [browser](../src/engine/web/grade.ts) worker when appropriate. Give each course its own workshop key and draft validation. Return a recoverable engine failure separately from a grading result.
4. Keep milestone relationships explicit. A [SQL case](../src/courses/cs50sql/model.ts) without a clue is practice. [Web Studio](../src/courses/cs50w/catalog.ts) binds each delivered filename to a lesson and challenge. An extra practice lesson has no file or delivery credit. For CS50P, check the saved program opens from its own summary. For CS50x, keep the six initial lessons small and synchronise the next destination with [the opening](../src/curriculum/opening.ts).
5. [evidenceFor](../src/curriculum/expand.ts) accepts the source map, an explicitly reviewed set of IDs and their checks. New IDs start as playable. Promote an ID only after its checks pass. Learner-tested status requires a separate observation record.

SQL Detective uses the [shared lab builder](../src/courses/cs50sql/practice/index.ts) for 46 investigations. Each [study](../src/courses/cs50sql/practice/model.ts) declares its own prerequisites, evidence and seven tasks. Use `p` for a decision and `q` for SQLite with an optional explanation. A task that runs SQL needs an authored file and changed records. Keep trusted setup separate from learner SQL. The clue board reads only the story catalogue. The `desk` and `casebook` drafts use distinct versioned keys. See [the SQL lesson map](curriculum/cs50sql-implementation.md) and [the upgrade tests](../tests/sqlPractice.test.ts).

## Shared structure of the nine CS50 courses

Use the grouped outline for course home, a first lesson, an internal workshop and an official source in Explore. Set a default lesson tool with `*`, then override individual destinations where needed. Give the course a completion action for independent work. Keep existing lesson IDs, activity IDs, versions and bookmarks when aligning older courses.

The sequence is Try it → Practise → On your own → summary → Review. Each lesson has one or more guided tasks and at least four review variations. The summary offers further reading, optional independent practice and a next step. Prefer a custom `lesson.independent` for a project. Where a unit omits it, the catalogue uses the concept’s transfer task and outcome to suggest a fresh example. This panel does not award completion or add a graded task.

| Course | Areas | Lessons | Guided tasks per lesson | Review variations per lesson |
| --- | ---: | ---: | ---: | ---: |
| CS50x | 13 | 110 | 1–2 | 4–7 |
| CS50P | 11 | 80 | 1–3 | 4 |
| CS50 SQL | 8 | 62 | 1 | 4 |
| CS50W | 10 | 88 | 1 | 4 |
| CS50 AI | 7 | 96 | 1 | 4 |
| CS50 Cybersecurity | 6 | 84 | 1 | 4 |
| CS50R | 8 | 88 | 1 | 4 |
| CS50 Scratch | 10 | 80 | 1 | 4 |
| CS50 2D | 9 | 96 | 1 | 4 |

[Catalogue checks](../tests/courseStructure.test.ts) cover every lesson and the smaller opening download. [Browser checks](../e2e/courseStructure.spec.ts) cover course home, lesson order, workshop links, Explore, sources and Review on both viewport sizes. Include new CS50 courses in both checks. The first visit to the site still opens the lighthouse experiment. The CS50x overview is at `#/home`.

## Configure the shared pages

Use whichever fields you need in `course.json`. See the [Boundary Lab settings](../examples/courses/boundaries/course.json) for a small example.

| Field | Effect |
| --- | --- |
| `title`, `intro`, `credits` | First-visit heading, introduction and attribution. |
| `layout` | `outline` shows grouped lessons. `compact` uses a short path. |
| `theme` | A dark accent in `#RRGGBB` form with at least 4.5 to 1 contrast against white. |
| `scene`, `artwork` | Use `harbour` or `ferry`, supply a decorative local image like `assets/cover.webp`, or omit both. Artwork takes precedence. Keep essential instructions in text. |
| `labels` | Override individual strings for `duration`, `explore`, `reviewTitle`, `reviewAction`, `completionTitle` and `completionPrompt`. |
| `tools` | Ordered items with an `id`, `label` and optional `href`. Use an existing app route or HTTPS reference. Omitting `href` connects a workshop with the same ID. |
| `lessonTools` | Map lesson IDs to tool IDs. Use `"*"` for a default across lessons. |
| `completion` | A `label` and `href` for the course ending. A local workshop uses `#/<course>/tools/<tool>`. |

Home lives at `#/<course>`. Explore and Review use `#/<course>/explore` and `#/<course>/review`. Stable lesson, practice and author links use `#/learn/<lesson>`, `#/practice/<lesson>` and `#/author/<lesson>/<task>`. Keep published links pointed at public destinations. The build checks internal tool and completion links against the registered courses.

## Add an optional plugin

Create `plugins.ts` beside the manifest. Default-export an array that satisfies [CoursePlugin](../src/engine/plugin.ts). Only include reviewed code. Registration imports course modules in Node and the browser runs the editor and checks. Keep module setup deterministic and safe to import without a browser. Lazy-load editor code with `editor: () => import('./Editor')`.

- **Graded exercises** go in `exercises`, keyed by exercise ID. Reference one in a lesson or review with `activity: { kind: 'plugin', course: 'boundaries', tool: 'capacity', exercise: 'fits' }`. The shared player records feedback, attempts and assistance. A graded-only plugin can omit its workshop and menu entry.
- **Independent practice** uses `workshop: { starter, valid }` and a matching tool without `href`. The workshop saves a separate draft. Supply its own controls for any actions such as running code. It records no lesson attempts.
- **Drafts** are strings up to 20,000 characters. Accept intermediate edits, including clearing the field. Check structure and size in `valid`, then decide correctness when the learner submits. Each exercise also needs a distinct, correct `example` for preview and browser tests. Optional `instructions` appear in the lesson and `describe` gives a readable history entry.
- **Editors** receive `answer`, `change`, `locked` and optional `exercise`. The app supplies a labelled text area by default. A [custom editor](../examples/courses/boundaries/Editor.tsx) must respect the lock after success, support keyboard use and label each control. For text entry, add `data-plugin-answer` to the editable field. For buttons or other interactions, provide [journey.ts](../examples/courses/boundaries/journey.ts) in the same folder. Its default function receives the Playwright page, activity and desired answer and operates the controls. The shared journey handles submission and checks the feedback. This test file stays out of the app.

Each graded exercise chooses exactly one checking method.

| Method | Contract |
| --- | --- |
| `check(answer)` | An immediate, deterministic check returns `{ ok, message }` with a boolean and meaningful text. |
| `live` | Provide a new worker per submission, a `request(answer)` builder and a `feedback(result, answer)` adapter. The optional second argument is the submitted snapshot. CS50P uses it to compare a diagnosis with the original code while checking a repair in the worker. The worker posts `{state: 'running'}` when ready, then `{state: 'done', result}` or `{state: 'failed'}`. Optional `preview` messages carry no grade. Startup allows 60 seconds and execution allows 4 seconds. |

[Boundary Lab's plugin](../examples/courses/boundaries/plugins.ts) demonstrates both. [pythonCheck](../src/engine/python/grade.ts) runs fixed tests against the learner's program in a browser worker. Import the learner's function from `project` and use zero-argument `test_` functions. Programs allow 12,000 characters and tests 6,000. Keep failure of the checking infrastructure separate from an incorrect submission. A cancellation, invalid worker result or stale answer must leave attempts unchanged.

These checks support practice on the learner's device. The tests and examples ship with the app and can be inspected. A new language runtime may need additional dependencies, licensing review, resource limits and changes to the [release file checks](../scripts/discovery/release.ts). Keep learner input out of the build and avoid executing it in the page itself.

### Show a case file beside an editor

[SQL Detective](../src/courses/cs50sql/plugins.ts) uses the optional `scene` loader to display the exercise’s evidence tables. Like an editor, it loads a default React component on demand. It receives the exercise ID and the current answer as `SceneProps`. Keep its essential content accessible on a small screen. Without the loader, the shared panel still displays the instructions. Independent editors can read the optional `completed` list of lesson IDs in their own course. Derive progress displays from these IDs so replays, backups and clearing guest data stay consistent.

[Web Studio](../src/courses/cs50w/plugins.ts) uses the current answer to refresh its page preview and local simulations. A workshop also receives `solutions`, a read-only map from exercise ID to the latest successful challenge answer for completed lessons in this course and tool. It uses only matching lesson and task versions accepted by the current editor. An older backup may contain a completion without the corresponding attempt. [Project files](../src/courses/cs50w/files.ts) fall back to the starter in that case. Project edits live in the workshop draft and never rewrite the original attempt.

The shared [SQLite worker](../src/engine/sql/client.ts) and [Python checks](../src/engine/python/grade.ts) work independently of any course being listed. The [result table](../src/ui/ResultTable.tsx) renders ordered data with a caption and keyboard scrolling. When accessing a live preview, keep the code runner separate from the host page and make execution an explicit action.

An optional `icon` on each unit holds up to 16 rows of up to 14 pixels. Use the [shared palette](../src/art/Icon.tsx) and spaces for transparent pixels. See the [case stamps](../src/courses/cs50sql/icons.ts). Keep the title meaningful without its icon.

### Add a notes workshop

For a course like Lamp Lab, add `{ "id": "notes", "label": "My notes" }` to the `tools` array in `course.json`. Create `plugins.ts` in the same folder with the following code. If you already have plugins, append the notes entry to the existing array.

```ts
import type { CoursePlugin } from '../../engine/plugin'

export default [
  {
    id: 'notes',
    version: 1,
    workshop: { starter: '', valid: (answer) => answer.length <= 2000 },
  },
] satisfies CoursePlugin[]
```

Open `#/signals-demo/tools/notes` using your own course ID in place of `signals-demo`. Type a note, reload, then open the course home page and choose **Resume workshop**. Other courses can reuse the tool ID `notes` and keep their own drafts.

## Publish, withdraw and restore

| Status | Development | Production build |
| --- | --- | --- |
| `draft` | Available locally in the picker and by direct link. | Left out of the release indexes and bundled course files. Keep its assets inside the course folder. |
| `unlisted` | Reachable by direct link. | Anyone with a link can use it. Public lists and discovery pages omit it. |
| `published` | Listed. | Listed and accessible. |

Unlisted content is public. Keep private material out of the project. Files under `public/` ship on every build. The original CS50x course supplies the offline opening and stays published. The original CS50P course supplies built-in Python assets and can be published or unlisted. New courses support all three states.

To release a course, change its status, regenerate the register and verify the build. Status changes reach learners with the next deployment. To withdraw a new course, remove its incoming links, set it to `draft` or remove its folder, then rebuild. The same guest record and **My data** backup retain attempts, completions and workshop drafts. Inactive courses stay out of resume suggestions. Reintroducing the same IDs and compatible formats makes saved work available again.

Increase a task version when the input format, rules or answer change. Increase the lesson version for structural revisions. A lesson version change alone keeps compatible task drafts. A changed task starts fresh and its old draft stays in the backup. Previous completions and attempts remain part of the learner’s history.

Increase the plugin version for an incompatible workshop format. Workshop drafts are stored by course, tool and version. Returning to an earlier workshop version reopens its own draft. Never reassign a retired ID to a different lesson. The app uses browser storage and accepts backup files up to 8 MiB.

## Check a change

```sh
npm run courses -- --preview
npm run coverage
npm run verify
npm run courses:proof
npm run --silent discovery:manifest
```

The first command checks folder registration including drafts. The normal development and build commands generate indexes automatically. Never edit `src/curriculum/generated/` or `generated-preview/` by hand. Release checks and the coverage register include published and unlisted courses. Use an unlisted build in an isolated checkout to test a draft before publishing.

The [testing guide](TESTING.md) explains browser and reference-tool setup. For a shorter check, run `npm run validate` and `npm run build`. The separate proof uses disposable builds and a fresh browser profile. It never uploads a course or changes your live site. Include the generated register and reviewed [credits](SOURCES.md) with your course.
