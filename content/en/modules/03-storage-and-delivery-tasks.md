# Module 3 — Integration tasks

Format: 15–25 minutes per task. These are the final tasks of the module, not a repeat of the block questions.

## Status

| # | Task | Status |
|---|---|---|
| 1 | Storage for booking | ✅ |
| 2 | Indexes for queries | ✅ |
| 3 | Transactions and queue | ✅ |
| 4 | Storage and tiering | ✅ |
| 5 | Mini-interview: data layer | ✅ |

## 1. Storage for booking

Given:

- 50 locations × 20 meeting rooms;
- 100,000 employees, 10,000 DAU;
- 2,000 bookings/day, 30% cancellations;
- 10,000 audit events/day;
- keep bookings for 3 years, audit — 1 year.

Do:

1. Identify entities and relationships.
2. Choose a DB for each data group and justify it.
3. Propose keys and indexes for the 3 main queries.
4. Calculate storage for 3 years.
5. Say what you would move to cold storage.

## 2. Indexes for queries

There is a table `bookings(id, room_id, employee_id, company_id, start_at, end_at, status, created_at)`.

Queries:

1. Confirmed room bookings for a date: `room_id = ? AND status = 'confirmed' AND start_at >= ? AND start_at < ?`.
2. Employee bookings: `employee_id = ? AND start_at >= now() ORDER BY start_at`.
3. Audit by company: table `audit_logs(company_id, created_at)`, `company_id = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 50`.
4. Cancellations for a period for a report.

For each:

- which index;
- column order;
- whether covering/partial is needed;
- what you pay for the index.

## 3. Transactions and queue

Booking scenario:

```
check slot → create booking → charge payment → send email
```

Answer:

1. Where is the transaction and where is the queue?
2. How to avoid selling the room twice?
3. Which isolation level and why?
4. Why WAL and outbox?
5. How to make the consumer idempotent?
6. What to do on an error after charging payment?
7. Where to send "poison" messages?

## 4. Storage and tiering

Given:

- 100 million events/day;
- average event size — 500 bytes;
- replication 3;
- hot storage 30 days;
- cold — 2 years;
- compression in cold — 2×.

Calculate:

1. Hot data volume.
2. Cold data volume.
3. How many 4 TB disks are needed.
4. What to store in hot/cold.
5. How to choose the hot/cold boundary.

## 5. Mini-interview: data layer

You are asked to design a data layer for a URL shortener service.

Answer only:

1. 3 entities.
2. Where to store the code → URL mapping and why.
3. Which index/key.
4. How to calculate storage for 1 year at 5 million links/day.
5. What to do about link lifetimes.
6. The main bottleneck.

Don't design anything else.
