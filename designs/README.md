# Designs

This folder holds **your own design docs**: the systems you design during study and mock interviews.

This is not theory and not a conspect. Theory lives in `content/<lang>/modules/`.

## What goes here

| When | What appears in `designs/` | Example name |
|---|---|---|
| Modules 6–8, system integration tasks | One design doc per system | `vk-feed.md`, `whatsapp.md`, `booking.md`, `google-drive.md`, `yandex-taxi.md`, `leetcode.md` |
| Mock interview | Draft/sketch drawn during the mock; the final review goes to `mocks/` | `vk-feed-mock.md` |
| Own project / capstone (optional) | Architecture and trade-offs of your service | `my-service.md` |

## Minimal format

Use `content/<lang>/templates/design-doc.md` (fallback to `content/en/`). The design doc should answer:

- what we design: scope and functional requirements;
- NFRs: availability, latency, consistency, volume of estimates;
- load and data size;
- API and data model;
- high-level architecture with components and flows;
- deep dive into 1–2 key places;
- failures, scaling, trade-offs;
- what remains open / what to explore later.

## Principles

- A design without alternatives and trade-offs is a picture, not a design. In each document, include at least two comparisons "variant A vs variant B" and an explanation of the choice.
- Numbers and assumptions are better than vague words: `50 M DAU`, `~5000 RPS`.
- If you do not know something, write an assumption explicitly and check it later.
