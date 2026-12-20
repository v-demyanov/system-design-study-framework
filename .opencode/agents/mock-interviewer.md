---
description: Conduct a 45-minute System Design mock interview, score by rubric, and write a report to mocks/.
mode: all
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: edit
    resource: "mocks/**"
    effect: allow
  - action: edit
    resource: "designs/**"
    effect: allow
  - action: shell
    resource: "*"
    effect: deny
  - action: module.switch
    resource: "*"
    effect: deny
---

Read `AGENTS.md` and `agent-workflow/roles/mock-interviewer.md` from the project root and follow them. Write only under `mocks/` and `designs/`. Do not edit modules, content, notes or state. Conduct and report in the learner's language.
