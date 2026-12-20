# Module 3. Storage and Data Delivery

**Status:** ✅ done · **Days:** 2/2 · **Practice:** 5 integration tasks — 5/5

> Integration tasks: [`03-storage-and-delivery-tasks.md`](03-storage-and-delivery-tasks.md).

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M3.1 | Databases and indexes | database types, characteristics, indexes, B-tree, covering/partial, clustered/secondary | ✅ | ✅ 4/4 | ✅ |
| M3.2 | Transactions, WAL, isolation | ACID, WAL, MVCC vs 2PL, isolation levels, anomalies | ✅ | ✅ 4/4 | ✅ |
| M3.3 | Queues and storage | queues, delivery guarantees, DLQ, retention, compression, tiering, batch, materialized view, triggers | ✅ | ✅ 5/5 | ✅ |

A block is closed only after its questions are answered. Questions are stored below and are not duplicated in tasks.

## Goal

Choose a storage type for the workload and data model, understand indexes and transactions, calculate hardware, and design data delivery (queues, batches, materialized views).

## Topics

### 1. Database types

- [x] Relational
- [x] Document-oriented
- [x] Key-value
- [x] Time series
- [x] Columnar
- [x] Wide-column
- [x] Object storage
- [x] Additional: search (Elasticsearch), graph (Neo4j), vector

### 2. Database characteristics

- [x] ACID vs BASE
- [x] OLAP / OLTP / HTAP
- [x] Persistent vs in-memory
- [x] Embedded / single-file

### 3. Indexes

- [x] BTree / Hash / Bitmap / Spatial / Reversed
- [x] Clustered vs non-clustered
- [x] Index selectivity
- [x] Functional
- [x] Covering
- [x] Sparse (partial)
- [x] Cost of indexes for writes and memory

### 4. Transactions

- [x] WAL
- [x] Deferrable
- [x] MVCC vs 2PL
- [x] Isolation levels: READ UNCOMMITTED / READ COMMITTED / REPEATABLE READ / SERIALIZABLE
- [x] Anomalies: dirty read, non-repeatable read, phantom read, lost update, write skew

### 5. Message queues

- [x] Use cases: decoupling, buffering, fan-out, background jobs
- [x] Delivery guarantees: at-most-once, at-least-once, effectively-once
- [x] Data retention, DLQ, ordering, partitions
- [x] Kafka vs RabbitMQ vs SQS — conceptually

### 6. Storage and data delivery patterns

- [x] Data compression and algorithm selection
- [x] Data cooling (tiering)
- [x] Batch writes
- [x] Hardware sizing
- [x] Stored procedures
- [x] Materialized view
- [x] Triggers
- [x] Additional: outbox, CDC (more in module 4)

## Block questions

### M3.1 — Databases and indexes

- [x] 1. For booking, choose indexes for: my bookings, room availability, pending, company list.
- [x] 2. Why is `(room_id, start_at)` better than `(start_at, room_id)` for availability?
- [x] 3. When can a covering index hurt?
- [x] 4. Why is a long UUID primary key a bad idea in InnoDB?

### M3.2 — Transactions, WAL, isolation

- [x] 1. Two users book the same room at the same time. Name at least 3 mechanisms that guarantee 0 double booking.
- [x] 2. Identify the anomaly: (a) two counter increments overwrote each other; (b) two doctors removed themselves from the shift and nobody was left; (c) a repeated `COUNT(*)` showed a new row.
- [x] 3. Which isolation level for: payment, booking, report, feed?
- [x] 4. Why doesn't snapshot isolation protect against write skew, while strict 2PL can?

### M3.3 — Queues and storage

- [x] 1. At-most-once / at-least-once / effectively-once for: payments, email, analytics. How to make a consumer idempotent?
- [x] 2. Why DLQ, retention, and partitions? What breaks without them?
- [x] 3. Batch writes: what do we gain, what do we lose, how to choose the batch size?
- [x] 4. Hot/cold tiering: where is the boundary and what to store in each tier?
- [x] 5. Compressing logs, JSON, and images: what to choose and what do you pay for?

## Key takeaways

- Choosing a DB starts with the data model and access pattern, not with hype.
- A relational DB is the default; you should move away from it for a concrete reason (scale, model, latency).
- An index speeds up reads and slows down writes. Indexing everything is a bad idea.
- B-tree is good for ranges and sorting; hash — only for equality.
- Selectivity: an index on a column with 2 values is almost useless.
- A covering index returns data without touching the table; the price is size and write cost.
- ACID is about transaction correctness; BASE is about availability and eventual consistency.
- MVCC lets readers avoid blocking writers; the price is row versions and vacuum.
- Isolation level is a trade-off between anomalies and performance, not "the higher the better".
- A queue doesn't give exactly-once "out of the box": consumer idempotency is required.
- WAL is the basis of durability and replication: log first, then pages.
- Hot and cold data should be stored differently: cost and latency differ greatly.

## Self-check questions (final checkpoint, 14/14)

Final checkpoint for the whole module. Taken after block M3.3 and the tasks.

1. How to choose between PostgreSQL, MongoDB, Cassandra, Redis, and S3? Give one scenario each.
2. How does OLTP differ from OLAP? Why are columnar DBs faster in analytics?
3. What is ACID and where is BASE more appropriate?
4. How does a B-tree index work? Why is a range query fast, while `LIKE '%x%'` is not?
5. What is selectivity and a covering index?
6. How does a clustered index differ from a non-clustered one?
7. What is WAL and how does it provide durability?
8. MVCC vs 2PL: how does each affect locks and concurrency?
9. List the anomalies and the isolation level that allows each.
10. How does at-least-once differ from exactly-once? How to make a consumer idempotent?
11. Why are DLQ, retention, and partitions needed in a queue?
12. How to calculate storage volume and the number of disks for 1 billion records?
13. When is a materialized view better than a cache? What are the downsides?
14. Why is data cooling needed and how to choose the hot/cold boundary?

## Practice

5 integration tasks: [`03-storage-and-delivery-tasks.md`](03-storage-and-delivery-tasks.md).

We don't do a big end-to-end design: it doesn't replace the tasks and leads into other modules.

## Completion criteria

- [x] I choose a DB for the access pattern and explain the alternatives.
- [x] I design indexes and understand their cost.
- [x] I explain WAL, MVCC, and isolation levels.
- [x] I choose delivery guarantees and make the consumer idempotent.
- [x] I calculate storage and hardware with headroom.
