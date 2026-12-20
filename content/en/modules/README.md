# How modules are organized

A short map for a new reader. In this document `NN` means a module number and `<lang>` means a locale (`en`, `ru`, ...).

## Two kinds of practice

| What | Where | When | Why |
|---|---|---|---|
| **Block questions** | `content/<lang>/modules/NN-...md` → `## Block questions` | Right after block theory | Check that the topic is understood |
| **Integration tasks** | `content/<lang>/modules/NN-...-tasks.md` | After all module blocks | Check application of the whole module |
| **Final checkpoint** | `content/<lang>/modules/NN-...md` → `## Self-check questions` | After tasks | Final module check |

Block questions are **not tasks** and are not in `*-tasks.md`.

## Module flow

```text
Module N
  ├── Block MN.1: theory → block questions → block closed
  ├── Block MN.2: theory → block questions → block closed
  ├── Integration tasks (NN-...-tasks.md)
  ├── Final checkpoint
  └── Module closed
```

## Files

| File | Purpose |
|---|---|
| `content/<lang>/modules/NN-...md` | Block map, topics, theory, block questions, checkpoint (canonical content only) |
| `content/<lang>/modules/NN-...-tasks.md` | Only integration tasks for the module |
| `notes/<lang>/<module-file>.md` | Personal conspects for the module |
| `notes/<lang>/PROGRESS.md` | Human-readable journal and module status |
| `content/<lang>/templates/module-template.md` | Template for a new module |
| `content/<lang>/templates/module-tasks-template.md` | Template for integration tasks |

## Where to check status

- Machine state: `scripts/study status` (`.study/state.json`) — active/unlocked/completed modules.
- Human journal: `notes/<lang>/PROGRESS.md`.
- Module file: the `## Blocks` table and checkboxes.
- Tasks: `## Status` inside `*-tasks.md`.

## Rules for new modules

1. Copy `content/<lang>/templates/module-template.md`.
2. Fill in the block map and topics.
3. Write 3–5 questions per block.
4. Write module-wide checkpoint questions.
5. Copy `content/<lang>/templates/module-tasks-template.md` and write 3–5 integration tasks.
6. Do not duplicate block questions in tasks.

## Framework maintenance

The user asks naturally to change the framework. The agent loads `agent-workflow/skills/framework-maintenance/SKILL.md`, enables maintenance with `scripts/study maintenance on`, edits canonical content and alt locales, then disables it with `scripts/study maintenance off`.

## Switching modules

Use `agent-workflow/skills/module-navigation/SKILL.md`. Any module order is allowed; skipped modules are not marked complete; `maxUnlockedModule` never decreases. State is changed through the harness adapter or `scripts/study switch <n> --yes` after user confirmation.

## Mock interviews

Can run at any time, independently of the active module and unfinished tasks, and never change `.study/state.json`. Use `agent-workflow/skills/mock-interview/SKILL.md` and `agent-workflow/roles/mock-interviewer.md`.
