# Framework Maintenance

Use this skill when the user asks to change the **framework itself**, not to study the current module. Examples: fix all modules, add blocks/questions, update templates, normalize tasks, improve onboarding.

## What it does

Enables maintenance mode: temporarily unlocks modules 1–8 while preserving the active module. State lives in `.study/state.json`; use the shared CLI.

## Workflow

1. Read `AGENTS.md`, `content/<lang>/modules/README.md`, and `content/<lang>/templates/`.
2. Inspect affected module and `*-tasks.md` files.
3. Enable maintenance mode:
   `scripts/study maintenance on`
   (If a harness adapter auto-enables it on skill load, do not call it twice.)
4. Preserve framework rules:
   - module files: block table with topics, theory, block questions, module-wide checkpoint;
   - module files contain canonical content only; personal conspects live in `notes/<lang>/`;
   - `*-tasks.md`: 3–5 integrative tasks, no block-question duplicates;
   - block questions live in the module file with checkboxes;
   - a module cannot be complete without block questions, tasks and checkpoint;
   - preserve useful legacy practice inside the module when applicable; do not create archive folders.
5. Make the edits. Keep IDs, paths, JSON keys and CLI commands language-neutral. If changing canonical content, update locale packs or record translation debt.
6. Check Markdown links and run `scripts/study check-staged` after staging.
7. Finish with:
   `scripts/study maintenance off`
   Adapters with auto-restore may restore automatically on the next user message.
8. Commit and push unless the user asked otherwise.

## Important

- Do not invent tasks from block questions; tasks are integrative.
- Do not delete user work without confirmation.
- Do not change the current learning module status or answer its pending questions unless asked.
- Do not edit state files manually; the CLI owns them.
