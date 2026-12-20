# Module 5 — Integration Tasks

Format: 15–25 minutes per task. These are the module's final tasks, not a repetition of block questions.

## Status

| # | Task | Status |
|---|---|---|
| 1 | Food delivery architecture | ⬜ |
| 2 | Outbox and reliable event delivery | ⬜ |
| 3 | SAGA for payment and booking | ⬜ |
| 4 | Fault tolerance and degradation | ⬜ |
| 5 | Mini-interview: architecture and failures | ⬜ |

## 1. Food Delivery Architecture

Given: 50 cities, restaurants, couriers, orders, payment, notifications.

1. Monolith or microservices for the MVP? Why?
2. Identify 4–6 services/modules and their responsibilities.
3. Where are synchronous calls, and where is a queue?
4. Describe the order flow from cart to delivery.
5. What deployment style for the critical order service?

## 2. Outbox and Reliable Event Delivery

The order service must reliably send `order.created` to Kafka.

1. Why can't you just write to the DB and Kafka?
2. Describe the outbox table and publisher.
3. How does the consumer become idempotent?
4. What to do if Kafka goes down?
5. How to evolve the event schema?

## 3. SAGA for Payment and Booking

Scenario: create booking → charge payment → confirm → send email.

1. Choreography or orchestration? Why?
2. Describe the compensations for each step.
3. What happens if payment succeeded but confirmation failed?
4. Where would 2PC be appropriate here, and why usually not?
5. How to make the steps idempotent?

## 4. Fault Tolerance and Degradation

For booking API and feed:

1. Where to put timeout, retry with backoff+jitter, circuit breaker, bulkhead?
2. What rate limiting for login and public API?
3. What to disable under overload: recommendations, search, payment, notifications?
4. Describe 3 failure scenarios and the system's behavior.
5. How does bulkhead differ from circuit breaker?

## 5. Mini-Interview: Architecture and Failures

You are asked to design a high-level architecture for a food delivery service.

Answer only:

1. 5 components and their responsibilities.
2. Synchronous and asynchronous links.
3. 3 fault tolerance patterns and where they are applied.
4. 2 failure scenarios and degradation.
5. Main bottleneck and trade-off.
