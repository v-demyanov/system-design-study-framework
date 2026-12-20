# Agent workflow

Canonical, harness-neutral instructions shared by all adapters.

- `skills/` — portable skill instructions (English canonical).
  - `framework-help/SKILL.md`
  - `module-navigation/SKILL.md`
  - `framework-maintenance/SKILL.md`
  - `mock-interview/SKILL.md`
- `roles/` — canonical role definitions.
  - `mock-interviewer.md`

Harness directories (`.pi/`, `.claude/`, `.codex/`, `.opencode/`, `.agents/skills/`) contain only thin metadata wrappers that point to these files. Do not duplicate full skill/role text there.

Shared mechanics live in `scripts/study` and `.study/state.json`; language packs live in `content/<lang>/`; personal notes live in `notes/<lang>/`.
