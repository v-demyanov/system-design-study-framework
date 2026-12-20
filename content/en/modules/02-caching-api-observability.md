# Module 2. Caching, API, and Observability

**Status:** ✅ done · **Days:** 2/2 · **Practice:** 5/5 tasks (legacy closed)

> Integration tasks: [`02-caching-api-observability-tasks.md`](02-caching-api-observability-tasks.md). Additional tasks — in the `## Additional Review Tasks` section below.

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M2.1 | Caching | cache patterns, hit ratio, eviction, invalidation, thundering herd, versioning, snapshot | ✅ | ✅ | ✅ |
| M2.2 | API | REST/gRPC/GraphQL, pagination, versioning, idempotency, realtime | ✅ | ✅ | ✅ |
| M2.3 | Observability | metrics/logs/traces, RED/USE, sampling, alerting, profiling, cardinality | ✅ | ✅ | ✅ |

> The module was closed under the legacy scheme; the final checkpoint was waived by the user. Integration tasks were added to match the unified framework format.

## Goal

Understand how to speed up reads with a cache without breaking data through invalidation; how to design an API that survives growth and evolution; and how to see what the system is doing in production.

## Topics

### 1. Caching

- [x] Internal vs external caching
- [x] Error caching and negative caching
- [x] Efficiency: hit ratio, miss cost, size
- [x] Thundering herd problem and protection against it
- [x] Multi-dimensional cache
- [x] Eviction algorithms: Belady/OPT, random, LRU, SLRU, TLRU, LRU-k,
      MRU, LFU, LIFO, FIFO, 2Q, Second Chance, Clock
- [x] Invalidation: TTL, event-based, versioning, tagging
- [x] Interaction patterns: cache aside, cache through, cache ahead (write behind)
- [x] Hot keys, cache replication, local vs distributed cache

### 2. API

- [x] CRUD and the resource model
- [x] Under-fetching and over-fetching
- [x] SOAP / REST / RPC (gRPC) / GraphQL — when to use what
- [x] Polling / long polling / streaming: SSE, WebSockets
- [x] API versioning
- [x] Idempotency and idempotency keys
- [x] Pagination: offset vs cursor
- [x] Errors, response codes, retries, rate limiting
- [x] Authentication and authorization (JWT, OAuth2, API keys)

### 3. Observability

- [x] Metrics: RED (rate, errors, duration), USE (utilization, saturation, errors)
- [x] Logs: structure, levels, sampling, cost
- [x] Traces: spans, context propagation, sampling
- [x] Alerting: symptoms vs causes, error budget
- [x] Continuous profiling, flame graphs

## Key Takeaways

- Caching is a trade-off: speed and cost against freshness and complexity.
- The main challenge with a cache is not storing data, but **invalidating** it.
- Cache aside: the application manages the cache; a common mistake is updating the DB and forgetting the cache.
- Cache through: the cache itself goes to the DB; cache ahead/write behind: write to the cache first, and the DB catches up.
- Thundering herd is mitigated with singleflight, jitter in TTL, stale-while-revalidate, and a lock on cache refresh.
- TTL is simple, but data becomes stale; event-based invalidation is more precise, but requires reliable event delivery.
- REST — resources and HTTP semantics; gRPC — contract, performance, streaming; GraphQL — flexible querying, but harder caching and protection.
- Idempotency is mandatory for retries: payments, order creation, message sending.
- Offset pagination is cheap, but "shifts" when rows are inserted; cursor pagination is stable, but you need a way to encode cursors.
- Observability answers the question "why", monitoring answers "what happened". You need both.

## Block Questions

### M2.1 — Caching

- [x] 1. How does cache aside differ from write-through and write-behind?
- [x] 2. How do you calculate the hit ratio and DB QPS at 95% and 80%?
- [x] 3. What is the thundering herd? Singleflight vs distributed lock, jitter, stale-while-revalidate.
- [x] 4. LRU/LFU/SLRU/2Q/FIFO/random: when to use what, and what do you pay for it?
- [x] 5. How do you invalidate a cache, and why do you need versioning?
- [x] 6. Why use a snapshot/PIT for a cursor, and when is it unnecessary?

### M2.2 — API

- [x] 1. REST vs gRPC vs GraphQL: when to use what?
- [x] 2. Offset vs cursor: feed, admin panel, search.
- [x] 3. How do you make `POST /payments` idempotent, including concurrent duplicates?
- [x] 4. How do you version an API and introduce a breaking change?
- [x] 5. Polling / long polling / SSE / WebSocket: when to use what?

### M2.3 — Observability

- [x] 1. Name 5 metrics, 3 alerts, and 2 traces for a booking API.
- [x] 2. Why is `user_id` in labels a bad idea?
- [x] 3. What should be sampled in logs and traces?
- [x] 4. How does a symptom-based alert differ from a cause-based alert?
- [x] 5. What is alert fatigue, and what are the page/ticket/dashboard criteria?

## Self-Check Questions (final checkpoint, legacy: waived)

1. How does cache aside differ from cache through and write behind? When should you choose each?
2. How do you calculate cache efficiency, and when does a cache pay for itself?
3. What is the thundering herd? Name three ways to protect against it.
4. How does LRU differ from LFU and SLRU? Which algorithm should you choose for a feed and for sessions?
5. How do you invalidate a cache when data is updated? Compare TTL, events, and versioning.
6. What should not be cached, and why?
7. How does REST differ from gRPC? What should you choose for internal service communication?
8. When is GraphQL better than REST, and when is it worse?
9. How does long polling differ from SSE and WebSocket? When should you use each?
10. How do you design an idempotent order creation endpoint?
11. Offset vs cursor pagination: pros, cons, and examples.
12. What are RED and USE? Which metrics would you collect from an API and from a database?
13. How do you link a log, a metric, and a trace for the same request?
14. Why should alerts target symptoms instead of every cause?

## Practice

Integration tasks: [`02-caching-api-observability-tasks.md`](02-caching-api-observability-tasks.md).

The module was closed on legacy tasks; integration tasks were added for review and to match the unified format.

## Additional Review Tasks

> Useful block tasks from an earlier version of the module. Optional for completion; can be used for review.

### Status

| # | Task | Status | Comment |
|---|---|---|---|
| 1 | Cache hit ratio | ✅ | Reviewed |
| 2 | Caching pattern | ✅ | Reviewed |
| 3 | Thundering herd | ✅ | Reviewed |
| 4 | Eviction algorithm | ✅ | Reviewed |
| 5 | Invalidation | ✅ | Reviewed |
| 6 | API style | ✅ | Reviewed |
| 7 | Pagination | ✅ | Reviewed |
| 8 | Idempotency | ✅ | Reviewed |
| 9 | Realtime | ✅ | Reviewed |
| 10 | Observability | ✅ | Duplicate of a block question, closed |
| 11 | Logs | ✅ | Duplicate of a block question, closed |
| 12 | Alerting | ✅ | Duplicate of a block question, closed |

### 1. Cache Hit Ratio

The service handles 10 million reads per day. 95% are served from the cache.

1. How many requests per day reach the DB?
2. What is that in average QPS?
3. What happens if the hit ratio drops to 80%?

### 2. Caching Pattern

Choose cache aside / cache through / write behind for:

1. A post feed.
2. User sessions.
3. A video view counter.
4. Feature flags config.

Explain your choice and the main risk of each.

### 3. Thundering Herd

A popular cache key has expired. At that moment, 10,000 requests go to the DB at the same time.

1. What happens to the DB?
2. Three ways to protect against it.
3. Which one would you choose for a feed?

### 4. Eviction Algorithm

Choose LRU / LFU / FIFO / 2Q / random for:

1. User sessions.
2. A post feed.
3. A CDN image cache.
4. A cache of heavy query results.

Why?

### 5. Invalidation

How do you invalidate the cache for:

1. A user profile.
2. A feed after a new post.
3. A product price in a catalog.
4. Access permissions after a role change.

TTL, event, versioning, or tagging?

### 6. API Style

What would you choose: REST, gRPC, or GraphQL?

1. A public mobile API.
2. An internal call between services.
3. A dashboard with flexible filters.
4. A realtime chat.

### 7. Pagination

Offset or cursor?

1. A post feed.
2. An admin users table.
3. Search sorted by relevance.
4. Message history.

Name the downside of the chosen option.

### 8. Idempotency

You need to make `POST /payments` idempotent.

1. What do you store, and where?
2. What do you return on a retry?
3. What happens with two identical requests arriving at the same time?

### 9. Realtime

Polling / long polling / SSE / WebSocket?

1. Browser notifications.
2. Chat.
3. Live match score.
4. Video processing status.

### 10. Observability

For a booking API, name:

1. 5 metrics.
2. 3 alerts.
3. 2 traces that would help find a bottleneck.

### 11. Logs

What must not be logged, and why? Give 5 examples.

### 12. Alerting

Why is alerting on symptoms better than alerting on every cause? Give an example for p99 and for CPU.

## Completion Criteria

- [x] I choose a caching pattern for a scenario and explain invalidation.
- [x] I know 4–5 eviction algorithms and their trade-offs by heart.
- [x] I can design an API with pagination, versioning, and idempotency.
- [x] I choose REST/gRPC/GraphQL/WebSocket for the task.
- [x] I can name metrics, alerts, and a tracing approach for a service.
