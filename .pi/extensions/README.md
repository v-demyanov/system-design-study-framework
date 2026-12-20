# Pi extensions

Project-local Pi extensions auto-discovered from `.pi/extensions/` (loaded after the project is trusted).

## `subagent/`

Provides the `subagent` tool so Pi can delegate a task to a specialized agent in an isolated context (a separate `pi` process). Vendored from the Pi coding-agent examples (`examples/extensions/subagent/`) and adapted so the default agent scope is `"both"`: user agents from `~/.pi/agent/agents` plus project-local agents from `.pi/agents/`.

This is what makes the `mock-interviewer` agent work in Pi: the `mock-interview` skill delegates the interview to the project agent in `.pi/agents/mock-interviewer.md` via the `subagent` tool.

Usage from a skill or prompt:

```text
subagent({ agent: "mock-interviewer", task: "Run a 45-minute mock interview on WhatsApp..." })
```

If the extension is unavailable (untrusted project, extension disabled), the mock-interview skill falls back to following the interviewer role in the current session.
