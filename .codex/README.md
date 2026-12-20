# Codex adapter

Codex reads the root `AGENTS.md`. Canonical skills and roles live in `agent-workflow/`.

- Use `scripts/study status` / `scripts/study switch <n> --yes` for state after user confirmation.
- Read `agent-workflow/skills/...` when a skill matches the request.
- Mock interview role: `agent-workflow/roles/mock-interviewer.md` (use a separate session or the harness agent feature if available).
