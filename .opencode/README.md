# OpenCode adapter

OpenCode reads the root `AGENTS.md`.

- `.opencode/skills/` — thin pointer skills to `agent-workflow/skills/...`.
- `.opencode/agents/mock-interviewer.md` — thin pointer wrapper to `agent-workflow/roles/mock-interviewer.md`.
- `.opencode/plugins/` — optional runtime adapter over the shared `.study/state.json` (cards/state embedded via CLI-compatible schema). The legacy `.opencode/module-gate.json` is a compatibility mirror written by `scripts/study` and plugins.
- `opencode.jsonc` — permission `module.switch: ask` for the `switch_module` tool.

If you run OpenCode without the plugins, use `scripts/study` and the git pre-commit hook directly: the same state, language and guard rules apply.
