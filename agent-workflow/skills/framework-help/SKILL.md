# Framework Help

Use this skill when the learner asks how the framework works, what to do next, how to start or continue, what commands exist, or how to update their fork. Examples: "help", "how does this work", "what should I do next", "where am I", "how do I switch language", "how do I update my fork".

## What it does

Explains the framework and the learner's current position without changing any state. It is a guided tour plus a "what now" answer.

## Workflow

1. Read the current state and preferences without modifying them:
   ```bash
   scripts/study status
   ```
   Also read `.study/config.json` if you need the raw language value.
2. Read the framework overview in the learner's language:
   - `content/<lang>/README.md`, fallback `content/en/README.md`;
   - `README.md` at the repository root (English canonical overview);
   - `VERSION` and, if the question is about updates, the latest entries of `CHANGELOG.md`.
3. Read `content/<lang>/CURRICULUM.md` (fallback `content/en/`) for the program: modules 1–8, what each covers, and the completion criteria.
4. Answer in the **learner's language** (from `.study/config.json` or their explicit request), covering only what they asked for, in this order:
   - **Where you are now:** active module, unlocked modules, completed modules, integration tasks status, language.
   - **What this framework is:** modules 1–8, the lesson format (review → theory → block questions → practice → summary), and the module lifecycle (theory → block questions → integration tasks → final checkpoint → close the module).
   - **What to do next:** one concrete suggestion based on the state — e.g. continue the active module's current block, answer pending block questions, do integration tasks, run the final checkpoint, or close the module. Mention the matching prompt the learner can type.
   - **Useful prompts and commands** (only the relevant ones):
     - start/continue: "start module 1", "continue", "explain <topic> again";
     - switch module: "switch to module 5" (the agent asks for confirmation, then runs `scripts/study switch 5 --yes`);
     - language: `scripts/study language ru` (or `en`);
     - state: `scripts/study status`;
     - mock interview: "run a mock interview" (any time, does not change state);
     - tasks and checkpoint: they live in `content/<lang>/modules/`;
     - notes and journal: `notes/<lang>/<module-file>.md`, `notes/<lang>/PROGRESS.md`;
     - designs and mocks: `designs/`, `mocks/`;
     - framework maintenance (only when the learner wants to edit the framework itself): `agent-workflow/skills/framework-maintenance/SKILL.md` and `scripts/study maintenance on|off`.
5. If the question is about **updating a fork**, explain the fork model:
   - each learner works in their own fork; `origin` = their fork, `upstream` = the framework repository `https://github.com/v-demyanov/system-design-study-framework.git`;
   - framework-owned files are updated by upstream; learner-owned files (`notes/<lang>/*`, `designs/*`, `mocks/*`, and the values in `.study/state.json` / `.study/config.json`) are never touched by upstream;
   - update via **Sync fork → Update branch** on GitHub and `git pull`, or locally `git fetch upstream && git merge upstream/main`;
   - on a conflict in `.study/state.json`, keep the learner's values; verify with `scripts/study status`.
6. Do not edit files, do not change module state, and do not start a lesson in the same reply — end with the next step and wait for the learner's answer.

## Important

- Keep the answer short and practical; do not dump the whole README unless the learner asks for the full overview.
- Explain in the learner's language even when reading English canonical files.
- Never edit `.study/state.json` by hand and never switch modules without explicit confirmation.
