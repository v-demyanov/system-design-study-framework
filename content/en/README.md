# System Design Study Framework (English)

The canonical English overview is the repository root [`README.md`](../../README.md). This locale pack contains the English learning content:

- [`CURRICULUM.md`](CURRICULUM.md) — the 8-module program, how a module works, mock interviews, designs, and completion criteria.
- [`GLOSSARY.md`](GLOSSARY.md) — terms and definitions collected across modules.
- [`modules/`](modules/) — theory modules, block questions, integration tasks, and checkpoints.
- [`templates/`](templates/) — module, task, design doc, interview framework, and mock rubric templates.

Framework mechanics (`AGENTS.md`, `agent-workflow/`, `scripts/study`) are also English. Other locale packs live under `content/<lang>/` (Russian: [`content/ru/`](../ru/README.md)); personal notes are stored separately in `notes/<lang>/`.

## How to start

```text
help
start module 1
```

The `framework-help` skill explains the framework and shows your current state. The `module-navigation` skill switches modules after confirmation. Your language is read from `.study/config.json`; change it with `scripts/study language en`.
