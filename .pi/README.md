# Pi adapter (primary harness)

Pi reads the root `AGENTS.md`, discovers skills from `.agents/skills/` and `.pi/skills/`, loads the project agent `.pi/agents/mock-interviewer.md`, and loads the bundled subagent extension from `.pi/extensions/subagent/`.

## How to work in Pi

- Ask naturally: "help", "switch to module 6", "run a mock interview", or "explain CAP again".
- Module switching: the `module-navigation` skill runs `scripts/study status` / `scripts/study switch <n> --yes` after confirmation.
- Language is read from `.study/config.json`; change with `scripts/study language <code>`.
- Conspects are written to `notes/<lang>/<module-file>.md`, journal to `notes/<lang>/PROGRESS.md`.
- The canonical instructions live in `AGENTS.md` and `agent-workflow/`; files here only point to them.

## Subagents

Pi does not ship subagents built in, so this repository vendors the official `subagent` example extension in `.pi/extensions/subagent/`. It registers the `subagent` tool and defaults to `agentScope: "both"`, which makes the project agent `.pi/agents/mock-interviewer.md` available to the mock-interview skill.

Project-local extensions and agents load only after you trust the project in Pi. If the extension is not loaded, mock interviews still work: the agent follows `agent-workflow/roles/mock-interviewer.md` in the current session.

## Runtime guards

Hard runtime hooks are harness-specific. The portable baseline is `AGENTS.md` + `scripts/study` + the git pre-commit hook; Pi extensions in `.pi/extensions/` can call the same CLI later.
