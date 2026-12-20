# Module 5. Design Patterns and Techniques

**Status:** 🟡 in progress · **Days:** 1/2 · **Practice:** 5 integration tasks — 0/5

> Integration tasks: [`05-patterns-tasks.md`](05-patterns-tasks.md).

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M5.1 | Architecture and deployment | monolith/SOA/MSA, modular monolith, rolling/blue-green/canary, feature toggles | ✅ | ⬜ 0/4 | 🟡 |
| M5.2 | EDA, consensus, distributed transactions | event notification/state transfer/collaboration, outbox, consensus, 2PC/3PC/SAGA | ⬜ | ⬜ 0/4 | ⬜ |
| M5.3 | Asynchrony and fault tolerance | pub-sub, DLQ, rate limiting, retries, circuit breaker, bulkhead, degradation | ⬜ | ⬜ 0/4 | ⬜ |

## Goal

Assemble disparate components into an architecture: choose a style, organize service interaction, ensure consistency and resilience to failures.

## Topics

### 1. Architecture of Information Systems

- [x] File server / client-server / P2P
- [x] Monolith / SOA / microservices (MSA)
- [x] Modular monolith and when it is better than microservices

### 2. Deployment Patterns

- [x] Rolling
- [x] Blue-green
- [x] Canary
- [x] Feature toggles

### 3. Event-Driven Architecture

- [ ] Event notification / state transfer / event collaboration
- [ ] Choreography vs orchestration
- [ ] Outbox / inbox, idempotent consumers
- [ ] Event schema evolution

### 4. Consensus and Distributed Transactions

- [ ] Leader election (Raft/Paxos — at the conceptual level)
- [ ] Quorums
- [ ] Distributed lock, lease, fencing token
- [ ] 2PC / 3PC
- [ ] SAGA: choreography and orchestration, compensations

### 5. Asynchronous Patterns

- [ ] Point-to-point / pub-sub / request-response
- [ ] Deferred task execution
- [ ] Dead letter queue
- [ ] Priorities, delayed queue, scheduled jobs

### 6. Fault Tolerance Patterns

- [ ] Fallback
- [ ] Bulkheads
- [ ] Backpressure
- [ ] Self-healing
- [ ] Rate limiting: token bucket, leaky bucket, sliding window
- [ ] Retries with exponential backoff and jitter
- [ ] Feature toggles
- [ ] Circuit breaker
- [ ] Graceful degradation
- [ ] Timeouts, load shedding, health checks

## Key Takeaways

- Monolith is not a swear word. Microservices solve an organizational problem, not just a technical one.
- Any distributed call can hang: a timeout is mandatory.
- Retries without backoff and jitter amplify overload. Retries without idempotency corrupt data.
- Circuit breaker protects against cascading failure: stop calling a broken service.
- Bulkhead isolates resources: one slow scenario does not consume all threads.
- Backpressure is a "slow down" signal; without it, the queue grows until OOM.
- Graceful degradation: better to return a cached or truncated response than a 500.
- SAGA is a sequence of local transactions with compensations; it does not provide atomicity in the classic sense.
- 2PC locks resources and handles coordinator failures poorly; 3PC does not solve every problem.
- Outbox solves dual-write: write to the DB and the queue atomically in one transaction.
- Idempotency is the foundation of reliable asynchrony and retries.
- Rate limiting protects against overload and abuse; the algorithm is chosen by burst profile.

## Block Questions

### M5.1 — Architecture and Deployment

- [ ] 1. Monolith, modular monolith, or microservices for 5 people / 10 teams / high load?
- [ ] 2. How does SOA differ from microservices?
- [ ] 3. Rolling / blue-green / canary: what to choose for an API, payments, DB schema, ML service?
- [ ] 4. Why feature toggles and how do you roll back a deployment?

### M5.2 — EDA, Consensus, Distributed Transactions

- [ ] 1. Event notification / state transfer / event collaboration: examples.
- [ ] 2. Choreography vs orchestration; how does outbox work and what makes a consumer idempotent?
- [ ] 3. 2PC vs 3PC vs SAGA: compensations, locks, coordinator.
- [ ] 4. Leader election, quorum, distributed lock, fencing token, split brain.

### M5.3 — Asynchrony and Fault Tolerance

- [ ] 1. At-most/at-least/exactly-once: how do you make a consumer idempotent?
- [ ] 2. Rate limiting: token bucket, leaky bucket, sliding window.
- [ ] 3. Circuit breaker, bulkhead, retry with backoff+jitter, timeout: what does each protect against?
- [ ] 4. Graceful degradation and load shedding for feeds, payments, notifications.

## Self-Check Questions (Final Checkpoint, 0/15)

1. When do you choose a monolith, a modular monolith, or microservices?
2. How does SOA differ from microservices?
3. Rolling vs blue-green vs canary: pros, cons, when to use each.
4. How does event notification differ from event collaboration?
5. Choreography vs orchestration: how to choose?
6. How does outbox work and what problem does it solve?
7. What is an idempotent consumer and why is it needed?
8. How do you elect a leader in a distributed system? What is split brain?
9. How does a distributed lock work? Why do we need a fencing token?
10. Compare 2PC, 3PC, and SAGA.
11. Three rate limiting algorithms and their behavior under a burst.
12. Why do retries need jitter? What happens without it?
13. Circuit breaker vs bulkhead: what exactly does each protect?
14. What is graceful degradation? Give an example for a feed and for payments.
15. How do you design timeouts in a call chain?

## Practice

5 integration tasks: [`05-patterns-tasks.md`](05-patterns-tasks.md).

## Readiness Criteria

- [ ] I choose an architectural style and explain the trade-offs.
- [ ] I design asynchronous interaction with guarantees and idempotency.
- [ ] I know how to ensure consistency without distributed transactions.
- [ ] I apply fault tolerance patterns where needed, not "just in case."
- [ ] I can defend the architecture in an interview.
