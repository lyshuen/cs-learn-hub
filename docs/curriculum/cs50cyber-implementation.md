# CS50 Cybersecurity · Cyber Defense Lab

[Original plan](cs50cyber.md) · [84-lesson design register](cs50cyber.csv) · [Coverage](../../COVERAGE.md) · [Course folder](../../src/courses/cs50cyber/)

Run `npm run dev`. Open `/#/cs50cyber` in the local preview. Start with the cost of protecting a single ferry pass and compare it with the impact of exposing payroll. Select **Security Sandbox** from the course home to try the independent workbench.

## Learning path

| Lessons | Department | Independent investigation |
| --- | --- | --- |
| 01–14 | Identity Control Center | Reconcile a carrier alert with a support call and recover a dispatcher’s account. |
| 15–30 | Data Protection Lab | Assess exposure after losing an unlocked laptop and check a recovery copy. |
| 31–48 | Network Operations Center | Explain a festival outage and decide which functions can reopen. |
| 49–66 | Secure Software Studio | Review the booking system’s release checks and respond to a supplier notice. |
| 67–78 | Privacy Observatory | Map data recipients and keep the city guide usable after consent is refused. |
| 79–84 | Incident Investigation Bureau | Select a documented incident, corroborate facts, explain the failure, propose safeguards, storyboard and rehearse. |

All 68 concept lessons, ten case lessons and six project milestones use the shared lab builder. Each has a prediction, a reasoning check, a decision with separate evidence, and four reviews. Use Field notes for a rule and the sandbox for each lesson’s longer investigation. The workbook register remains a design snapshot. Consult the coverage register for technical evidence.

## An example visit

1. Choose **Dashboard**, expand **City status** and inspect access. Open the visitor booking route and mark checkout healthy. Leave the staff route closed.
2. Predict readiness. Open the visitor staff route, read the changed result and replay the earlier configuration. Record a decision.
3. In **Incident inbox** compare the two dated records under Transit outage. Revisit lesson 48. Explain the evidence for limited sales or the additional access requirement that would justify waiting.
4. Write a finding, a reason and a follow-up in the **Evidence notebook**. Each lesson keeps its own record. Export the report before clearing entries. Use My data for a restorable backup.
5. In **Report builder** add public citations, a dated chronology and a rehearsal time. Use the official project link to check eligibility and submission requirements.

## Scope

The 19 instruments use eight local configurations each. Related lessons share a simulation. The simulation shows a simplified example and is optional in graded practice. Dashboard indicators reflect the linked service examples. They do not measure the security of the learner’s device. The risk model’s costs and incident estimates are invented for comparison. No scanning, credentials, real traffic or server-side grading are involved.

The sandbox remembers the selected tab and lesson, condition switches, notes and report fields. Undo history and predictions are temporary. The shared workshop draft is bounded at 20,000 characters. A full draft warns the learner and preserves prior work. The Markdown export includes saved simulation conditions and the notebook. Keep it private. Add personal slide details outside the Hub.

Use [Harvard’s project page](https://cs50.harvard.edu/cybersecurity/project/) for current rules. Date, CVE format, citation syntax, timing and field checks provide rehearsal feedback. They cannot establish actual eligibility, source reliability or the quality of an explanation. Independent work requires human review. The five paired cases are original practice aligned to the public units. The official forms required edX sign-in, so question-level correspondence is unverified.

## Maintenance

Review date-sensitive instructions before each edition change. Keep stable IDs and version incompatible changes. Check each simulation and saved state with [unit tests](../../tests/cs50cyber.test.ts). Exercise the [browser suite](../../e2e/cs50cyber.spec.ts) and `npm run journeys -- --grep cs50cyber`. The shared guest path visits the five cases, finishes all six project lessons and reopens the notebook. Technical results do not establish learning outcomes.
