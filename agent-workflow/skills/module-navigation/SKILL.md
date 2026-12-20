# Module Navigation

Use this skill when the user wants to start, switch, return to, or choose a learning module.

## Workflow

1. Read the current state with `scripts/study status`. Identify the target module number (1–8) from the user's request. If missing/ambiguous, ask one clarifying question.
2. If the harness provides a native adapter tool (for example `switch_module` in an OpenCode/Pi adapter), use it after explicit user confirmation. Otherwise ask the user to confirm and then run:
   `scripts/study switch <target> --yes`
3. Report:
   - active module and max unlocked module;
   - completed modules;
   - a warning if earlier modules are unfinished — do not mark skipped modules completed.
4. If the target module changed, make sure the learner knows what is next. Do not mark any module completed automatically.
5. If the user switches language, use `scripts/study language <code>` and start using `content/<language>/` and `notes/<language>/`.

## Rules

- Any module order is allowed; module order is recommended, not mandatory.
- `maxUnlockedModule` never decreases: earlier modules remain available for review.
- Never change state files by hand and never bypass user confirmation.
- A mock interview can be launched at any time and does not change the active module or state.
