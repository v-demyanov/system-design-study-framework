## Summary

What changed and why.

## Related issue

Closes #

## Checklist

- [ ] The PR changes framework-owned files only (`content/`, `agent-workflow/`, `AGENTS.md`, `scripts/`, adapters, `.githooks/`, docs, `.github/`).
- [ ] No learner-owned files are included: `notes/<lang>/*`, `designs/*`, `mocks/*`, `.study/state.json`, `.study/config.json`, `.opencode/module-gate.json`.
- [ ] If canonical `content/en/` changed, `content/ru/` is updated in the same PR or translation debt is noted below.
- [ ] Module files keep the block table, `M<N>.<K>` IDs, block questions, and module-wide checkpoint.
- [ ] `scripts/study check-staged` passes.
- [ ] `CHANGELOG.md` has an entry under `## [Unreleased]`.
- [ ] `scripts/study maintenance off` was run and maintenance mode is off.

## Notes for the reviewer

Translation debt, open questions, or anything else the reviewer should know.
