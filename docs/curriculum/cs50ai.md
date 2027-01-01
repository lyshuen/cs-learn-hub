# CS50 AI · AI Lab

31 December 2026 · **Original plan** · [Local implementation and scope](cs50ai-implementation.md) · [Implementation register](cs50ai.csv) · [Framework guide](../COURSES.md) · [Harvard course](https://cs50.harvard.edu/ai/) · [Official projects](https://cs50.harvard.edu/ai/projects/)

## The learner’s job

Build a system, observe its decisions and find a case that breaks the first design. The harbour connects the seven labs. A courier needs a route, a set of reliable reports, a forecast, a roster, a cancellation estimate, a way to recognize signs and an interpreter for instructions. Each lab also includes unfamiliar examples so that familiarity with one story cannot substitute for understanding.

Harvard lists CS50x or at least a year of Python experience as preparation. Offer an optional, ungraded readiness check on function calls, dictionaries, sets, recursion, classes and small tests. Link missed skills to CS50x or CS50P without requiring completion in the Hub. Introduce probability, vector operations and derivatives where they first become necessary.

**96 lessons = 72 concept lessons + 12 pairs of project lessons.** Each pair starts a build and independently tests it on changed inputs. A build can continue across visits. The 5–10 minute target applies to a typical guided session. Projects, library setup and model training take additional time. The lesson counts, original assignments and pass criteria are Hub design decisions. Harvard has separate instructions, submission and credit. There is no additional mandatory capstone.

| Week and official notes | AI Lab | Concept | Project | Total | Lessons |
| --- | --- | ---: | ---: | ---: | --- |
| [0 · Search](https://cs50.harvard.edu/ai/notes/0/) | [Search Arena](#week-0-search-arena) | 10 | 4 | 14 | 01–14 |
| [1 · Knowledge](https://cs50.harvard.edu/ai/notes/1/) | [Logic Lab](#week-1-logic-lab) | 8 | 4 | 12 | 15–26 |
| [2 · Uncertainty](https://cs50.harvard.edu/ai/notes/2/) | [Probability Lab](#week-2-probability-lab) | 11 | 4 | 15 | 27–41 |
| [3 · Optimization](https://cs50.harvard.edu/ai/notes/3/) | [Optimization Lab](#week-3-optimization-lab) | 9 | 2 | 11 | 42–52 |
| [4 · Learning](https://cs50.harvard.edu/ai/notes/4/) | [Machine Learning Lab](#week-4-machine-learning-lab) | 12 | 4 | 16 | 53–68 |
| [5 · Neural Networks](https://cs50.harvard.edu/ai/notes/5/) | [Neural Network Lab](#week-5-neural-network-lab) | 11 | 2 | 13 | 69–81 |
| [6 · Language](https://cs50.harvard.edu/ai/notes/6/) | [Language Lab](#week-6-language-lab) | 11 | 4 | 15 | 82–96 |
| **Total** | **7 labs** | **72** | **24** | **96** | **01–96** |

## Reading the plan

The linked notes define each week’s scope. Each numbered lesson has a proposed stable ID and its direct prerequisites in teaching order. Prerequisites guide recommendations and remain open to exploration. Numbers are references in this document only. The CSV expands them to stable IDs, lists the source links and identifies the intended assessment for every row.

- **Try** asks for a prediction before a reversible experiment. Reveal the algorithm’s actual state after the choice. Offer step, replay and reset, a text trace and equivalent keyboard controls.
- **Guide** names the reasoning the learner reconstructs. Change one variable, supply partial scaffolding and ask the learner to explain what changed.
- **Apply** is a fresh, independently assessed task. Check a property of the result on new fixtures. For open-ended claims require a prediction, observed evidence and an explanation of a failure or limitation.
- **Review** lists four separate prompts in order. Predict the boundary case, interpret an alternative representation, repair the named error, then transfer the idea to a new setting. These are authoring briefs. Write separate prompts, fixtures, worked answers and feedback for each before registration.

## Twelve project pairs

The first lesson in each pair builds a working component. The second integrates it, tests changed inputs and records evidence in the AI Sandbox. The linked briefs define the skills being practised. Use original fixtures and specifications in the Hub. Keep official starters, datasets and submissions on Harvard’s site.

| Official brief | Hub build and test | Evidence for independent review |
| --- | --- | --- |
| [Degrees](https://cs50.harvard.edu/ai/projects/0/degrees/) | 06–07 · Research network | Preserve edge labels and accept any minimum-length chain. Check membership at every hop. |
| [Tic-Tac-Toe](https://cs50.harvard.edu/ai/projects/0/tictactoe/) | 13–14 · Signal Line | Use six positions in a circle. Three consecutive flags of one colour win. Check rotations, legal play, ties and state immutability. |
| [Knights](https://cs50.harvard.edu/ai/projects/1/knights/) | 22–23 · Witness desk | Separate who said what from whether it was true. Require countermodels for uncertainty and a consistency check before drawing conclusions. |
| [Minesweeper](https://cs50.harvard.edu/ai/projects/1/minesweeper/) | 25–26 · Sonar rover | Derive a sentence from each scan, propagate for both occupied and clear cells and audit each move against evidence available at the time. |
| [PageRank](https://cs50.harvard.edu/ai/projects/2/pagerank/) | 37–38 · Citation index | Test random jumps, sinks and convergence. Require total mass near one. Compare sampling over several seeds with the iterative result. |
| [Heredity](https://cs50.harvard.edu/ai/projects/2/heredity/) | 39–40 · Fault tracing | Give root modules a prior over 0, 1 or 2 active channels. A parent passes a signal with probability equal to its level divided by two before noise. Sum two transmitted bits and use a conditional alarm table. Check against exhaustive enumeration. |
| [Crossword](https://cs50.harvard.edu/ai/projects/3/crossword/) | 51–52 · Shared timetables | Require distinct patterns, matching shared positions and a complete allocation. Inspect MRV and degree ties, least-constraining order and reversible domain changes. |
| [Shopping](https://cs50.harvard.edu/ai/projects/4/shopping/) | 61–62 · Booking risk | Read mixed fields and train on one partition. Evaluate positive and negative recall separately. Accept a documented undefined rate for an absent class. |
| [Nim](https://cs50.harvard.edu/ai/projects/4/nim/) | 66–67 · Crate strategy | Take one or more crates from exactly one store. Last move loses. Check unseen and negative Q-values, greedy ties, exploration and both players’ terminal updates. |
| [Traffic](https://cs50.harvard.edu/ai/projects/5/traffic/) | 79–80 · Harbour symbols | Use independently drawn symbols. Compare architecture changes with fixed splits and record failures, training settings and held-out results. |
| [Parser](https://cs50.harvard.edu/ai/projects/6/parser/) | 86–87 · Robot interpreter | Require recursive productions and word preprocessing. Check coverage, overgeneration and minimal noun phrases for each parse. |
| [Attention](https://cs50.harvard.edu/ai/projects/6/attention/) | 95–96 · Context inspector | Include mask indexing, score-to-colour conversion and grids per head and layer. Support each head hypothesis with at least two fresh sentence pairs and one counterexample. |

## Week 0 · Search Arena

[Search lecture notes](https://cs50.harvard.edu/ai/notes/0/) · 14 lessons · Research network and Signal Line

### 01 · Agents and goals

**What can a delivery agent decide?**

`cs50ai-agent` · Entry point · Trace

- **Try** — Move a ferry and change its destination.
- **Guide** — Separate observations, states, legal actions and goals.
- **Apply** — Define a state and goal test for a courier carrying one parcel.
- **Review** — already delivered · draw state graph · missing cargo flag · elevator agent.

### 02 · State spaces and path costs

**When do two routes reach the same state?**

`cs50ai-model` · Requires 01 · Python

- **Try** — Replay a loop with less fuel.
- **Guide** — Trace transitions, nodes, parents and cumulative costs.
- **Apply** — Generate legal successors and costs on a fuel-limited map.
- **Review** — empty tank · read parent chain · mutated starting state · robot battery.

### 03 · Frontiers and explored sets

**Which pending node comes next?**

`cs50ai-frontier` · Requires 02 · Python

- **Try** — Swap a stack for a queue.
- **Guide** — Separate frontier from explored states and reject duplicates.
- **Apply** — Implement push, pop and membership on cyclic routes.
- **Review** — empty frontier · trace queue · repeated enqueue · web links.

### 04 · Depth-first search

**Can the first solution be a long detour?**

`cs50ai-depth` · Requires 03 · Python

- **Try** — Open a deep branch before a shortcut.
- **Guide** — Trace DFS backtracking and memory use.
- **Apply** — Return a legal depth-first path or report exhaustion.
- **Review** — dead end · draw search tree · skipped sibling · directory search.

### 05 · Breadth-first search

**Why does breadth-first search find fewer crossings?**

`cs50ai-breadth` · Requires 04 · Python

- **Try** — Compare DFS and BFS on a loop.
- **Guide** — Mark layers and reconstruct the first minimum-hop path.
- **Apply** — Write BFS and compare expanded nodes on two mazes.
- **Review** — start equals goal · read layers · stack substitution · minimum transfers.

### 06 · Research links · Build Research network

**How are two researchers connected?**

`cs50ai-contacts` · Requires 05 · Python

- **Try** — Follow shared papers through a small network.
- **Guide** — Build a labelled graph from author and paper IDs.
- **Apply** — Index collaborations and return an ordered chain of paper and author IDs.
- **Review** — solo paper · translate edge list · merged namesakes · shared patents.

### 07 · Shortest chains · Test Research network

**How can we verify a shortest collaboration chain?**

`cs50ai-chains` · Requires 06 · Python

- **Try** — Delete a bridge and rerun the search.
- **Guide** — Check each link against the original records.
- **Apply** — Test equal shortest chains, a disconnected pair and identical endpoints against reference distances.
- **Review** — isolated author · trace parents · reversed output · transport links.

### 08 · Greedy best-first search

**Does looking closer guarantee arriving sooner?**

`cs50ai-greedy` · Requires 05 · Trace

- **Try** — Drag a barrier across a promising route.
- **Guide** — Contrast uninformed search with informed search using Manhattan distance as the sole priority.
- **Apply** — Build a greedy search and exhibit a nonoptimal path.
- **Review** — zero estimate · read contours · estimate treated as cost · warehouse picker.

### 09 · A* search

**Which route is fastest when crossings differ in duration?**

`cs50ai-astar` · Requires 08 · Python

- **Try** — Delay Gull Pier and compare with BFS.
- **Guide** — Combine cost so far with remaining estimates and test admissibility and consistency.
- **Apply** — Implement A* with cheaper path updates and match a zero-heuristic baseline.
- **Review** — equal costs · inspect priority table · closing on discovery · toll roads.

### 10 · Adversarial states

**How can a program describe a two-player position?**

`cs50ai-games` · Requires 02 · Trace

- **Try** — Take turns placing signal flags.
- **Guide** — Define player, moves, result, terminal state and utility.
- **Apply** — Generate independent children and score win, loss and draw from one perspective.
- **Review** — full board · sketch game tree · shared board mutation · last-token game.

### 11 · Minimax

**What would a strong opponent force us to do?**

`cs50ai-minimax` · Requires 10 · Python

- **Try** — Reveal the reply to a tempting move.
- **Guide** — Back up alternating minimum and maximum utilities.
- **Apply** — Implement minimax and choose a forced draw over a possible loss.
- **Review** — terminal root · label values · both players maximize · rival auctions.

### 12 · Alpha-beta pruning and depth limits

**Which branches can we safely skip?**

`cs50ai-prune` · Requires 11 · Trace

- **Try** — Reorder moves and count evaluated leaves.
- **Guide** — Trace alpha and beta bounds and contrast pruning with a depth cutoff.
- **Apply** — Match exhaustive values with pruning and show when a shallow evaluation fails.
- **Review** — one move · inspect bounds · invalid cutoff · larger board.

### 13 · Signal Line rules · Build Signal Line

**Can an opponent follow every rule of Signal Line?**

`cs50ai-flags` · Requires 11 · Python

- **Try** — Play an original three-post alignment game on a ring.
- **Guide** — List winning arcs and isolate pure state transitions.
- **Apply** — Implement turn, legal placements, immutable successor, winner and utility for a six-post ring.
- **Review** — last-post win · encode ring · wraparound missed · four-post target.

### 14 · Optimal opponent · Test Signal Line

**Can the agent avoid a forced loss when a draw exists?**

`cs50ai-rival` · Requires 12, 13 · Python

- **Try** — Challenge the bot with a fork.
- **Guide** — Compare legal replies with exhaustive play.
- **Apply** — Integrate optimal move selection and test every reachable position against a reference value.
- **Review** — finished game · read reply tree · choosing after game over · change move order.

## Week 1 · Logic Lab

[Knowledge lecture notes](https://cs50.harvard.edu/ai/notes/1/) · 12 lessons · Witness desk and Sonar rover

### 15 · Propositions and models

**How can a sensor report become a proposition?**

`cs50ai-symbols` · Entry point · Trace

- **Try** — Toggle three harbour lights.
- **Guide** — Build a knowledge-based agent’s sentences from precise symbols and enumerate truth assignments.
- **Apply** — Encode a beacon report and enumerate its possible worlds.
- **Review** — one symbol · translate a report · ambiguous atom · door sensors.

### 16 · Logical connectives

**When is a conditional report false?**

`cs50ai-logic` · Requires 15 · Trace

- **Try** — Flip inputs on a logic panel.
- **Guide** — Build negation, conjunction, disjunction, implication and biconditional tables.
- **Apply** — Encode an alarm policy and identify every triggering assignment.
- **Review** — false premise · translate formula · converse error · badge policy.

### 17 · Entailment by model checking

**Does the evidence force a conclusion?**

`cs50ai-models` · Requires 16 · Python

- **Try** — Filter worlds by two statements.
- **Guide** — Distinguish truth in one model from entailment across all models.
- **Apply** — Write a model checker returning a counterexample or entailment and flag inconsistent evidence.
- **Review** — no satisfying world · read truth table · unknown treated as false · timetable clues.

### 18 · Inference rules

**Which facts can a rule engine derive?**

`cs50ai-rules` · Requires 17 · Trace

- **Try** — Fire rules until no new light activates.
- **Guide** — Trace modus ponens, conjunction elimination, double negation and implication elimination.
- **Apply** — Derive a warning with justified steps and reject an invalid converse.
- **Review** — cyclic rule · draw proof · affirming consequent · dependency graph.

### 19 · Conjunctive normal form

**Can a formula change shape without changing meaning?**

`cs50ai-clauses` · Requires 18 · Trace

- **Try** — Compare two expressions across all worlds.
- **Guide** — Remove biconditionals and implications, push negation with De Morgan and distribute OR over AND.
- **Apply** — Convert a nested report to conjunctive normal form and verify equivalence.
- **Review** — single literal · clause sets · wrong distribution · scheduling rules.

### 20 · Resolution by refutation

**Can contradiction prove a claim?**

`cs50ai-resolution` · Requires 19 · Python

- **Try** — Combine clauses containing opposite literals.
- **Guide** — Search for a proof by negating the query and resolving complementary literals. Factor duplicate literals until the empty clause or saturation.
- **Apply** — Implement one-pivot resolution and prove or refute a fresh alert.
- **Review** — tautology · proof tree · deleting two pivots · access rules.

### 21 · First-order logic

**Does every boat have the same captain?**

`cs50ai-quantify` · Requires 16 · Trace

- **Try** — Swap quantifiers over a finite harbour.
- **Guide** — Separate constants, predicates, functions, universal and existential scope.
- **Apply** — Translate two first-order claims and construct a world separating them.
- **Review** — empty relation · read predicate grid · swapped scope · course enrolment.

### 22 · Witness accounts · Build Witness desk

**Which witness accounts can coexist?**

`cs50ai-reports` · Requires 17 · Trace

- **Try** — Toggle a witness between reliable and inverted.
- **Guide** — Connect speaker reliability to statement truth with an equivalence.
- **Apply** — Encode three reports, exclusive roles and one nested quotation as a knowledge base.
- **Review** — silent witness · turn speech into symbols · statement asserted directly · conflicting clocks.

### 23 · Incident verdicts · Test Witness desk

**Which conclusions survive a missing statement?**

`cs50ai-verdict` · Requires 22, 20 · Python

- **Try** — Remove a quotation and compare worlds.
- **Guide** — Separate quoted words from their truth and inspect countermodels.
- **Apply** — Test four incident files for forced, unresolved and inconsistent claims with witness models.
- **Review** — no reports · inspect model counts · one world accepted as proof · altered quotation.

### 24 · Exact-count knowledge

**What can an exact sensor count reveal?**

`cs50ai-counts` · Requires 17 · Python

- **Try** — Mark one occupied cell near a sonar buoy.
- **Guide** — Represent unknown cells as a set with a remaining count.
- **Apply** — Write rules for all-clear, all-occupied and removing known cells without double counting.
- **Review** — empty set · read neighbourhood grid · negative count · shelf sensors.

### 25 · Subset inference · Build Sonar rover

**Can overlapping scans reveal a safe landing?**

`cs50ai-subsets` · Requires 24 · Python

- **Try** — Overlay two sonar footprints.
- **Guide** — Subtract a proper subset and propagate deductions to a fixed point.
- **Apply** — Infer forced cells from several scans and reject impossible residual counts.
- **Review** — equal sets · set diagram · subtracting partial overlap · seat occupancy.

### 26 · Sonar rover · Test Sonar rover

**When must the rover guess?**

`cs50ai-soundings` · Requires 25 · Python

- **Try** — Reveal one safe tile and inspect the new constraints.
- **Guide** — Update observations, visited cells and knowledge until stable.
- **Apply** — Build a sensor agent that prefers proven safe actions and otherwise samples only legal unvisited cells.
- **Review** — no moves · map trace to constraints · repeated guess · change board dimensions.

## Week 2 · Probability Lab

[Uncertainty lecture notes](https://cs50.harvard.edu/ai/notes/2/) · 15 lessons · Citation index and Fault tracing

### 27 · Probability and events

**How likely is a crossing delay?**

`cs50ai-chance` · Entry point · Trace

- **Try** — Spin a weighted weather wheel.
- **Guide** — Connect possible worlds to unconditional probability, complements and the probability axioms.
- **Apply** — Compute event probabilities and reject invalid distributions.
- **Review** — certain event · read frequency chart · overlapping outcomes counted twice · damaged parcels.

### 28 · Conditional probability and independence

**Does fog change the odds of delay?**

`cs50ai-given` · Requires 27 · Trace

- **Try** — Filter a voyage log by weather.
- **Guide** — Change the denominator for conditional probability and test independence.
- **Apply** — Calculate conditional rates and check the product rule on new counts.
- **Review** — zero conditioning mass · read contingency table · reversed condition · late trains.

### 29 · Random variables and joint tables

**What can a joint distribution tell us?**

`cs50ai-joint` · Requires 28 · Trace

- **Try** — Add a second sensor to the wheel.
- **Guide** — Represent random variables and joint, marginal and conditional distributions.
- **Apply** — Marginalize over wind and normalize the remaining rain probabilities.
- **Review** — zero cell · label joint axes · row totals used as joint · ticket demand.

### 30 · Bayes’ rule

**How trustworthy is a positive warning?**

`cs50ai-bayes` · Requires 29 · Trace

- **Try** — Change the base rate of faults.
- **Guide** — Use total probability and Bayes’ rule to invert a likelihood.
- **Apply** — Compute a posterior from prior, sensitivity and false positive rate.
- **Review** — perfect sensor · draw frequency tree · ignored prior · spam flag.

### 31 · Probability rules

**When can we combine overlapping events?**

`cs50ai-algebra` · Requires 29 · Trace

- **Try** — Highlight either of two delayed routes.
- **Guide** — Apply inclusion-exclusion, negation and conditioning by cases.
- **Apply** — Write an event calculator and verify by enumerating outcomes.
- **Review** — identical events · translate Venn regions · assuming disjointness · service outages.

### 32 · Bayesian networks

**Which sensors depend on each other?**

`cs50ai-network` · Requires 30, 31 · Trace

- **Try** — Connect weather, waves and two gauges.
- **Guide** — Read conditional independence from a directed acyclic graph and compare its tables with a recorded pomegranate inference trace.
- **Apply** — Factor a joint probability and validate all conditional rows.
- **Review** — root variable · read arrows · omitted parent · shared power supply.

### 33 · Inference by enumeration

**How can hidden causes be summed out?**

`cs50ai-enumerate` · Requires 32 · Python

- **Try** — Hide one gauge and compare hypotheses.
- **Guide** — Fix evidence, sum consistent hidden worlds and normalize.
- **Apply** — Implement exact inference and match a tiny hand-calculated network.
- **Review** — impossible evidence · inspect factors · missing assignment · hidden demand.

### 34 · Sampling and likelihood weighting

**How close can samples get to exact inference?**

`cs50ai-sample` · Requires 33 · Python

- **Try** — Compare seeded estimates at two sample sizes against a small reference network.
- **Guide** — Contrast ancestral sampling, rejection and likelihood weighting.
- **Apply** — Estimate a rare warning and report accepted count or effective weight against exact inference.
- **Review** — no accepted sample · read convergence plot · weighting wrong variable · biased spinner.

### 35 · Markov chains

**What does the next weather state depend on?**

`cs50ai-chain` · Requires 28 · Python

- **Try** — Start a random walk in sun or rain.
- **Guide** — Trace the Markov assumption and a transition matrix over time.
- **Apply** — Compute two-step probabilities and compare with repeated walks.
- **Review** — absorbing state · read transition graph · transposed matrix · traffic lights.

### 36 · Hidden Markov models

**What can noisy readings reveal about an unseen storm?**

`cs50ai-hidden` · Requires 35, 33 · Trace

- **Try** — Reveal umbrella observations one by one.
- **Guide** — Apply the sensor Markov assumption and combine transitions and emissions, distinguishing filtering, prediction, smoothing and most likely sequence.
- **Apply** — Update hidden-state beliefs and choose the appropriate inference for a past or future query.
- **Review** — missing reading · trace belief bars · sensor treated as state · noisy location.

### 37 · Citation walks · Build Citation index

**How should a reader leave a paper with no citations?**

`cs50ai-citations` · Requires 35, 34 · Python

- **Try** — Change the random jump probability.
- **Guide** — Mix uniform jumps with outgoing links and handle dangling papers.
- **Apply** — Implement a normalized transition rule and a seeded visit-frequency ranker.
- **Review** — single paper · read link matrix · skipped initial draw · isolated journal.

### 38 · Iterative ranking · Test Citation index

**When have citation scores stabilized?**

`cs50ai-ranks` · Requires 37 · Python

- **Try** — Watch a cyclic graph through successive updates.
- **Guide** — Distribute dangling mass and update all scores from one snapshot.
- **Apply** — Iterate to a stated tolerance and compare normalized ranks with sampled estimates on changed graphs.
- **Review** — uniform graph · convergence trace · in-place bias · add a paper.

### 39 · Inherited equipment faults · Build Fault tracing

**Can a fault travel through two components?**

`cs50ai-faults` · Requires 33 · Python

- **Try** — Vary a pair of source modules and observe an alarm.
- **Guide** — Model three hidden levels from two independent noisy binary contributions with rare flips.
- **Apply** — Write joint probabilities for roots, dependent modules and observed flags.
- **Review** — no parents · decode conditional rows · omitted flip probability · redundant sensors.

### 40 · Posterior distributions · Test Fault tracing

**What remains unknown after the alarm sounds?**

`cs50ai-posterior` · Requires 39 · Python

- **Try** — Mask a subset of observations.
- **Guide** — Skip contradictory worlds and accumulate separate hidden and alarm marginals.
- **Apply** — Normalize per-module distributions and verify observed flags remain certain.
- **Review** — all flags missing · read marginal table · global normalization · add another dependency.

### 41 · Choosing an inference method

**Which inference method fits a new problem?**

`cs50ai-audit` · Requires 36, 38, 40 · Review

- **Try** — Compare exact, sampled and temporal traces.
- **Guide** — Identify evidence, hidden variables and computational cost.
- **Apply** — Select and defend a method for a changing harbour, quantify error on a small exact case.
- **Review** — rare event · interpret probability timeline · confusing rank with likelihood · changing sensor accuracy.

## Week 3 · Optimization Lab

[Optimization lecture notes](https://cs50.harvard.edu/ai/notes/3/) · 11 lessons · Shared timetables

### 42 · Local search

**What makes one warehouse layout better?**

`cs50ai-objective` · Entry point · Trace

- **Try** — Move a depot to reduce delivery distance.
- **Guide** — Define state space, neighbours, cost and objective direction.
- **Apply** — Implement a local scoring function and list valid one-step moves.
- **Review** — one location · read cost surface · maximizing cost · school placement.

### 43 · Hill climbing

**Why can a better neighbour lead to a bad solution?**

`cs50ai-hill` · Requires 42 · Python

- **Try** — Start on opposite sides of a cost ridge.
- **Guide** — Trace steepest ascent or descent, shoulders, plateaus and local optima.
- **Apply** — Write hill climbing and give a counterexample to global optimality.
- **Review** — flat surface · trace landscape · endless sideways move · seating plan.

### 44 · Random restarts

**How much does the starting point matter?**

`cs50ai-restart` · Requires 43 · Python

- **Try** — Compare first-choice and stochastic moves.
- **Guide** — Compare random restarts with local beam search under equal evaluation budgets.
- **Apply** — Benchmark three seeded policies and report best cost and variability.
- **Review** — one restart · compare run distributions · unfair budgets · shift allocation.

### 45 · Simulated annealing

**When should we accept a worse move?**

`cs50ai-anneal` · Requires 44, 27 · Python

- **Try** — Cool a schedule at different rates.
- **Guide** — Relate cost increase and temperature to acceptance probability.
- **Apply** — Implement simulated annealing with deterministic draws and compare to greedy search.
- **Review** — zero temperature · inspect cooling plot · sign error · travelling salesman tour.

### 46 · Linear programming

**Which production plan fits the budget?**

`cs50ai-linear` · Requires 42 · Local

- **Try** — Drag two supply limits.
- **Guide** — Translate linear costs, resource inequalities and nonnegative bounds.
- **Apply** — Formulate a two-variable program and check a solver result at feasible corners.
- **Review** — infeasible limits · plot feasible region · inequality reversed · staff hours.

### 47 · Constraint satisfaction

**Which schedules are legal before search?**

`cs50ai-domains` · Requires 42 · Trace

- **Try** — Place shifts in candidate slots.
- **Guide** — Separate hard constraints from soft preferences and encode variables, domains and unary, binary and global constraints.
- **Apply** — Model a berth assignment and enforce node consistency.
- **Review** — empty domain · draw constraint graph · mixing variables and values · room booking.

### 48 · Arc consistency and AC-3

**Does every choice have support next door?**

`cs50ai-arcs` · Requires 47 · Python

- **Try** — Remove one available dock.
- **Guide** — Revise a directed arc and requeue affected neighbours with AC-3.
- **Apply** — Implement propagation until stable or a domain empties.
- **Review** — no shared constraint · trace queue · wrong arc direction · colour regions.

### 49 · Backtracking and inference

**Can consistent domains still hide a dead end?**

`cs50ai-backtrack` · Requires 48, 04 · Python

- **Try** — Try two colours on a triangle.
- **Guide** — Distinguish complete and consistent assignments, undo failed choices and maintain arc consistency.
- **Apply** — Implement recursive search with branch-local domains and a failure result.
- **Review** — completed assignment · draw recursion tree · leaked pruning · equipment matching.

### 50 · MRV, degree and value ordering

**Which decision reduces future search?**

`cs50ai-ordering` · Requires 49 · Python

- **Try** — Compare search tree sizes after reordering.
- **Guide** — Select minimum remaining values, break ties by degree and try least constraining values first.
- **Apply** — Implement all three heuristics with deterministic ties and compare node counts.
- **Review** — equal scores · read support table · reversed value rank · puzzle grid.

### 51 · Shift patterns · Build Shared timetables

**Can linked timetables agree on shared slots?**

`cs50ai-shifts` · Requires 48 · Python

- **Try** — Overlay crew and vessel schedules.
- **Guide** — Treat each shift as an ordered pattern with length and intersection restrictions.
- **Apply** — Filter by length, revise shared positions and propagate constraints across schedules.
- **Review** — no overlap · draw slot map · off-by-one overlap · radio schedules.

### 52 · Complete roster · Test Shared timetables

**Will the scheduler find a plan or prove failure?**

`cs50ai-roster` · Requires 50, 51 · Python

- **Try** — Withdraw a pattern from the roster.
- **Guide** — Check uniqueness, overlap consistency and completion separately.
- **Apply** — Combine ordered backtracking with propagation, verify all constraints and reject an impossible instance.
- **Review** — one slot · trace rollback · reused pattern · add a new crew.

## Week 4 · Machine Learning Lab

[Learning lecture notes](https://cs50.harvard.edu/ai/notes/4/) · 16 lessons · Booking risk and Crate strategy

### 53 · Supervised learning

**What information is available at prediction time?**

`cs50ai-examples` · Entry point · Trace

- **Try** — Hide future booking columns.
- **Guide** — Distinguish features, labels, classification, regression and unlabeled data.
- **Apply** — Define a training table and a held-out split without leaking future outcomes.
- **Review** — unlabeled row · read feature matrix · target leakage · energy demand.

### 54 · Nearest neighbours

**Which examples should vote on a new booking?**

`cs50ai-neighbours` · Requires 53 · Python

- **Try** — Move a point and vary k.
- **Guide** — Trace distance, scaling and majority voting.
- **Apply** — Implement nearest-neighbour classification with a documented tie rule.
- **Review** — duplicate points · draw boundary · unscaled distance · classify packages.

### 55 · Perceptron learning

**How does a mistake move a decision boundary?**

`cs50ai-perceptron` · Requires 53 · Python

- **Try** — Drag a misclassified point.
- **Guide** — Compare hard and soft thresholds and compute a perceptron update using weights and bias.
- **Apply** — Write one training pass and expose the limit on XOR.
- **Review** — zero score · sketch separating line · wrong update direction · sensor threshold.

### 56 · Support vector machines

**Which separating line is most robust?**

`cs50ai-margin` · Requires 55 · Trace

- **Try** — Drag a support vector.
- **Guide** — Compare support vector margins and nonlinear feature maps.
- **Apply** — Rank candidate separators by margin and test a transformed feature.
- **Review** — touching boundary · identify supports · maximizing training accuracy alone · circular clusters.

### 57 · Regression

**How long will loading take?**

`cs50ai-regression` · Requires 53 · Trace

- **Try** — Change the slope of a prediction line.
- **Guide** — Distinguish continuous targets from class decisions.
- **Apply** — Fit a line from candidate coefficients and predict unseen loading times.
- **Review** — constant labels · read residual plot · extrapolation as certainty · fare estimate.

### 58 · Loss functions

**Which errors matter most?**

`cs50ai-loss` · Requires 57, 54 · Python

- **Try** — Increase one extreme residual.
- **Guide** — Contrast zero-one, absolute and squared loss.
- **Apply** — Code three losses and show when the preferred model changes.
- **Review** — perfect prediction · compare residual tables · signed cancellation · missed departure cost.

### 59 · Generalization and overfitting

**Why does training improve while validation gets worse?**

`cs50ai-generalize` · Requires 58 · Python

- **Try** — Increase model complexity.
- **Guide** — Compare holdout and k-fold cross-validation with an untouched final test.
- **Apply** — Generate non-overlapping folds and diagnose overfitting from training and validation scores.
- **Review** — tiny fold · read learning curves · tuning on test data · seasonal split.

### 60 · Regularization and scikit-learn

**What does a complexity penalty change?**

`cs50ai-regularize` · Requires 59 · Local

- **Try** — Increase the penalty on large coefficients.
- **Guide** — Combine fit loss and regularization and trace a scikit-learn fit and predict cycle.
- **Apply** — Choose a penalty using validation data and compare with an unregularized baseline.
- **Review** — zero penalty · read coefficient paths · fitting scaler on test data · noisy forecast.

### 61 · Cancellation classifier · Build Booking risk

**Can a classifier recognize cancellation risk?**

`cs50ai-bookings` · Requires 54, 60 · Local

- **Try** — Inspect mixed booking records.
- **Guide** — Map booleans, categories, dates and numbers to typed features and a binary target.
- **Apply** — Load a fresh CSV and fit a one-neighbour scikit-learn pipeline using training data only.
- **Review** — missing value · map headers to features · label retained as input · new season.

### 62 · Sensitivity and specificity · Test Booking risk

**Which mistakes does high accuracy conceal?**

`cs50ai-metrics` · Requires 61 · Local

- **Try** — Try a classifier that never predicts cancellation.
- **Guide** — Read true and false positives and negatives for both classes.
- **Apply** — Compute sensitivity and specificity from held-out predictions and compare to a constant baseline.
- **Review** — absent positive class · reconstruct confusion matrix · swapped denominator · rare defects.

### 63 · Reinforcement learning and MDPs

**What should a learning agent be rewarded for?**

`cs50ai-rewards` · Requires 35 · Trace

- **Try** — Trade a quick reward for later gains.
- **Guide** — Represent states, actions, transitions, rewards and policy in a Markov decision process.
- **Apply** — Encode legal actions and compare two trajectories by discounted return.
- **Review** — terminal state · read reward graph · rewarding loops · battery charging.

### 64 · Q-learning

**How does one outcome change a future decision?**

`cs50ai-qlearn` · Requires 63 · Python

- **Try** — Replay a single rewarded action.
- **Guide** — Trace learning rate, discount and maximum legal future Q-value.
- **Apply** — Implement one Q-learning update with zero future value at termination.
- **Review** — unseen pair · fill Q table · ignoring negative rewards · alternate discount.

### 65 · Exploration and exploitation

**When should a trained agent experiment?**

`cs50ai-explore` · Requires 64 · Python

- **Try** — Change epsilon over repeated trials.
- **Guide** — Separate greedy choice from exploration and contrast a Q table with function approximation on large state spaces.
- **Apply** — Implement a seeded epsilon-greedy policy and compare evaluation rewards.
- **Review** — epsilon endpoints · read visit counts · sampling illegal actions · vending allocation.

### 66 · Crate game · Build Crate strategy

**Can the dock agent learn from taking the last crate?**

`cs50ai-reserves` · Requires 65 · Python

- **Try** — Play a turn in a multi-store depletion game.
- **Guide** — Encode immutable state-action keys and penalize taking the last item.
- **Apply** — Build a sparse Q table with default zero, legal moves, best future value and reward updates.
- **Review** — one crate · inspect stored pairs · mutable key · unequal warehouses.

### 67 · Self-play evaluation · Test Crate strategy

**Does self-play beat a fixed opponent?**

`cs50ai-selfplay` · Requires 66 · Python

- **Try** — Replay a win from both sides.
- **Guide** — Credit each player’s previous move and handle terminal rewards.
- **Apply** — Train through self-play, then evaluate a frozen greedy agent against random and scripted opponents.
- **Review** — forced loss · compare seeds · crediting the other player · unseen inventory using Q-value function approximation.

### 68 · Unsupervised learning and k-means

**Can patterns emerge without labels?**

`cs50ai-clusters` · Requires 54 · Python

- **Try** — Seed two different sets of centres.
- **Guide** — Alternate nearest-centre assignment and mean updates in k-means.
- **Apply** — Implement clustering to stability with an empty-cluster policy and compare two starts.
- **Review** — identical samples · read centroid paths · using labels to fit · group voyages.

## Week 5 · Neural Network Lab

[Neural Networks lecture notes](https://cs50.harvard.edu/ai/notes/5/) · 13 lessons · Harbour symbols

### 69 · Artificial neurons

**What signal does a single neuron send?**

`cs50ai-neuron` · Requires 55 · Python

- **Try** — Adjust two weights and a bias.
- **Guide** — Connect a dot product to a neuron’s pre-activation.
- **Apply** — Implement a weighted sum and recover a simple threshold gate.
- **Review** — zero input · draw weighted edges · missing bias · tide alarm.

### 70 · Activation functions

**How does activation change the output?**

`cs50ai-activation` · Requires 69 · Trace

- **Try** — Sweep one input through several functions.
- **Guide** — Contrast step, sigmoid and ReLU, then normalize class scores with softmax.
- **Apply** — Choose and implement outputs for binary and multiclass decisions.
- **Review** — equal logits · graph saturation · raw scores as probabilities · multiple independent labels.

### 71 · Multilayer networks

**Why can a hidden layer separate XOR?**

`cs50ai-forward` · Requires 70 · Python

- **Try** — Trace four inputs through two hidden units.
- **Guide** — Track layer dimensions and the effect of nonlinear composition.
- **Apply** — Compute batched forward outputs for a tiny multilayer network.
- **Review** — single example · label matrix shapes · missing nonlinearity · three-class sensor.

### 72 · Gradient descent

**Which direction reduces prediction error?**

`cs50ai-gradient` · Requires 58, 69 · Python

- **Try** — Move a weight on a loss curve.
- **Guide** — Relate slope to learning rate and compare batch, stochastic and mini-batch updates.
- **Apply** — Implement gradient descent for one weight and identify overshoot.
- **Review** — zero slope · graph step history · adding the gradient · noisy batch.

### 73 · Backpropagation

**How much did each hidden weight contribute to error?**

`cs50ai-backprop` · Requires 71, 72 · Python

- **Try** — Change one hidden connection.
- **Guide** — Apply the chain rule backwards and accumulate contributions along paths.
- **Apply** — Compute two-layer gradients and compare with numerical differences.
- **Review** — inactive ReLU · annotate gradient flow · updating weights mid-pass · shared input.

### 74 · Dropout

**Why switch off neurons during training?**

`cs50ai-dropout` · Requires 73, 59 · Trace

- **Try** — Replay a fixed dropout mask.
- **Guide** — Contrast training and inference mode and monitor validation loss.
- **Apply** — Apply a scaled training mask and test repeatable inference on unchanged inputs.
- **Review** — zero dropout · read gap curves · random evaluation · smaller model.

### 75 · TensorFlow and Keras

**How do we train a network on labelled examples?**

`cs50ai-keras` · Requires 74 · Local

- **Try** — Inspect a tiny digit dataset.
- **Guide** — Connect TensorFlow and Keras layers to loss, optimizer, fit and evaluate.
- **Apply** — Configure a dense classifier, verify output dimensions and evaluate on held-out digits.
- **Review** — single batch · read training history · label and loss mismatch · new class count.

### 76 · Computer vision and convolution

**What does an image filter detect?**

`cs50ai-vision` · Requires 71 · Python

- **Try** — Slide a kernel across a dock image.
- **Guide** — Represent pixels and channels, then compute image convolution windows.
- **Apply** — Implement a valid sliding filter and verify an edge response by hand.
- **Review** — kernel matches image · draw feature map · channel mix-up · blur filter.

### 77 · Pooling

**What information survives downsampling?**

`cs50ai-pool` · Requires 76 · Trace

- **Try** — Shift an edge by one pixel.
- **Guide** — Compare max and average pooling with different strides.
- **Apply** — Compute pooled maps and output shapes for a new array.
- **Review** — odd dimensions · trace winning pixels · stride confusion · downsample audio.

### 78 · Convolutional networks

**How does a CNN turn pixels into a prediction?**

`cs50ai-cnn` · Requires 75, 77 · Local

- **Try** — Compare learned maps with raw pixels.
- **Guide** — Trace convolution, activation, pooling, flattening and dense classification.
- **Apply** — Specify a CNN and check dimensions and parameter sharing against a dense baseline.
- **Review** — tiny input · read architecture summary · premature flattening · grayscale icons.

### 79 · Harbour sign recognition · Build Harbour symbols

**Can we prepare a reliable harbour-symbol dataset?**

`cs50ai-signals` · Requires 78 · Local

- **Try** — Inspect rotated and mislabelled signs.
- **Guide** — Read class folders, resize images and standardize channel order.
- **Apply** — Build a portable image loader and train a CNN on original icons split by source design.
- **Review** — unreadable file · inspect batch tensor · duplicate designs across splits · new resolution.

### 80 · Model comparison · Test Harbour symbols

**Which symbol classifier should we keep?**

`cs50ai-evaluate` · Requires 79 · Local

- **Try** — Inspect confident mistakes.
- **Guide** — Vary one architecture choice per run and reserve final test images.
- **Apply** — Compare validation runs, evaluate once on held-out icons and write a reproducible experiment report.
- **Review** — rare class · read confusion grid · changing several factors · low-light set.

### 81 · Recurrent networks

**Why does input order matter to a network?**

`cs50ai-memory` · Requires 71, 73 · Python

- **Try** — Reverse a sequence of signal flashes.
- **Guide** — Contrast feed-forward networks with an unrolled recurrent network sharing weights and hidden state.
- **Apply** — Compute a recurrent trace and demonstrate where long-range information is lost.
- **Review** — empty sequence · annotate time steps · state leaked across samples · word sequence.

## Week 6 · Language Lab

[Language lecture notes](https://cs50.harvard.edu/ai/notes/6/) · 15 lessons · Robot interpreter and Context inspector

### 82 · Syntax and semantics

**Can one instruction have two meanings?**

`cs50ai-meaning` · Entry point · Review

- **Try** — Move a modifier in a robot command.
- **Guide** — Distinguish syntax, semantics and attachment ambiguity.
- **Apply** — Describe two valid interpretations and request the missing clarification.
- **Review** — grammatical nonsense · compare parse trees · order ignored · ambiguous dispatch.

### 83 · Context-free grammar

**What makes a sentence derivable?**

`cs50ai-grammar` · Requires 82 · Python

- **Try** — Expand symbols into command words.
- **Guide** — Separate terminals, nonterminals, start symbol and recursive production rules.
- **Apply** — Write a context-free grammar that accepts target forms and rejects malformed orders.
- **Review** — one-word command · read derivation · overbroad production · dock announcements.

### 84 · Tokenization

**Where should a sentence be split?**

`cs50ai-tokenize` · Requires 82 · Local

- **Try** — Compare whitespace with NLTK sentence and word tokenization.
- **Guide** — Trace case normalization, punctuation and words containing letters and digits.
- **Apply** — Implement a text preprocessor with an explicit token retention policy.
- **Review** — punctuation only · annotate token boundaries · dropping mixed tokens · contractions.

### 85 · NLTK parse trees

**Why might a parser return several trees?**

`cs50ai-trees` · Requires 83, 84 · Local

- **Try** — Run a chart parser on a short command.
- **Guide** — Read an NLTK tree and locate repeated constituent labels.
- **Apply** — Enumerate parses and distinguish vocabulary gaps from missing grammar rules.
- **Review** — no parse · read bracket notation · only first parse kept · nested route.

### 86 · Robot command grammar · Build Robot interpreter

**Can a robot understand linked instructions?**

`cs50ai-commands` · Requires 85 · Local

- **Try** — Combine a movement with a pickup.
- **Guide** — Extend lexical categories and productions without enumerating sentences.
- **Apply** — Build a command parser covering modifiers, prepositions and conjunctions with original test sentences.
- **Review** — unknown verb · trace token to leaf · hardcoded sentences · new object.

### 87 · Noun phrase chunks · Test Robot interpreter

**Which noun phrases identify the smallest objects?**

`cs50ai-chunks` · Requires 86 · Local

- **Try** — Highlight nested noun phrases.
- **Guide** — Traverse subtrees and exclude noun phrases containing another noun phrase.
- **Apply** — Extract minimal noun phrases per parse and test nesting, repeated objects and malformed input.
- **Review** — no noun phrase · mark spans · returning only nouns · location descriptions.

### 88 · N-grams and Markov text

**How much context predicts the next word?**

`cs50ai-ngrams` · Requires 84, 35 · Python

- **Try** — Compare character and word n-grams from unigrams through trigrams.
- **Guide** — Count contiguous windows and normalize next-token frequencies as a Markov model.
- **Apply** — Build a seeded generator with boundary tokens and an unseen-context policy.
- **Review** — one-token corpus · read transition counts · crossing sentence boundaries · weather captions.

### 89 · Bag of words

**What does a word-count model forget?**

`cs50ai-bow` · Requires 84, 53 · Python

- **Try** — Shuffle words while preserving counts.
- **Guide** — Construct a training vocabulary and bag-of-words features.
- **Apply** — Encode unseen messages and exhibit two meanings with the same vector.
- **Review** — empty message · read sparse matrix · vocabulary leakage · maintenance tags.

### 90 · Naive Bayes

**Can rare words overwhelm a message classifier?**

`cs50ai-naive` · Requires 89, 30 · Python

- **Try** — Introduce a word missing from one class.
- **Guide** — Combine priors and conditionally independent likelihoods with additive smoothing including the Laplace case.
- **Apply** — Implement log-space naive Bayes and explain a misclassified harbour report.
- **Review** — unseen term · read count table · omitted class prior · support inbox.

### 91 · Word representations

**How can two related words be close?**

`cs50ai-vectors` · Requires 89 · Trace

- **Try** — Compare one-hot and dense representations.
- **Guide** — Interpret distributional context and cosine similarity.
- **Apply** — Rank neighbours by cosine similarity and handle zero vectors.
- **Review** — identical direction · inspect vector projection · raw magnitude bias · multilingual labels.

### 92 · Word2vec and sequence models

**What does predicting context teach a model?**

`cs50ai-embeddings` · Requires 91, 81 · Local

- **Try** — Change the word2vec context window.
- **Guide** — Construct centre-context examples and contrast fixed embeddings with recurrent sequence representations.
- **Apply** — Generate skip-gram training pairs and inspect neighbours before and after a corpus change.
- **Review** — singleton sentence · map window to pairs · crossing documents · ambiguous bank.

### 93 · Scaled dot-product attention

**Which tokens matter to a particular query?**

`cs50ai-attention` · Requires 92, 70 · Python

- **Try** — Move the relevant word farther from a pronoun.
- **Guide** — Compute scaled query-key scores, row softmax and weighted values versus a single recurrent summary.
- **Apply** — Implement one attention head on small matrices and check each weight row sums to one.
- **Review** — identical keys · read heatmap axis · normalization over queries · translation alignment.

### 94 · Transformers

**How does a transformer preserve order and context?**

`cs50ai-transformer` · Requires 93 · Review

- **Try** — Remove position information and compare outputs.
- **Guide** — Trace positional encoding, multi-head self-attention, residual and feed-forward layers, encoder, decoder and causal masks.
- **Apply** — Diagram a translation pass and distinguish BERT masked prediction from autoregressive generation.
- **Review** — one token · inspect causal mask · future tokens visible · reorder a prompt.

### 95 · Masked word explorer · Build Context inspector

**How does context change a missing-word prediction?**

`cs50ai-mask` · Requires 94 · Local

- **Try** — Mask one word in two harbour messages.
- **Guide** — Locate the mask token, align subword labels, rank logits and map attention weights to colour intensity.
- **Apply** — Run a pretrained masked-language model, validate one mask and export labelled attention grids for every layer and head.
- **Review** — missing mask · inspect tensor axes · special-token offset · split word.

### 96 · Attention analysis · Test Context inspector

**Does a bright attention cell prove a language rule?**

`cs50ai-interpret` · Requires 95 · Review

- **Try** — Compare two heads on controlled sentence pairs.
- **Guide** — Test a proposed relationship against counterexamples and distinguish attention from causal explanation.
- **Apply** — Write two head analyses with multiple original examples each, a failed prediction and limits on the claim.
- **Review** — uniform attention · read transposed axes · cherry-picked sentence · test a new grammatical relation.

## Implementation contract

Follow the [course guide](../COURSES.md), [authoring guide](../AUTHORING.md) and [shared lab builder](../../src/curriculum/lab.ts). This plan does not register the course.

1. **Registration.** When implementation starts, scaffold once with `npm run course:new -- cs50ai "AI Lab" --plugin`. Keep draft status and use `cs50ai-agent` as the opening lesson. Register the seven areas in order with the linked notes as sources. Reuse discovery, guest progress, course switching, backup, review scheduling and the existing picker.
2. **Lessons.** Use the CSV’s ID for both concept and lesson, version 1. Resolve prerequisites in the catalogue before constructing units. Use `labUnit` and `labIndex` for the course’s practice plugin. Derive search keywords from the title, lab, project and algorithm synonyms. Write a concise principle from the guide and a specific false belief from the repair prompt. The trial keys are `try`, `guide`, `apply`, then `review-1` through `review-4`. Preserve the order and version incompatible tasks. Set an appropriate follow-up review and explain why it helps. Offer three levels of help, ending with a worked example and reasoning. Require another attempt on a fresh case after a reveal.
3. **Assessment.** “Trace” uses a generated state or structured decision with a checkable reason. “Python” uses the existing isolated Python worker for small programs. Use pure functions and bounded input. Compare legal alternatives by invariant, use tolerances for numeric answers, and use controlled random streams for policy checks. “Local” pairs a browser task with an independent library exercise. “Review” requires human evaluation of the reasoning alongside a checkable browser task. A browser completion never certifies the external work.
4. **Execution.** Keep browser practice free, with no hosted AI account or API key. Offer small, labelled recorded traces when a library cannot run in the worker. Provide separate downloadable labs with tested version pins, licenses, synthetic inputs, expected shapes, setup, CPU-friendly limits and failure recovery. Use a linear solver for 46, scikit-learn for 60–62, TensorFlow/Keras for 75 and 78–80, NLTK for 84–87, a small embedding model for 92 and a pretrained masked model for 95–96. Disclose download sizes and model terms before installing. Cached examples must be distinguishable from learner-run training.
5. **Sandbox and projects.** Use an independent versioned `sandbox` workshop. Save compact inputs, seed, prediction, source, result summary and a short reflection. Keep datasets, weights and large files outside the shared draft. Validate total serialized size against [draftLimit](../../src/engine/plugin.ts), reject unknown fields, and restore text without running it. Provide explicit Run and Stop. Keep a visible source and seed for each comparison. Separate lesson completion, locally reproduced runs and independent review. Bind project evidence explicitly to stable build and test IDs.
6. **Access.** Give each graph an equivalent ordered list or table. Support touch, keyboard, reduced motion, labelled values, and distinctions beyond colour. Preserve code on timeout or worker failure and allow retry without recording an incorrect answer. Avoid drag-only controls, large downloads on course selection and external transmission of learner work.

### Worked pilot · 09, fastest delivery

Use an undirected ferry graph. Port–Cove–Beacon takes 5 + 7 minutes. Port–Reef–Gull–Beacon takes 2 + 3 + 3. For the first A* trace, use remaining estimates of 6, 4, 4, 2 and 0 for Port, Cove, Reef, Gull and Beacon respectively. Break ties by insertion order and show the frontier, accumulated cost, estimate and parent after each pop.

| Key | Learner action | Evidence |
| --- | --- | --- |
| try | Choose a route for fewest crossings, then fastest arrival. | BFS uses two crossings in 12 minutes. The three-crossing route takes 8. |
| guide | Add eight minutes to Gull–Beacon and replay A*. | The northern route now wins in 12 minutes against 16. Explain why the original lower bounds still hold. |
| apply | Write a Python route finder on a new weighted map. | Return a legal minimum-cost path or a documented unreachable result. Check a cheaper rediscovery and compare with an independent reference. |
| review-1 | Two distinct paths tie. | Accept either valid optimum. |
| review-2 | Inspect a partially filled priority table. | Compute the next frontier entry from cost and estimate. |
| review-3 | Repair code marking a node final on insertion. | A later cheaper path replaces the cost and parent. |
| review-4 | Switch the objective to tolls. | Reject a time-based estimate that can overstate toll cost. Supply a safe lower bound. |

### Validation and rollout

- **Pilot first.** Build 01–05 and 08–09 for search, 06–07 for linked project persistence, and a technical prototype for 95 using recorded tensors plus a local run. Observe whether a learner can explain the route change, recover a draft and distinguish a recorded result from a live one.
- **Before publication.** Check 96 distinct questions, an acyclic prerequisite order, 288 steps, 384 reviews and 24 linked project lessons. Reject unchanged examples on independent tasks. Exercise wrong, correct, alternate, boundary and interrupted runs. Verify train/test separation, held-out graph topologies, impossible constraints, repeated seeds and tolerances.
- **Regression.** Compare the existing 340 lessons and 2,448 activities before and after registration. Target 436 lessons and 3,120 activities overall. Test every new journey and review, full guest continuity, reload, source export, prior backups, keyboard use, phone reflow and runtime failure. Run registration proof and the repository verification suite. Reproduce each download from clean setup.
- **Evidence.** Keep every row planned here until authored. Track playable, verified and learner-tested separately in the existing coverage process. Require technical evidence before verification and independent observations before claiming learning outcomes. Recheck official notes and briefs before release.
