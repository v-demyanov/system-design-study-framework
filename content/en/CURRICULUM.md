# System Design learning curriculum

A self-study framework for System Design interviews based on the [Balun.Courses — System Design](https://balun.courses/courses/system_design#program) curriculum.

This is not a rigid schedule, but a path made of modules, blocks, and checkpoints. The learner chooses the pace.

## What completing the curriculum means

The curriculum is considered complete when:

- [ ] all 8 modules are completed: theory, block questions, integration tasks, final checkpoint;
- [ ] `designs/` contains 6 design docs for systems from modules 6–8;
- [ ] 2 mock interviews with the `mock-interviewer` agent are completed with a score of at least 3.5/5;
- [ ] weak areas from mock reviews have been addressed;
- [ ] optional: a final capstone — a full design of an unfamiliar system.

Outcome: you can complete a System Design interview in 45 minutes — from requirements and load estimation to architecture, deep dive, failures, and trade-offs.

## Modules and blocks

| # | Module | Blocks | What you should be able to do after the module |
|---|---|---|---|
| 1 | [Fundamentals of System Design](modules/01-fundamentals.md) | M1.1–M1.6 | Requirements, NFRs, load, SLO, balancing, proxy |
| 2 | [Caching, API, and Observability](modules/02-caching-api-observability.md) | M2.1–M2.3 | Cache, API, idempotency, realtime, metrics/logs/traces |
| 3 | [Storage and Data Delivery](modules/03-storage-and-delivery.md) | M3.1–M3.3 | Choosing a DB, indexes, transactions, WAL, queues, storage |
| 4 | [Distributed Data Storage](modules/04-distributed-storage.md) | M4.1–M4.4 | Replication, sharding, CAP/PACELC, CDN, CDC |
| 5 | [Design Patterns and Techniques](modules/05-patterns.md) | M5.1–M5.3 | Architectures, EDA, SAGA, consensus, fault tolerance |
| 6–8 | [Popular Systems](modules/06-08-popular-systems.md) | M6.1–M6.6 | VK feed, WhatsApp, Booking, Google Drive, Taxi, LeetCode |

Each block contains topics, questions after the theory, and a status. Full block maps are in the module files.

## How a module works

1. **Block theory** — go through the block's topics and write key points into the module notes.
2. **Block questions** — 3–5 questions after the theory. The block is not complete without them.
3. **Next block** — repeat the cycle.
4. **Integration tasks** — 5 tasks in `modules/NN-...-tasks.md`.
5. **Final checkpoint** — questions covering the whole module.
6. **Closing the module** — only after all the items above.

The detailed workflow is in [`modules/README.md`](modules/README.md).

## Module order

Recommended order is 1 → 8, but it is **not mandatory**. The user can choose any module, go back, or move forward with gaps.

- Skipping unfinished modules triggers a warning.
- Skipped modules are not considered completed.
- Previously unlocked modules remain available for review.
- Final completion of the curriculum requires all 8 modules to be completed, in any order.

## Mock interviews

A mock can be run **at any time**, even if the current module is not complete. It does not change the active module or require switching the gate.

- the user asks to run a mock interview;
- the `mock-interview` skill is loaded;
- the interview is conducted by the `mock-interviewer` agent;
- format: 45 minutes, the candidate leads, the interviewer asks follow-up questions and does deep dives;
- scoring — using [`templates/mock-rubric.md`](templates/mock-rubric.md);
- outcome and review — in `mocks/YYYY-MM-DD-<system>.md`.

Mocks are held after module 5 and after modules 6–8; the final one is on an unfamiliar system.

## Designs

`designs/` is the folder for **your** design docs:

- 6 systems from modules 6–8;
- mock interview drafts;
- optional capstone.

Your design docs live in [`designs/`](../../designs/README.md).

## Recommended pace

- **Comfortable:** 2 sessions per week, 60–90 minutes each.
- **Intensive:** 3–4 sessions per week.
- **Minimum:** 1 session per week.

No hard deadlines. What matters is not skipping the questions for a block and not closing a module without the tasks and checkpoint.

## What is out of scope

- an end-to-end product project;
- writing code;
- memorizing all terms: the focus is on understanding and trade-offs.
