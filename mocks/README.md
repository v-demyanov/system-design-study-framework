# Mock interviews

Mock interviews can be started **at any time**, regardless of the active module and unfinished tasks. A mock does not change the active module or `.study/state.json`: after it, you continue the current module.

## How to start

Just ask in chat:

```text
Run a mock interview
```

or specify the system:

```text
Run a mock interview on WhatsApp
```

The `mock-interview` skill launches `agent-workflow/roles/mock-interviewer.md` (in harnesses with subagents — as the `mock-interviewer` agent; otherwise in the current session according to the same role).

## Format

- 45 minutes; default level Middle/Senior.
- The candidate leads; the interviewer asks questions and gives no content hints.
- Structure: requirements → NFRs → load → API/data model → high-level architecture → deep dive → failures/operations/trade-offs.
- Scoring: `content/<lang>/templates/mock-rubric.md` (fallback `content/en/`), 10 criteria from 1 to 5.
- Report: `mocks/YYYY-MM-DD-<system>.md` in the learner's language.
- The mock interviewer may write only under `mocks/` and `designs/`; it must not edit modules, content, notes, state or framework files.
- Do not overwrite an existing report without user confirmation.

## Recommended points

- After module 5 (first full mock).
- After modules 6–8 (system-specific mocks).
- Final mock on an unfamiliar system.

## Report structure

1. System, level, date, duration.
2. Interview progress by phases (what was covered, time).
3. Scores by rubric with 1–2 sentence justification.
4. 3 strengths, 3 growth areas, 3 concrete next steps.
