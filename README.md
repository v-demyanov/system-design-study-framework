# System Design Study Framework

A portable, harness-neutral framework for studying System Design interviews with a coding agent. Learning content, your notes, and your progress live in plain Markdown and JSON files, so the same repository works with **Pi**, **Claude Code**, **Codex**, **OpenCode**, and other coding agents.

Each learner works in **their own fork**: the framework gives you the curriculum, rules, skills, and tooling; your fork keeps your notes, designs, mock reports, and progress.

---

## What this is

- **Agent-driven lessons.** You open the repository in your coding agent and talk to it naturally: "start module 1", "explain CAP again", "run a mock interview". The agent follows the rules in `AGENTS.md` and the canonical workflow in `agent-workflow/`.
- **A complete curriculum.** 8 modules from requirements and load estimation to caching, storage, distributed systems, design patterns, and six popular systems for deep dives.
- **Plain files, no lock-in.** Content is Markdown; state is JSON; the only tool is `scripts/study` (Python 3, no dependencies). Works with any harness.
- **Multilingual.** Framework mechanics are English; learning content is localized in `content/<lang>/` (English and Russian included); the learner picks their own language for explanations, notes, and mock interviews.
- **Mock interviews.** A 45-minute mock interviewer role with a rubric and written report in `mocks/`, runnable at any time.

---

## What you will learn

The curriculum is based on the [Balun.Courses — System Design](https://balun.courses/courses/system_design#program) program. Full details: [`content/en/CURRICULUM.md`](content/en/CURRICULUM.md).

| # | Module | What you can do after it |
|---|---|---|
| 1 | Fundamentals of System Design | Requirements, NFRs, load estimation, SLO, load balancing, proxy |
| 2 | Caching, API, and Observability | Cache patterns, API design, idempotency, realtime, metrics/logs/traces |
| 3 | Storage and Data Delivery | Choosing a DB, indexes, transactions, WAL, queues, storage |
| 4 | Distributed Data Storage | Replication, sharding, CAP/PACELC, CDN, CDC |
| 5 | Design Patterns and Techniques | Architecture styles, EDA, SAGA, consensus, fault tolerance |
| 6–8 | Popular Systems | VK feed, WhatsApp, Booking, Google Drive, Yandex Taxi, LeetCode |

**Outcome:** you can run a 45-minute System Design interview — from requirements and load estimation to architecture, deep dive, failures, and trade-offs — and defend your choices.

The curriculum is complete when all 8 modules are closed (theory, block questions, integration tasks, final checkpoint), `designs/` has 6 design docs for the systems from modules 6–8, and 2 mock interviews are passed with at least 3.5/5.

---

## How learning works

A lesson is a 60–90 minute session with your agent:

| Stage | Guide | What happens |
|---|---|---|
| Review | ~10 min | 5 questions on the previous lesson |
| Theory | ~20–25 min | Only the current module topic, as a connected story |
| Check | ~10–15 min | 3–5 block questions to verify understanding |
| Practice | ~25–35 min | Short tasks and application |
| Summary | ~5–10 min | Notes, `PROGRESS.md`, glossary, debts |

A module moves through this lifecycle:

1. **Block theory** — the agent explains the block; key theses go to `notes/<lang>/<module-file>.md`.
2. **Block questions** — 3–5 questions after the theory. A block is not complete without them.
3. **Next block** — repeat until all blocks of the module are covered.
4. **Integration tasks** — 3–5 scenario tasks in `content/<lang>/modules/NN-...-tasks.md`.
5. **Final checkpoint** — module-wide questions.
6. **Close the module** — only after all of the above, through `scripts/study complete <n>`.

Rules the agent follows:

- stay inside the active module; do not jump ahead;
- never deliver theory as a bare list of terms — always problem → why the simple solution fails → idea → trade-offs → example;
- do not give answers before your attempt;
- record your progress in notes and the journal, not in the shared content.

Where things live:

- `content/<lang>/` — canonical learning content (modules, tasks, templates, glossary, curriculum);
- `notes/<lang>/<module-file>.md` — your conspects;
- `notes/<lang>/PROGRESS.md` — your journal, debts, and review queue;
- `designs/` — your design docs;
- `mocks/` — mock interview reports;
- `.study/state.json` — active/unlocked/completed modules (managed by `scripts/study`, never edit by hand);
- `.study/config.json` — your preferences, e.g. `{"language":"ru"}`.

---

## Quick start

1. **Fork this repository** into your own account (keep it private if you like — your notes and progress live there).
2. **Clone your fork** and open the folder in your coding agent:
   ```bash
   git clone <your-fork-url> my-system-design
   cd my-system-design
   ```
3. **Start the agent** — for Pi, the primary harness:
   ```bash
   pi
   ```
   Other harnesses: Claude Code, Codex, OpenCode (see [Harness adapters](#harness-adapters)).
4. **Talk to the agent:**
   ```text
   help
   start module 1
   ```
   `help` loads the `framework-help` skill: it explains how the framework works, shows your current state, and tells you what to do next. `start module 1` begins the first lesson.
5. **Pick your language** (optional; default is English):
   ```bash
   scripts/study language ru
   ```
6. **Check state at any time:**
   ```bash
   scripts/study status
   ```

---

## Languages

- **Framework mechanics are English:** `AGENTS.md`, `agent-workflow/`, `scripts/study`, JSON keys, IDs, and file names never change with language.
- **Learning content is localized:** `content/en/`, `content/ru/`, and any `content/<lang>/` pack you add. Missing packs fall back to English.
- **Your language is yours:** the agent always explains, asks questions, gives feedback, runs mocks, and writes your notes in the language from `.study/config.json` (or your explicit request in chat).
- Set or change it with:
  ```bash
  scripts/study language ru
  scripts/study language en
  ```
- Russian overview of the learning pack: [`content/ru/README.md`](content/ru/README.md).

---

## Repository layout

```text
AGENTS.md                 # universal rules for the agent
README.md                 # this overview
VERSION                   # framework version
CHANGELOG.md              # what changed between framework versions
CONTRIBUTING.md           # how to contribute to the framework
LICENSE                   # MIT license for code and tooling
LICENSE-CONTENT           # CC BY 4.0 license for content and documentation
agent-workflow/           # canonical skills and roles (English)
  skills/
    framework-help/       # how to use the framework, current state, next steps
    module-navigation/    # starting, switching, and choosing modules
    framework-maintenance/# changing the framework itself
    mock-interview/       # starting a 45-minute mock interview
  roles/
    mock-interviewer.md   # interviewer role and rubric workflow
content/
  en/                     # English learning content (canonical)
  ru/                     # Russian locale pack
notes/
  README.md               # personal conspects live in notes/<lang>/
designs/                  # your design docs
mocks/                    # mock interview reports
scripts/study             # state CLI (Python 3, stdlib only)
.study/
  state.json              # active/unlocked/completed module state
  config.json             # preferences, e.g. {"language":"en"}
.githooks/pre-commit      # validates staged module files via scripts/study
.github/                  # issue and PR templates, contribution policy CI
.agents/skills/           # Agent Skills standard pointers (Pi and others)
.pi/                      # Pi adapter: skills, agents, subagent extension
.claude/                  # Claude Code adapter
.codex/                   # Codex adapter
.opencode/                # OpenCode adapter
```

---

## State CLI

`scripts/study` is the single source of truth for module state. Run it from the repository root:

```bash
scripts/study status                 # active module, unlocked/completed modules, language
scripts/study switch 5 --yes         # switch active module (ask the user first)
scripts/study complete 4             # mark a module completed
scripts/study tasks true|false       # mark the active module's integration tasks done
scripts/study language ru|en|...     # set content/notes language
scripts/study maintenance on|off     # unlock all modules while editing the framework
scripts/study guard <path>           # check whether a path may be edited
scripts/study check-staged           # pre-commit validation for staged module files
```

Never edit `.study/state.json` by hand. Enable the git hook once per clone:

```bash
git config core.hooksPath .githooks
```

---

## Mock interviews

Mocks can be started **at any time**, regardless of the active module or unfinished tasks. A mock never changes `.study/state.json`.

- Just ask: `run a mock interview` or `run a mock interview on WhatsApp`.
- Format: 45 minutes, Middle/Senior by default, the candidate leads, no content hints.
- Scoring: 10 criteria from 1 to 5 with `content/<lang>/templates/mock-rubric.md`.
- Report: `mocks/YYYY-MM-DD-<system>.md` in your language.
- The interviewer may write only under `mocks/` and `designs/`.

In Pi the interview runs in an isolated subagent context through the bundled `subagent` extension and the `mock-interviewer` agent in `.pi/agents/`. In harnesses without subagents, the same role is followed in the current session.

---

## Harness adapters

| Harness | Entry point | Skills | Subagents / roles |
|---|---|---|---|
| Pi (primary) | `AGENTS.md` | `.agents/skills/`, `.pi/skills/` | `.pi/agents/` + `.pi/extensions/subagent/` |
| Claude Code | `AGENTS.md` (or a `CLAUDE.md` import) | `.claude/skills/` | `.claude/agents/` |
| OpenCode | `AGENTS.md` | `.opencode/skills/` | `.opencode/agents/` |
| Codex | `AGENTS.md` | `.agents/skills/` pointers | see `.codex/README.md` |

Adapters contain only metadata and pointers; canonical instructions live in `AGENTS.md` and `agent-workflow/`. Hard runtime enforcement (permission popups, path guards) depends on harness hooks/extensions. The portable baseline is **`AGENTS.md` + `scripts/study` + the git pre-commit hook**.

---

## Updating your fork

The framework keeps **framework-owned** and **learner-owned** files strictly apart, so upstream updates merge cleanly:

- **Framework-owned** (updated by upstream): `AGENTS.md`, `README.md`, `VERSION`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`, `LICENSE-CONTENT`, `.github/`, `agent-workflow/`, `content/`, `scripts/`, `.githooks/`, harness adapters (`.pi/`, `.claude/`, `.codex/`, `.opencode/`, `.agents/`), placeholder READMEs in `notes/`, `designs/`, `mocks/`.
- **Learner-owned** (never touched by upstream): `notes/<lang>/*` (your conspects and `PROGRESS.md`), `designs/*`, `mocks/*`, and the values in `.study/state.json` and `.study/config.json`.

Your fork is created from this repository, so `origin` points to your fork. Add the framework repository as `upstream` once:

```bash
git remote add upstream https://github.com/v-demyanov/system-design-study-framework.git
git fetch upstream
```

To update later, either:

- use **Sync fork → Update branch** on your fork's GitHub page, then `git pull`; or
- merge locally:
  ```bash
  git fetch upstream
  git merge upstream/main
  ```

If a conflict ever appears in `.study/state.json`, keep **your** values (your progress) and accept upstream for framework files. Check the result with `scripts/study status`. Release notes for each update are in [`CHANGELOG.md`](CHANGELOG.md); the current version is in [`VERSION`](VERSION).

---

## Framework maintenance

Structural changes to the framework itself (modules, templates, questions, tasks, docs) use `agent-workflow/skills/framework-maintenance/SKILL.md` and maintenance mode:

```bash
scripts/study maintenance on    # unlock all modules, preserving the active one
# ... edit framework files ...
scripts/study maintenance off
```

---

## Contributing

Learners study in their own fork and keep notes, designs, mock reports, and progress there — learner-owned files are never sent upstream.

Improvements to the framework itself (curriculum, templates, skills, `scripts/study`, harness adapters, docs) are welcome as pull requests to `main`. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for accepted files, content rules, commit style (Conventional Commits), and the PR workflow. Bugs and content suggestions go through the issue templates in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).

---

## License

- **Code and tooling — MIT:** `scripts/`, `.pi/extensions/`, `.opencode/plugins/`, harness adapters and configuration files. See [`LICENSE`](LICENSE).
- **Learning content and documentation — CC BY 4.0:** `content/`, `agent-workflow/`, `AGENTS.md`, `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, and placeholder READMEs in `notes/`, `designs/`, `mocks/`. See [`LICENSE-CONTENT`](LICENSE-CONTENT).

Attribution under CC BY 4.0 means crediting Vladislav Demyanov, linking to the license, and indicating changes. Contributions are accepted under the same licenses (inbound = outbound).

---

## Help

Ask the agent `help` (or `how does this framework work`, `what should I do next`). The `framework-help` skill shows your current module and progress, explains the lesson and module lifecycle, and lists the commands and prompts you need. The same overview is in this README and in [`content/<lang>/README.md`](content/en/README.md).
