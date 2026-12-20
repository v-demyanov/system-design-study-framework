# Module 2 — Integration Tasks

Format: 15–25 minutes per task. These tasks are for reviewing and testing the module, not block questions.

> Module 2 was closed under the legacy scheme. Block tasks are preserved in [`02-caching-api-observability.md`](02-caching-api-observability.md) → `## Additional Review Tasks`. These integration tasks were added to match the unified framework format and for review.

## Status

| # | Task | Status |
|---|---|---|
| 1 | Cache, invalidation, and versioning | ✅ closed |
| 2 | Thundering herd on a hot key | ✅ closed |
| 3 | Payments API | ✅ closed |
| 4 | Realtime and observability | ✅ closed |
| 5 | Mini-interview: API and cache | ✅ closed |

## 1. Cache, Invalidation, and Versioning

A profile service: 10 million reads/day, 100,000 updates/day.

1. Choose a caching pattern and explain it.
2. How do you invalidate the profile after a name change?
3. Where is the cache aside race here, and how does a version solve it?
4. Calculate DB QPS at hit ratios of 95% and 80%.
5. What do you do if Redis goes down?

## 2. Thundering Herd on a Hot Key

A popular key has expired, and 10,000 requests go to the DB at the same time.

1. What happens?
2. Compare singleflight, distributed lock, and stale-while-revalidate.
3. What would you choose for a feed?
4. How does TTL jitter help, and when does it not help?
5. Where would you apply negative caching?

## 3. Payments API

You need to make `POST /payments` idempotent and add pagination for history and versioning.

1. What do you store for idempotency: a column in payments or a separate table?
2. What do you return on a retry?
3. What happens with two concurrent requests?
4. Offset or cursor for payment history?
5. How do you introduce a breaking API change?

## 4. Realtime and Observability

1. Browser notifications: polling, SSE, or WebSocket?
2. Chat: what would you choose, and why?
3. Name 5 metrics, 3 alerts, and 2 traces for a booking API.
4. Why is `user_id` in labels a bad idea?
5. Why is a symptom-based alert better than a cause-based one?

## 5. Mini-Interview: API and Cache

You are asked to design an API for a feed and a cache for it.

Answer only:

1. 3 endpoints.
2. Pagination.
3. Caching pattern and invalidation.
4. Thundering herd protection.
5. 3 metrics and 2 alerts.
6. The main bottleneck.
