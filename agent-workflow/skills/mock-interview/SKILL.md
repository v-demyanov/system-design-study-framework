# Mock Interview

Use this skill to launch a realistic System Design mock interview. It can be started at any time, regardless of the active module or unfinished tasks.

## Workflow

1. Determine the system and level:
   - use the system requested by the user;
   - otherwise pick one from modules 6–8 that is not finished, or an unfamiliar system;
   - default level: Middle/Senior; default duration: 45 minutes.
2. Use role `agent-workflow/roles/mock-interviewer.md`.
   - If the harness supports subagents (Claude Code, OpenCode, or Pi with the bundled `subagent` extension in `.pi/extensions/subagent/`), delegate to the `mock-interviewer` subagent (in Pi: call the `subagent` tool with `agent: "mock-interviewer"`; the default `agentScope: "both"` includes the project agent `.pi/agents/mock-interviewer.md`).
   - If not, tell the learner the interview is starting and act strictly according to that role in this session.
3. Do not solve the design for the candidate. Ask one question at a time, give no content hints, answer clarifying questions briefly as a real interviewer.
4. At the end, score with `content/<lang>/templates/mock-rubric.md`, and write a report to `mocks/YYYY-MM-DD-<system>.md` using the format in `mocks/README.md`.
5. Conduct the interview and write the report in the learner's language (see `.study/config.json` and `AGENTS.md`).

## Important

- The mock is 45 minutes without content hints.
- Use `content/<lang>/templates/interview-framework.md` for structure and `content/<lang>/templates/mock-rubric.md` for scoring.
- The mock interviewer may edit only `mocks/` and `designs/`; it must not edit `content/`, `agent-workflow/`, `notes/`, `.study/`, or other framework files.
- Running a mock does not change the active module, `maxUnlockedModule`, or `.study/state.json`.
