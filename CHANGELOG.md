# Changelog

All notable changes to the System Design Study Framework are documented here.
The framework uses semantic versioning (see `VERSION`).

## [Unreleased]

### Added
- Licensing: MIT for code and tooling (`LICENSE`), CC BY 4.0 for learning content and documentation (`LICENSE-CONTENT`), with a License section in `README.md`.
- Contribution workflow: `CONTRIBUTING.md` (scope, ground rules, Conventional Commits style, PR process), GitHub issue templates, PR template, and a Contributing section in `README.md`.
- Contribution policy CI (`.github/workflows/policy.yml`): validates JSON files, checks `scripts/study`, and rejects pull requests that modify learner-owned files.

## [1.0.0] — 2026-12-20

Initial public framework release.

### Added
- 8-module System Design curriculum (modules 1–5 theory + modules 6–8 popular systems) with block questions, integration tasks, final checkpoints, templates, and glossary.
- Locale packs: `content/en/` (canonical) and `content/ru/`.
- Harness-neutral state CLI `scripts/study` and git pre-commit validation.
- Canonical agent workflow in `agent-workflow/` with thin adapters for Pi, Claude Code, Codex, and OpenCode.
- `framework-help` skill: framework overview, current state, and next steps.
- Mock interview workflow: `mock-interview` skill, `mock-interviewer` role, rubric, and report format.
- Pi subagent support via `.pi/extensions/subagent/` and project agent `.pi/agents/mock-interviewer.md`.
- Fork workflow: framework-owned vs learner-owned file boundary, `upstream` remote instructions, and update guide in `README.md`.
- Repository README in English and Russian locale overview.

### Changed
- README rewritten as an English-only overview with curriculum, learning process, quick start, multilingual support, and fork update guide.
