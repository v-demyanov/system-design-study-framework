# Modules 6–8. Design of Popular Systems

**Status:** ⬜ not started · **Days:** 0/4 · **Practice:** 6 integration tasks — 0/6

> Integration tasks: [`06-08-popular-systems-tasks.md`](06-08-popular-systems-tasks.md).

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M6.1 | VKontakte Feed | fan-out, celebrity, feed storage, cache, ranking, pagination | ⬜ | ⬜ 0/3 | ⬜ |
| M6.2 | WhatsApp | WebSocket, offline delivery, ACK, ordering, presence, groups, media, E2EE | ⬜ | ⬜ 0/3 | ⬜ |
| M6.3 | Booking.com | inventory, availability search, double booking, oversell, payments, SAGA | ⬜ | ⬜ 0/3 | ⬜ |
| M6.4 | Google Drive | chunks, dedup, upload, sync, conflicts, sharing, versions | ⬜ | ⬜ 0/3 | ⬜ |
| M6.5 | Yandex.Taxi | geo index, driver location, matching, pricing, surge | ⬜ | ⬜ 0/3 | ⬜ |
| M6.6 | LeetCode | sandbox, code execution, judge queue, verdicts, contests, leaderboard | ⬜ | ⬜ 0/3 | ⬜ |

## Goal

Apply everything previous to real systems. Learn to drive a design from requirements to deep dive and confidently discuss trade-offs.

## How We Analyze Each System

1. **Requirements (5–7 min):** scenarios, MVP boundaries, non-functional requirements.
2. **Estimation (5 min):** DAU, QPS, storage, bandwidth, peaks.
3. **API (5 min):** key endpoints or events.
4. **Data Model (5 min):** entities, keys, indexes, sharding.
5. **High-level (10 min):** components and data flow.
6. **Deep Dive (10 min):** 1–2 of the hardest parts.
7. **Failures and Operations (5 min):** what breaks, how we degrade, how we observe.
8. **Summary (3 min):** bottlenecks, what we would improve.

Answer framework — [`templates/interview-framework.md`](../templates/interview-framework.md).

## Systems

### 1. VKontakte Friends Feed

**Focus:** fan-out on write vs fan-out on read, celebrity problem, ranking, cache.

- [ ] Requirements: subscriptions, posts, likes, comments, ranking
- [ ] Fan-out: write (push) vs read (pull) vs hybrid
- [ ] Celebrity problem and hybrid scheme
- [ ] Feed storage: Redis / feed in DB / hybrid
- [ ] Pagination and feed stability
- [ ] Deep dive: ranking and feed updates

### 2. WhatsApp

**Focus:** persistent connections, message delivery, offline, presence, groups, E2EE.

- [ ] WebSocket gateways, sticky sessions, scaling connections
- [ ] Undelivered message queue, ACK, redelivery
- [ ] Message idempotency and ordering
- [ ] Presence and last seen
- [ ] Group chats and fan-out
- [ ] Media: object storage, CDN, encryption
- [ ] Deep dive: delivery during connection loss

### 3. Booking.com

**Focus:** inventory, bookings, concurrent access, search, payments, overbooking.

- [ ] Model of hotels, rooms, availability, prices
- [ ] Search and filters, result cache
- [ ] Booking: lock, transaction, idempotency
- [ ] Concurrent bookings and oversell
- [ ] Payments and SAGA
- [ ] Deep dive: availability consistency

### 4. Google Drive

**Focus:** chunks, deduplication, synchronization, conflicts, sharing, versions.

- [ ] Metadata vs content, object storage
- [ ] Chunks, deduplication, checksums
- [ ] Upload/download, resume, multipart
- [ ] Client synchronization, change log
- [ ] Conflicts and merge
- [ ] Sharing and permissions
- [ ] Deep dive: synchronization and conflict resolution

### 5. Yandex.Taxi

**Focus:** geo indexes, driver location, matching, pricing, surge.

- [ ] Storing geopositions (geohash, quadtree, S2)
- [ ] Finding nearby drivers
- [ ] Matching and order assignment
- [ ] Location updates and load
- [ ] Pricing and surge
- [ ] Deep dive: matching under load

### 6. LeetCode

**Focus:** code execution isolation, judge, contests, leaderboards.

- [ ] Problem API, solution submission, statuses
- [ ] Check queue and workers
- [ ] Sandbox: containers, limits, security
- [ ] Test cases and verdicts
- [ ] Contests and leaderboard
- [ ] Deep dive: safe execution of untrusted code

## Block Questions

### M6.1 — VKontakte Feed

- [ ] 1. Push, pull, or hybrid? How do you solve the celebrity problem?
- [ ] 2. Where to store the feed: Redis, DB, or hybrid? How to do pagination?
- [ ] 3. Deep dive: ranking and feed updates. Main bottleneck?

### M6.2 — WhatsApp

- [ ] 1. WebSocket or polling? How to scale connections?
- [ ] 2. How to deliver a message offline, ensure ordering, ACK, and idempotency?
- [ ] 3. Presence, groups, media, E2EE. Deep dive: delivery during connection loss.

### M6.3 — Booking.com

- [ ] 1. Model of hotels, rooms, availability. How to search and cache?
- [ ] 2. How to avoid selling a room twice, and what to do about oversell?
- [ ] 3. Payments, SAGA, deep dive on availability consistency.

### M6.4 — Google Drive

- [ ] 1. Metadata vs content, object storage, chunks and deduplication.
- [ ] 2. Upload/download, resume, synchronization, change log.
- [ ] 3. Conflicts, merge, sharing and permissions. Deep dive: synchronization.

### M6.5 — Yandex.Taxi

- [ ] 1. How to store driver geopositions and find nearby drivers?
- [ ] 2. Matching, order assignment, location updates, surge.
- [ ] 3. Deep dive: matching under load. Main bottleneck?

### M6.6 — LeetCode

- [ ] 1. How to safely execute someone else's code? Sandbox and limits.
- [ ] 2. Check queue, workers, test cases, verdicts.
- [ ] 3. Contests, leaderboard, peak load. Deep dive: code isolation.

## Self-Check Questions (Final Checkpoint, 0/10)

1. Where is fan-out on write, and where on read? Give two examples.
2. How do you ensure message delivery during connection loss?
3. How do you guarantee no double booking?
4. How do you resolve file synchronization conflicts?
5. Which geo index would you choose for a taxi service and why?
6. How do you isolate execution of untrusted code?
7. How do you estimate load for each of the 6 systems?
8. What degrades first and how do you notice it?
9. Name one main trade-off for each system.
10. How do you fit a full design into 45 minutes?

## Practice

6 integration tasks: [`06-08-popular-systems-tasks.md`](06-08-popular-systems-tasks.md).

Mock interviews and reviews — in [`mocks/`](../../../mocks/README.md), rubric — [`templates/mock-rubric.md`](../templates/mock-rubric.md).

## Readiness Criteria

- [ ] I can deliver a full design in 45 minutes without hints.
- [ ] For each system, I name the main bottleneck and how to remove it.
- [ ] I compare at least two alternatives at every stage.
- [ ] I confidently answer "what if X fails?"
- [ ] I get ≥3.5/5 on a mock interview.
