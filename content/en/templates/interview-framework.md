# Framework for answering a System Design interview

The goal is not to "draw everything", but to show your thought process, trade-offs, and time management.

## Timing for 45 minutes

| Min | Stage | What we do |
|---|---|---|
| 0–5 | Requirements clarification | Scenarios, boundaries, who the user is, what matters |
| 5–10 | Non-functional requirements | Latency, availability, consistency, scale |
| 10–15 | Load estimation | QPS, storage, bandwidth, peaks |
| 15–20 | API | 5–8 key endpoints/events |
| 20–25 | Data model | Entities, keys, indexes, sharding |
| 25–35 | High-level architecture | Components and data flow |
| 35–42 | Deep dive | 1–2 of the hardest areas |
| 42–45 | Failures, bottlenecks, summary | What breaks and what to improve |

## 1. Requirements

Ask and confirm:

- Who are the users and what are the main scenarios?
- What is in the MVP, and what is explicitly **not**?
- Read-heavy or write-heavy?
- Single region or global?
- Mobile clients, web, or both?
- Are there payments, privacy, or regulatory requirements?

Say out loud: "I assume X; correct me if not."

## 2. Non-functional requirements

| Property | Question | Typical answer |
|---|---|---|
| Latency | p99 for read/write | 100–300 ms |
| Availability | How many nines | 99.9–99.99% |
| Consistency | Strong or eventual | Depends on the scenario |
| Durability | Can data be lost | No for payments |
| Scale | DAU, QPS, volume | We calculate below |
| Cost | Is there a budget | Usually "reasonable" |

## 3. Load estimation

```
DAU × actions/day / 86 400 = average QPS
average QPS × peak factor (2–3) = peak QPS
storage = records/day × size × 365 × replication × headroom
bandwidth = QPS × average response size
cache = hot 20% of data
servers = peak QPS / capacity of one node × headroom
```

State your assumptions: post size, images, number of friends, retention.

## 4. API

- 5–8 endpoints, no more.
- For each: method, path, input, output, error codes.
- Pagination: cursor, not offset, if the data changes.
- Idempotency for creation/payment.
- Realtime: WebSocket/SSE if push is needed.

## 5. Data model

- Main entities and relationships.
- Keys and indexes for the top 5 queries.
- What we shard and by which key.
- Where SQL, where NoSQL, where object storage.
- Transaction boundaries.

## 6. High-level architecture

Draw the blocks and label the flow:

```
Client → CDN → LB → API Gateway → Services → Cache / DB / Queue → Workers
```

For each component: why it exists, what happens if it fails.

## 7. Deep dive

Choose 1–2 areas where the task is genuinely hard:

- feed fan-out;
- message delivery;
- concurrent booking;
- file synchronization;
- geo-matching;
- secure code execution.

Show alternatives and make a justified choice.

## 8. Failures and operations

- What fails first under load?
- What happens if the DB, cache, queue, or data center fails?
- How do we degrade?
- What metrics and alerts?
- How do we roll out changes?

## Helper phrases

- "Before drawing anything, let me clarify the requirements."
- "There is a trade-off between latency and consistency here; for this scenario I choose…"
- "This is a bottleneck; there are three options, and I would start with the simplest."
- "If the data grows 10×, I would…"
- "I am not sure of the exact number, but the order of magnitude is…"

## Common mistakes

- Jumping straight into drawing microservices without requirements.
- Forgetting load estimation.
- Naming a technology without explaining why.
- Ignoring failures and operations.
- Staying silent. The interviewer evaluates your thinking, not just the final diagram.
- Getting lost in details of one component and failing to assemble the system.

## Final checklist

- [ ] Requirements and boundaries are fixed.
- [ ] Numbers are calculated and stated.
- [ ] API and data model are present.
- [ ] The diagram is complete.
- [ ] There is a deep dive with alternatives.
- [ ] Failures and degradation are discussed.
- [ ] Bottlenecks and the next step are named.
