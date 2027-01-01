# CS50 AI · AI Lab implementation

[Lesson plan](cs50ai.md) · [Design register](cs50ai.csv) · [Current coverage](../../COVERAGE.md) · [Course source](../../src/courses/cs50ai/)

Run `npm run dev` and open `/#/cs50ai`. Start with the ferry or use `/#/cs50ai/tools/sandbox` for the optional Python readiness check. The original CSV retains the design targets. Coverage records the evidence for the playable activities.

## 96 lessons in seven labs

Each lesson has a prediction, a guided exercise, an independent application and four review questions. The 72 concept lessons and 24 project lessons share lesson history, hints, retries, backups and review scheduling. Of 672 activities, 51 run Python in the browser. The others check choices or short answers. Related lessons share instruments. A learner can answer without operating every control.

| Lessons | Lab | Experiment to try |
| --- | --- | --- |
| 01–14 | Search Arena | Compare the fewest crossings with the fastest route. Close a connection and replay. Explore a rival’s best response in Signal Line. |
| 15–26 | Logic Lab | Change a witness report and inspect possible worlds. Compare overlapping sonar observations. |
| 27–41 | Probability Lab | Change evidence and compare a posterior with its prior. Replay a seeded walk. |
| 42–52 | Optimization Lab | Compare local choices with a seeded search. Check constrained assignments. |
| 53–68 | Machine Learning Lab | Change the neighbourhood used to classify an example. Inspect a reward update. |
| 69–81 | Neural Network Lab | Adjust training and inspect errors. Toggle pixels and follow the convolution. |
| 82–96 | Language Lab | Inspect phrase structure and compare attention weights across tokens. |

## Twelve project pairs

The lesson pair records practice. In the sandbox, select a project, inspect its tests, append the starter and run a small independent check. Add a case that could falsify the result. The journal counts completed lesson pairs. Independent results and explanations are self-reported. The Hub supplies original exercises and synthetic examples. Harvard evaluates its own assignments separately.

| Lessons | Hub project | Official reference | Folder in ai-lab.zip | Further experiment |
| --- | --- | --- | --- | --- |
| 6–7 | Research network | [Degrees](https://cs50.harvard.edu/ai/projects/0/degrees/) | `contacts/` | Python scratchpad |
| 13–14 | Signal Line | [Tic-Tac-Toe](https://cs50.harvard.edu/ai/projects/0/tictactoe/) | `flags/` | Python scratchpad |
| 22–23 | Witness desk | [Knights](https://cs50.harvard.edu/ai/projects/1/knights/) | `reports/` | Python scratchpad |
| 25–26 | Sonar rover | [Minesweeper](https://cs50.harvard.edu/ai/projects/1/minesweeper/) | `subsets/` | Python scratchpad |
| 37–38 | Citation index | [PageRank](https://cs50.harvard.edu/ai/projects/2/pagerank/) | `citations/` | Python scratchpad |
| 39–40 | Fault tracing | [Heredity](https://cs50.harvard.edu/ai/projects/2/heredity/) | `faults/` | Python scratchpad |
| 51–52 | Shared timetables | [Crossword](https://cs50.harvard.edu/ai/projects/3/crossword/) | `shifts/` | Python scratchpad |
| 61–62 | Booking risk | [Shopping](https://cs50.harvard.edu/ai/projects/4/shopping/) | `bookings/` | decisions.py |
| 66–67 | Crate strategy | [Nim](https://cs50.harvard.edu/ai/projects/4/nim/) | `reserves/` | Python scratchpad |
| 79–80 | Harbour symbols | [Traffic](https://cs50.harvard.edu/ai/projects/5/traffic/) | `signals/` | signs.py |
| 86–87 | Robot interpreter | [Parser](https://cs50.harvard.edu/ai/projects/6/parser/) | `commands/` | parser_lab.py |
| 95–96 | Context inspector | [Attention](https://cs50.harvard.edu/ai/projects/6/attention/) | `mask/` | language.py |

## Saving and running work

The sandbox stores one shared scratchpad, a selected lesson and project, seed, prediction, result, reflection and separate project notes on the device. Record control settings in the prediction field to reproduce a run after reloading. Export personal work before replacing code. The personal ZIP contains code and a text log. Use My data for a restorable backup.

Open **Independent experiment** in the sandbox for the selected lesson’s three longer tasks. The local labs ZIP includes all 96 in `workbook.md`.

The [local kit](../../src/courses/cs50ai/kit/README.md) includes installation instructions. Each project folder has starter code and a test script. The four library experiments use separate Python packages outside the browser. The small language example trains on four sentences and can load compatible local BERT files. No pretrained weights are distributed. Browser tests check small functions and reasoning. They cannot verify a locally trained model, an independent analysis or a submission.

## Rechecking

Run `npm run courses:proof`, `npm run coverage`, `npm run build`, `npm test`, `npm run journeys -- --grep cs50ai` and `npm run e2e -- cs50ai.spec.ts`. Test the kit separately with Python 3.12. Technical verification does not establish learning outcomes.
