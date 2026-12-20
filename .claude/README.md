# Claude Code adapter

Claude Code reads the root `AGENTS.md` when there is no `CLAUDE.md` in the working directory (v2.1.277+). If your environment requires `CLAUDE.md`, create a small root `CLAUDE.md` containing `@AGENTS.md`.

- Skills: `.claude/skills/<name>/SKILL.md` are thin pointers to `agent-workflow/skills/...`.
- Mock interviewer: `.claude/agents/mock-interviewer.md` points to `agent-workflow/roles/mock-interviewer.md`; it may edit only `mocks/` and `designs/`.
- State: use `scripts/study status`, `scripts/study switch <n> --yes` after confirmation, and `scripts/study guard <path>`; the pre-commit hook enforces locked modules.
- Hard permission hooks are harness-specific and can call the same CLI later.
