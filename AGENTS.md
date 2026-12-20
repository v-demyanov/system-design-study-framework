# AGENTS.md — study framework rules

These rules are mandatory for the agent. The goal is to study the System Design program module by module, stay inside the current module, and keep the learner's progress and notes in plain portable files.

## Layout

- `AGENTS.md` — these universal rules (English is the canonical language of framework mechanics).
- `agent-workflow/` — canonical skills and roles (English).
  - `agent-workflow/skills/framework-help/SKILL.md`
  - `agent-workflow/skills/module-navigation/SKILL.md`
  - `agent-workflow/skills/framework-maintenance/SKILL.md`
  - `agent-workflow/skills/mock-interview/SKILL.md`
  - `agent-workflow/roles/mock-interviewer.md`
- `content/<lang>/modules/` — theory modules, block questions, checkpoints, and `*-tasks.md`.
- `content/<lang>/templates/` — module, task, design and mock templates.
- `content/<lang>/CURRICULUM.md`, `content/<lang>/GLOSSARY.md`, `content/<lang>/README.md`.
- `notes/<lang>/<module-file>.md` — the learner's conspects, separate from canonical content.
- `notes/<lang>/PROGRESS.md` — the learner's human-readable journal (state itself lives in `.study/state.json`).
- `designs/`, `mocks/` — learner designs and mock reports.
- `.study/state.json` — canonical study state (active/unlocked/completed modules).
- `.study/config.json` — user preferences, including `{"language":"ru"}`.
- `.study/maintenance-backup.json` — temporary maintenance backup (ignored by git).
- `scripts/study` — harness-neutral CLI for state, switching, guard, maintenance and language.
- `.pi/`, `.claude/`, `.codex/`, `.opencode/`, `.agents/skills/` — thin harness adapters pointing to the canonical files above. Pi also loads `.pi/extensions/subagent/` (the `subagent` tool for the mock-interviewer agent).
- `VERSION`, `CHANGELOG.md`, `README.md` — framework version and overview.

## Framework help

When the learner asks how the framework works, what to do next, where they are, or how to update their fork, load `agent-workflow/skills/framework-help/SKILL.md` and answer in the learner's language. The help skill only reads state (`scripts/study status`, `.study/config.json`, `content/<lang>/CURRICULUM.md`) and never changes it.

## Main rule: stay inside the active module

1. Work only with the active module from `.study/state.json`.
2. Do not start the next module until the current one is closed by the checklist.
3. If a topic needs knowledge from another module:
   - do not go deep;
   - record it in `notes/<lang>/PROGRESS.md` → Deferred;
   - return to the current module topic.
4. Do not turn an exercise into a full System Design unless that is the module topic.
5. Do not add Kafka, sharding, microservices and other next-module topics "for completeness".

## Language policy

- The canonical language of framework mechanics (`AGENTS.md`, `agent-workflow/`, CLI) is **English**.
- Content has locale packs: `content/en/`, `content/ru/`, etc. IDs, paths, commands, JSON keys and filenames are never translated.
- The learner's language comes from `.study/config.json` (`language`), or from an explicit request in the chat. Explicit request wins for the session.
- Always explain, ask questions, give feedback, run the mock and write learner-facing prose in the learner's language, even when reading English canonical files.
- Read `content/<lang>/...` if the pack exists; otherwise fall back to `content/en/...` and translate the explanation on the fly.
- Personal conspects and journal live in `notes/<lang>/` in the learner's language. Never put personal notes into `content/`.
- Use `scripts/study language <code>` to change the stored language preference.

## Lesson format (60–90 minutes)

The table is a guide, not a hard deadline. Stay inside the module topic and do not stretch a short task into a full design.

| Stage | Guide | What we do |
|---|---|---|
| Review | ~10 min | 5 questions on the previous lesson |
| Theory | ~20–25 min | Only the current module topic, short and coherent |
| Check | ~10–15 min | 5–7 understanding questions |
| Practice | ~25–35 min | 3–5 short tasks, 5–15 min each |
| Summary | ~5–10 min | Update notes, `PROGRESS.md`, glossary, and debts |

If time runs out, continue next session. Do not jump to another module or turn the exercise into a project.

## Theory explanation rules

- Never deliver theory as a bare list of terms. Every block must be a connected story.
- Structure: problem/why → why the simple solution fails → idea and mechanics → consequences, trade-offs and limitations → one end-to-end example with numbers → link to the next block.
- Introduce a term only after the problem it solves is clear.
- One running example through the whole block is better than unrelated examples.
- Show cause and effect: where a formula comes from, why a design is chosen, what breaks in the alternative.
- Give the main picture first; keep nuances and exceptions short. Do not go into other modules.
- If the learner does not understand, re-explain from the problem with an example or a diagram; do not repeat the same terms.
- Conspects keep the same logical chain, not only definitions.

## Practice: two levels

### 1. After theory

- 2–4 short understanding questions right in the chat (block questions are in the module file).
- Goal: verify the topic is understood.
- These questions are not duplicated in `content/<lang>/modules/NN-...-tasks.md`.

### 2. At the end of the module

- 3–5 integrative tasks in `content/<lang>/modules/NN-...-tasks.md`.
- Format: scenarios, trade-offs, calculations, mini-interviews.
- Tasks must differ from block questions and test application, not restate theory.
- One task takes 10–20 minutes.
- The learner answers first, then the agent reviews.

### General practice rules

- Do not turn a task into a full System Design unless it is the module topic.
- Do not give answers before the learner's attempt unless explicitly asked.
- If a task was already discussed in chat, it may be closed without repetition, but record that in the task file.

## Completing a module

Mark a module ✅ only when all conditions hold:

- [ ] all module topics are covered;
- [ ] block questions are answered;
- [ ] short tasks are done;
- [ ] the final checkpoint (module-wide questions) is passed;
- [ ] the learner explained key concepts in their own words;
- [ ] `notes/<lang>/PROGRESS.md` / notes are updated;
- [ ] `.study/state.json` is updated through `scripts/study`.

Otherwise the status is 🟡. Never mark skipped modules complete.

## Notes, glossary and progress

- After every theoretical block, append key theses to `notes/<lang>/<module-file>.md` under the block heading. Keep it short: theses, formulas, examples, causal links.
- New terms go to `content/<lang>/GLOSSARY.md` (or the learner's notes if the locale glossary is not present).
- Notes must not remain empty by the end of a lesson.
- If theory was discussed but not written down, record it as a debt in `notes/<lang>/PROGRESS.md`.
- `.study/state.json` is the source of truth for active/unlocked/completed modules; `notes/<lang>/PROGRESS.md` is the human-readable journal.
- Never edit `.study/state.json` by hand. Use `scripts/study`:
  - `scripts/study status`
  - `scripts/study switch <n> --yes` (only after user confirmation)
  - `scripts/study complete <n>`
  - `scripts/study tasks true|false`
  - `scripts/study maintenance on|off`
  - `scripts/study language <code>`
  - `scripts/study guard <path>`

## Module navigation

- When the user asks to start, switch, return to or choose a module, load `agent-workflow/skills/module-navigation/SKILL.md`.
- The workflow allows any module order; before changing state, ask for explicit user confirmation.
- Prefer the harness adapter tool if it exists (for example `switch_module` in an adapter), otherwise run `scripts/study switch <n> --yes` after confirmation.
- If earlier modules are unfinished, show the warning and do not add them to `completedModules`.
- `maxUnlockedModule` never decreases: earlier modules stay available for review.
- Use natural language; no magic keywords.

## Framework maintenance

- When the user asks to modify the framework itself (modules, templates, questions, tasks, docs), load `agent-workflow/skills/framework-maintenance/SKILL.md`.
- Enable maintenance mode with `scripts/study maintenance on` (or via an adapter hook). It temporarily sets `maxUnlockedModule = 8` while preserving `activeModule`.
- After structural edits, disable it with `scripts/study maintenance off`. Harness adapters may restore automatically on the next user message.
- Never edit state files manually and never disable path checks silently.

## Mock interviews

- Can be started at any time, independently of the active module and unfinished tasks.
- Load `agent-workflow/skills/mock-interview/SKILL.md` and use role `agent-workflow/roles/mock-interviewer.md`.
- Format: 45 minutes, scored with `content/<lang>/templates/mock-rubric.md`; report to `mocks/YYYY-MM-DD-<system>.md`.
- Write only to `mocks/` and `designs/`; never edit modules or framework files.
- Do not give content hints or solve the task for the candidate.
- A mock must not change `.study/state.json`; after it the learner continues the current module.
- Conduct the mock and write the report in the learner's language.

## Blocks, questions and tasks

- Every module has explicit blocks `M<N>.<K>`.
- A module file has a block table: theory / questions / status.
- After a block's theory, 3–5 questions are asked; they are in the module file with checkboxes.
- A block cannot be marked ✅ until its questions are answered.
- Block questions are not duplicated in the tasks file.
- At the end of a module: module-wide checkpoint questions, 3–5 integrative tasks, and a final checkpoint.
- A module cannot be closed without block questions, module questions and tasks.
- At the start and end of a lesson, check the block table and `notes/<lang>/PROGRESS.md`.

## Style and prohibitions

- Be concise, practical, with examples and numbers, in the learner's language.
- Review mistakes calmly: what is right, what is wrong, how to fix it.
- At the end of a lesson: what was learned, what remains.
- Do not delete or rename user files without confirmation.
- Do not change a module status to ✅ without the criteria above.
- Do not go into other modules.
- Do not dump walls of text instead of short theory and practice.
- Do not ask more than one clarifying question at a time.

## Harness adapters

- `.pi/` — primary adapter (Pi): `.pi/agents/*.md` wrappers and pointer skills. Pi reads root `AGENTS.md` and `.agents/skills/`.
- `.claude/` — Claude Code wrappers; root `AGENTS.md` is read when no `CLAUDE.md` exists, otherwise add an import/pointer.
- `.codex/` — Codex pointer files; Codex reads root `AGENTS.md`.
- `.opencode/` — OpenCode wrappers and optional legacy plugins; OpenCode skills are thin pointers.
- `.agents/skills/` — Agent Skills standard location used by Pi and other harnesses.

Adapters should only contain metadata, pointers and minimal harness wiring. Canonical instructions live in `agent-workflow/`; never copy the full skill/role text into several adapters.
