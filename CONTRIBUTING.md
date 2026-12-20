# Contributing

Thanks for your interest in improving the System Design Study Framework.

There are two ways to use this repository:

- **Learners** fork the repository and study in their own fork. Notes, design docs, mock reports, and progress stay personal and never go back upstream.
- **Contributors** improve the framework itself — curriculum, templates, skills, CLI, harness adapters, documentation — and send changes as a pull request to `main` of `v-demyanov/system-design-study-framework`.

This guide covers the second path.

## What we accept

Framework-owned files are welcome in pull requests:

- `content/<lang>/` — modules, tasks, templates, glossary, curriculum, locale packs;
- `agent-workflow/` — canonical skills and roles;
- `AGENTS.md` — universal agent rules;
- `scripts/study` — state CLI;
- harness adapters — `.pi/`, `.claude/`, `.codex/`, `.opencode/`, `.agents/skills/`;
- `.githooks/`, `LICENSE`, `LICENSE-CONTENT`, `CONTRIBUTING.md`, `README.md`, `CHANGELOG.md`, `.github/`;
- placeholder READMEs in `notes/README.md`, `designs/README.md`, `mocks/README.md`.

## What we do not accept

Learner-owned files are personal and must not be sent upstream:

- `notes/<lang>/*` — conspects and `PROGRESS.md`;
- `designs/*` and `mocks/*` — your design docs and mock reports;
- values in `.study/state.json` and `.study/config.json`, and the generated `.opencode/module-gate.json`.

If your PR changes these paths, it will be rejected by the `policy` CI check. Keep them in your fork.

## Ground rules

- **Stay inside the module structure.** Keep the block table, `M<N>.<K>` block IDs, block questions with checkboxes, module-wide checkpoint, and 3–5 integrative tasks per module. Do not add block-question duplicates to `*-tasks.md`.
- **Locale packs.** `content/en/` is canonical. If you change canonical content, mirror the change in `content/ru/` in the same PR, or note the translation debt in the PR description. New locale packs should mirror `content/en/` structure.
- **English mechanics.** `AGENTS.md`, `agent-workflow/`, `scripts/study`, JSON keys, IDs, commands, and file names are never translated.
- **Adapters stay thin.** Harness directories contain only metadata and pointers. Never copy canonical skill or role text into `.pi/`, `.claude/`, `.codex/`, `.opencode/`, or `.agents/skills/`; canonical instructions live in `agent-workflow/`.
- **Keep diffs focused.** No unrelated reformatting, no drive-by renames.

## Workflow

1. Fork the repository and clone your fork.
2. Enable the pre-commit hook once per clone:
   ```bash
   git config core.hooksPath .githooks
   ```
3. Create a branch from `main`:
   ```bash
   git checkout -b fix/m1-load-formula
   ```
   Branch naming: `<type>/<short-slug>`, for example `fix/m1-load-formula`, `docs/contributing-guide`, `content/m2-cache-tasks`. Maintainer branches may use `v-demyanov/<slug>`.
4. If you edit module files under `content/<lang>/modules/`, enable maintenance mode first so the locked-module guard does not block you:
   ```bash
   scripts/study maintenance on
   # ... edit content ...
   scripts/study maintenance off
   ```
5. Before committing, make sure state files are unchanged — they are not part of contributions:
   ```bash
   git checkout -- .study/state.json .study/config.json .opencode/module-gate.json
   ```
6. Stage and check your changes:
   ```bash
   git add <files>
   scripts/study check-staged
   ```
7. Commit using the style below and open a pull request against `main` using the PR template. Describe what changed and why; link related issues.
8. Reviews: one approving review from the maintainer, the `policy` CI check passing, and a squash-merge. External contributors never push directly to `main`.

## Commit style

Conventional Commits 1.0.0:

```text
<type>(<scope>): <summary>

<body: why, if not obvious>

<footers>
```

- **English, imperative mood, lowercase summary, no trailing period, ≤72 characters.**
- Body wrapped at 72 characters; explain *why* the change is needed when it is not obvious.
- One logical change per commit.
- PR titles follow the same format, because pull requests are squash-merged.
- Breaking changes: add `BREAKING CHANGE: <description>` in the footer.

Types:

| Type | Use for |
|---|---|
| `feat` | New framework capability, module content, template, skill, CLI command, locale pack |
| `fix` | Corrections: content errors, typos, broken links, CLI or adapter bugs |
| `docs` | `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, policy docs |
| `refactor` | Restructuring without behavior or content change |
| `chore` | Version bumps, metadata, maintenance |
| `ci` | GitHub Actions workflows and repository automation |
| `test` | Validation or test tooling |
| `revert` | Reverting a previous commit |

Scopes: `content`, `en`, `ru`, `study-cli`, `adapters`, `hooks`, `templates`, `skills`, `docs`, `release`. Omit the scope when the change is repository-wide.

Examples:

```text
fix(content): correct availability formula in M1.3
docs: add MIT and CC BY 4.0 licensing
feat(study-cli): add guard command for protected paths
chore(release): bump framework version to 1.0.1
ci: validate contribution policy on pull requests
```

## Changelog

Record user-visible changes under `## [Unreleased]` in `CHANGELOG.md` using `### Added`, `### Changed`, or `### Fixed`. The maintainer moves entries into a version section and bumps `VERSION` at release time.

## Issues and security

- Use the issue templates for bugs and content improvements.
- Do not report security issues in public issues; contact the maintainer privately through GitHub.

## License

Contributions are accepted under the same licenses as the repository (inbound = outbound), with no CLA:

- code, tooling, and adapters — [MIT](LICENSE);
- learning content and documentation — [CC BY 4.0](LICENSE-CONTENT).

By opening a pull request you confirm that you have the right to submit the work under these terms. See the License section in [`README.md`](README.md) for the exact file breakdown.
