# Module 1 — integration tasks

Format: 15–25 minutes per task. These tasks are for reviewing and checking the module, not block questions.

> Module 1 was closed under the legacy scheme (14 block tasks). They are preserved in [`01-fundamentals.md`](01-fundamentals.md) → `## Additional tasks for review`. These integration tasks were added for a unified framework format and review.

## Status

| # | Task | Status |
|---|---|---|
| 1 | Requirements and load for a scooter rental service | ✅ closed |
| 2 | SLO and error budget | ✅ closed |
| 3 | Load balancing and DNS | ✅ closed |
| 4 | Proxy and security boundaries | ✅ closed |
| 5 | Mini-interview: NFR review | ✅ closed |

## 1. Requirements and load for a scooter rental service

Given: 3M users, 300,000 DAU, 2 rides per day per active user, peak ×3.

Do the following:

1. 5 functional requirements.
2. 5 measurable NFRs: latency, availability, durability, consistency, security.
3. Calculate average and peak QPS for starting a ride.
4. Estimate storage for rides over a year if a ride is ~2 KB.
5. Name the main bottleneck and what you will scale first.

## 2. SLO and error budget

A payment service: SLO 99.9% successful requests over 30 days.

1. Calculate the error budget in minutes.
2. What should you do if the budget is exhausted?
3. Come up with an SLI, SLO, and SLA for this service.
4. Why is p99.99 for 100 admins a bad target?

## 3. Load balancing and DNS

1. Five identical API servers, short requests — which algorithm?
2. Long-lived WebSocket — which algorithm?
3. Servers of different capacity — which algorithm?
4. DNS TTL is 300 seconds, the region goes down — why do some clients keep going to the dead region?
5. How do you mitigate this problem?

## 4. Proxy and security boundaries

A booking system has a public site, a client portal, and a backoffice.

1. Where is a forward proxy, and where is a reverse proxy?
2. Where is L4, and where is L7?
3. Why separate auth realms and cookies?
4. Why must the admin API not be left on the public internet?
5. How do you verify that a client token does not work in the admin API?

## 5. Mini-interview: NFR review

You were given requirements:

- "the system must be fast";
- "high availability";
- "we use Redis";
- "3 replicas";
- "everything is secure".

Rewrite each as a measurable requirement or explain why it is not an NFR.
