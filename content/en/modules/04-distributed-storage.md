# Module 4. Distributed Data Storage

**Status:** ✅ done · **Days:** 2/2 · **Practice:** 5 integration tasks — 5/5

> Integration tasks: [`04-distributed-storage-tasks.md`](04-distributed-storage-tasks.md).

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M4.1 | Replication | sync/async/semi, leader/follower, logical/physical, failover, split brain, lag | ✅ | ✅ 4/4 | ✅ |
| M4.2 | Partitioning and sharding | range/hash, shard key, consistent/rendezvous hashing, resharding, routing | ✅ | ✅ 4/4 | ✅ |
| M4.3 | CAP/PACELC, quorums, consistency | CAP, PACELC, R+W>N, strong/eventual, read-your-writes | ✅ | ✅ 4/4 | ✅ |
| M4.4 | CDN and CDC | push/pull CDN, TTL, invalidation, origin shield, log-based CDC | ✅ | ✅ 4/4 | ✅ |

## Goal

Understand how data lives on multiple machines: how it is copied, how it is divided, what happens on failure and network partition, and how to deliver data close to the user.

## Topics

### 1. Replication

- [x] Synchronous / asynchronous / semi-synchronous
- [x] Single leader / multi-leader / leaderless
- [x] Logical (statement-based SBR / row-based RBR) and physical
- [x] Hot standby / warm standby
- [x] Replication filtering
- [x] Split brain
- [x] Failover, promotion, quorum
- [x] Replication lag and read-your-writes

### 2. Partitioning

- [x] Vertical / horizontal
- [x] Range based / hash based / directory based
- [x] Hot partitions and monotonic keys

### 3. Sharding

- [x] Rebalancing, virtual buckets
- [x] Resharding: consistent hashing, rendezvous hashing
- [x] Routing: client-side / proxy / coordinator
- [x] Choosing a shard key
- [x] Distributed queries and fan-out
- [x] Backups and recovery

### 4. Distributed Systems Theory

- [x] CAP theorem: what it actually means
- [x] PACELC: latency vs consistency
- [x] Quorums: R + W > N
- [x] Consistency: strong, eventual, read-your-writes, monotonic reads

### 5. Data Delivery

- [x] CDN: push vs pull, TTL, invalidation, origin shield
- [x] CDC (Change Data Capture): log-based, Debezium, scenarios

## Key Takeaways

- Replication is about availability, durability, and reads; sharding is about volume and writes.
- Asynchronous replication gives low latency at the risk of data loss; synchronous replication is the opposite.
- Split brain means two leaders consider themselves primary. It is solved by quorum and fencing.
- Read-your-writes: after a user's own write, they must see it; otherwise read from the leader or wait for the lag.
- The shard key determines everything: uniformity, locality, and query capabilities. A bad key leads to a hot shard.
- Consistent hashing minimizes data movement when the number of nodes changes; virtual nodes balance the load.
- Resharding is the most painful operation; plan for it in advance.
- CAP: under a network partition, choose consistency or availability. P is not an "option" but reality.
- PACELC: even without a partition, there is a latency vs consistency trade-off.
- CDN is a cache at the edge; invalidation and TTL determine freshness.
- CDC reads the change log and turns it into an event stream without loading the primary DB.

## Block Questions

### M4.1 — Replication

- [x] 1. Sync/async/semi-sync for payments, feeds, analytics, bookings. What do you choose and what do you pay with?
- [x] 2. A user updated their profile and immediately reads it. Why can it be stale and how do you guarantee read-your-writes?
- [x] 3. Primary failed: failover steps, promotion, split brain, and how to prevent it.
- [x] 4. Logical vs physical replication; SBR/RBR; replication lag.

### M4.2 — Partitioning and Sharding

- [x] 1. Shard key for users, messages, bookings, payments, logs. Where is the hot partition?
- [x] 2. Range vs hash partitioning: time-series, users, multi-tenant SaaS.
- [x] 3. Consistent hashing vs rendezvous; virtual nodes; resharding from 4 to 8 shards.
- [x] 4. Routing: client/proxy/coordinator; distributed queries and fan-out.

### M4.3 — CAP/PACELC, Quorums, Consistency

- [x] 1. CP or AP for booking, feeds, payments, views? What happens during a partition?
- [x] 2. What does PACELC add to CAP? Give an example without a partition.
- [x] 3. Quorum R+W>N: read-heavy, write-heavy, R+W<=N.
- [x] 4. Strong vs eventual vs read-your-writes vs monotonic reads.

### M4.4 — CDN and CDC

- [x] 1. Push vs pull CDN; TTL, invalidation, origin shield.
- [x] 2. CDC vs dual write; how to update the search index.
- [x] 3. CDN for private documents and signed URLs.
- [x] 4. Multi-region reads and writes.

## Self-Check Questions (Final Checkpoint, 16/16)

1. How does replication differ from sharding? What does each solve?
2. Synchronous vs asynchronous replication: how to choose? What is semi-sync?
3. What is split brain and how is it prevented?
4. How does failover work? What is promotion and why is it dangerous?
5. How does logical replication differ from physical replication?
6. What is replication lag and how do you ensure read-your-writes?
7. How do you choose a shard key for a social network, for a taxi service, for payments?
8. Range vs hash partitioning: pros, cons, examples.
9. How does consistent hashing work? Why do we need virtual nodes?
10. What strategies exist for routing requests to shards?
11. How do you do resharding without downtime?
12. What does CAP actually state? Give CP and AP systems.
13. What does PACELC add?
14. How do quorums R + W > N work?
15. Push vs pull CDN: when to use which? How do you invalidate content?
16. What is CDC and why is it needed if replication already exists?

## Practice

5 integration tasks: [`04-distributed-storage-tasks.md`](04-distributed-storage-tasks.md).

## Readiness Criteria

- [x] I explain replication and sharding without confusion.
- [x] I choose a shard key and justify uniformity and locality.
- [x] I understand CAP/PACELC and do not repeat the myth "pick two out of three."
- [x] I can calculate the number of shards and hosts.
- [x] I design CDN and CDC for a task.
