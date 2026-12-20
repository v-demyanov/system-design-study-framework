# Module 4 — Integration Tasks

Format: 15–25 minutes per task. These are the module's final tasks, not a repetition of block questions.

## Status

| # | Task | Status |
|---|---|---|
| 1 | Replication for booking | ✅ |
| 2 | Sharding and resharding | ✅ |
| 3 | CAP/PACELC and quorums | ✅ |
| 4 | CDN and CDC | ✅ |
| 5 | Mini-interview: distributed storage | ✅ |

## 1. Replication for Booking

Given: PostgreSQL with bookings, 10,000 DAU, reads from 5 regions, payments are critical.

Do the following:

1. Choose sync/async/semi-sync for the primary and read replicas.
2. Describe the read path after creating a booking: how to guarantee read-your-writes.
3. Describe failover: detection, promotion, DNS/Proxy, split brain protection.
4. Calculate RPO/RTO for the chosen scheme.
5. What to do about replication lag when reading reports?

## 2. Sharding and Resharding

Messaging service: 500 million messages/day, 20 million users.

1. Choose a shard key and explain uniformity/locality.
2. Range or hash? Why?
3. Describe resharding from 8 to 16 shards without downtime.
4. Where will the hot partition be?
5. Calculate the number of shards for 3 years at 500 bytes per message.

## 3. CAP/PACELC and Quorums

1. CP or AP for: bookings, feeds, payments, video views?
2. What happens during a network partition in each case?
3. Explain PACELC using the latency vs consistency choice.
4. `N=3, R=2, W=2`: what guarantee is there? What if R+W<=N?
5. What to choose for read-heavy and write-heavy?

## 4. CDN and CDC

1. Push or pull CDN for images, video, JSON, private documents?
2. How to invalidate content? What is origin shield?
3. CDC vs dual write: how to update the search index and analytics?
4. How to organize signed URLs for private files?
5. What breaks if the CDN is unavailable?

## 5. Mini-Interview: Distributed Storage

You are asked to design storage for a messenger's messages.

Answer only:

1. Partitioning scheme and key.
2. Replication within and across data centers.
3. Delivery guarantees and ordering.
4. How to read history and do pagination.
5. Main bottleneck and what to do at 10× growth.

Do not design anything else.
