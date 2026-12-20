# Notes

Personal learning notes live here, separate from canonical content.

- `notes/<language>/<module-file>.md` — conspects for each module (same basename as `content/<language>/modules/<module-file>.md`, without tasks).
- `notes/<language>/PROGRESS.md` — the learner's journal, debts, deferred topics and mock table.
- `notes/<language>/` follows the learner's current language preference from `.study/config.json`.
- Notes are never written into `content/`; locale packs are shared, notes are personal.
- The machine-readable source of truth for active/unlocked/completed modules is `.study/state.json` (managed by `scripts/study`).

After each theory block, append short theses/formulas/examples under the block heading (`M4.1`, `M5.2`, etc.) in the corresponding notes file. If the learner switches language, old notes stay in their original language folder and new notes go to the new language folder unless they ask to keep notes in one language.
