# Glossary

We add to it as we go. Format: term — definition in your own words — example or where it is used.

## Fundamentals

| Term | Definition | Example / where it is used |
|---|---|---|
| Reliability | The system's ability to perform its function over time, including during failures | Retries, replication, graceful degradation |
| Availability | The fraction of time the system responds to requests | 99.9% ≈ 8.8 h of downtime per year |
| Scalability | The ability to grow under load without degradation | Horizontal scaling of stateless services |
| Latency | Time for a single request | p50/p95/p99 |
| Throughput | Number of requests/operations per unit of time | RPS, QPS, MB/s |
| QPS / RPS | Requests per second | 1M DAU × 10 requests / 86400 ≈ 116 QPS on average |
| Peak factor | Ratio of peak traffic to average traffic | `peak 3×` = peak is 3 times higher than average |
| Headroom | Capacity margin above the expected peak | We design for peak + 30–100% |
| SLI | Service Level Indicator: a measurable metric | 99.95% successful requests over 5 minutes |
| SLO | Service Level Objective: an internal target for an SLI | 99.9% successful requests over 30 days |
| SLA | Service Level Agreement: an external promise with penalties | 99.5% uptime per month, otherwise a discount |
| Error budget | How many errors/downtime the SLO allows | `100% - SLO`; for 99.9% over 30 days — 43.2 min |
| MTBF | Mean Time Between Failures: average time between failures | 1000 h of operation / 5 failures = 200 h |
| MTTR | Mean Time To Repair: average recovery time | `availability = MTBF / (MTBF + MTTR)` |

## Caching

| Term | Definition | Example / where it is used |
|---|---|---|
| Cache hit ratio | Share of requests served from the cache | 95% hit rate reduces DB load by 20× |
| Cache hit | The key is found in the cache and is valid | The source is not queried |
| Cache miss | The key is missing, expired, evicted, or invalidated | Go to the DB and populate the cache |
| Cache aside | The application reads/writes the cache and DB itself | The most common pattern |
| Read-through | The cache loads data from the DB itself on a miss | Catalog, cache library |
| Write-through | Writes go to the cache and DB synchronously | Feature flags, config |
| Write-behind | Writes go to the cache, and the DB catches up asynchronously | Counters, likes, last_seen |
| Refresh-ahead | Hot keys are refreshed before TTL expiry | Home page, hot feed |
| Cache versioning | A version in the key or value protects against stale writes | `user:42:v3`, `{version, value}` |
| LRU | Least Recently Used: evict the least recently used entries | Sessions, feed, shared web cache |
| LFU | Least Frequently Used: evict the least frequently used entries | CDN, stable hot set |
| Thundering herd | Many requests miss at the same time and hit the DB | Singleflight, jitter, stale-while-revalidate |
| Singleflight | Only one request goes to the source; the others wait for the result | Protection against the thundering herd |
| Stale-while-revalidate | Serve the old value and refresh in the background | Reduces latency and load |
| Negative caching | Cache the absence/error for a short TTL | Protection against repeated misses on nonexistent keys |

## Data storage

| Term | Definition | Example / where it is used |
|---|---|---|
| ACID | Transactional guarantees: atomicity, consistency, isolation, durability | PostgreSQL |
| CAP | Under a network partition, choose consistency or availability | CP: HBase; AP: Cassandra |
| PACELC | During a partition — CAP; otherwise — latency vs consistency | DynamoDB, Cassandra |
| WAL | Write-ahead log: first the log, then the data | PostgreSQL, MySQL |
| Optimistic locking | Update by version: `UPDATE ... WHERE version = ?` | Protection against lost updates and stale writes |

## Distributed storage

| Term | Definition | Example / where it is used |
|---|---|---|
| Standby | A replica ready to become the new primary on failover | A hot standby serves read-only requests; a warm standby is running but does not serve reads |
| AZ (Availability Zone) | An isolated data center within a region: its own power, cooling, and network; low latency between AZs in a region | A sync standby in another AZ protects against data center failure for +1–5 ms |
| LSN (Log Sequence Number) | Position in the WAL (in PostgreSQL); grows monotonically with each write | A replica lags if its replay LSN is less than the LSN of the latest write; wait until it catches up |
| Quorum | The minimum majority of nodes whose acknowledgment is required to elect a leader or perform an operation | N=3 → quorum 2; the minority side cannot acknowledge writes |
| Replication lag | How far a replica lags behind the primary in LSN or time | An async read replica lags by 1–5 s under peak load |

## API and communication

| Term | Definition | Example / where it is used |
|---|---|---|
| Idempotency | A repeated request does not change the result | `Idempotency-Key` in payments |
| Long polling | The client keeps the request open until an event occurs | Chats without WebSocket |
| SSE | One-way event stream server → client | Notification feed |
| WebSocket | Bidirectional persistent connection | Chats, games, taxi |

## Fault tolerance

| Term | Definition | Example / where it is used |
|---|---|---|
| Circuit breaker | Stops calls to a failing service for a while | Protection against cascading failures |
| Backpressure | Slows down the producer when the consumer is overloaded | Queue bounding |
| Bulkhead | Isolates resources so a failure does not spread | Separate thread pools |
| Graceful degradation | The system keeps working in a reduced mode | Serve cached data instead of fresh data |
| Failover | Switching to a standby component on failure | A replica becomes the primary |
| Chaos engineering | Controlled fault injection to test resilience | Kill an instance, add latency, drop packets |
| RPO | Recovery Point Objective: how much data can be lost | RPO 0 — not a single acknowledged write lost |
| RTO | Recovery Time Objective: how long recovery can take | RTO 30 min — downtime no more than 30 minutes |

## Networking and load balancing

| Term | Definition | Example / where it is used |
|---|---|---|
| L4 load balancer | Balances TCP/UDP by IP and port | AWS NLB, IPVS, PostgreSQL proxy |
| L7 load balancer | Balances HTTP by path, headers, cookies | Nginx, Envoy, AWS ALB, API Gateway |
| Forward proxy | Sits in front of the client; the client configures it itself | Corporate internet access, egress proxy |
| Reverse proxy | Sits in front of servers; the client thinks it is the server | Nginx, HAProxy, CDN, API Gateway |
| GeoDNS | DNS returns an IP based on the resolver's geography | Nearest region, but VPN breaks it |
| Anycast | A single IP is advertised from multiple regions; BGP routes to the nearest one | Global DNS/CDN |
| Sticky sessions | Binding a client to one backend | Cookie hash, IP hash; downside — uneven distribution |

## Feed and fan-out

| Term | Definition | Example / where it is used |
|---|---|---|
| Fan-out | Multiplying one event/post across many recipients | A post lands in subscribers' feeds |
| Push (fan-out on write) | The feed is built on publish: we write post_id for each subscriber | Fast reads, expensive writes |
| Pull (fan-out on read) | The feed is built on read from the posts of followees | Cheap writes, expensive reads |
| Hybrid | Push for regular users, pull for celebrities | A compromise in Instagram/Twitter |
| Celebrity problem | A post by a user with millions of followers causes an avalanche of writes | 1 post × 1M followers = 1M feed entries |

## Security and access

| Term | Definition | Example / where it is used |
|---|---|---|
| Password hashing | One-way transformation of a password from which the original cannot be recovered | Argon2id, bcrypt, scrypt |
| Argon2id | A modern memory-hard password hashing algorithm, a hybrid of Argon2i and Argon2d | OWASP recommends it for new systems |
| Salt | A unique random string added to each password before hashing | Protection against rainbow tables |
| TOTP | Time-based One-Time Password: a code that changes every 30 seconds | Google Authenticator, 1Password |
| RBAC | Role-Based Access Control: access through roles; a role is a set of permissions | `platform_admin`, `location_manager` |
| Permission | An atomic right to perform an action, checked in code | `roles.manage`, `bookings.read` |
| Role | A named set of permissions; the role name must not affect access checks | Custom role `super-booking-admin` |

## Observability

| Term | Definition | Example / where it is used |
|---|---|---|
| Metric | A numeric measurement over time | QPS, p99, error rate |
| Log | A text/structured event | JSON with `request_id` |
| Trace | A tree of spans for one request | API → DB → cache |
| RED | Rate, Errors, Duration for a service | API dashboard |
| USE | Utilization, Saturation, Errors for a resource | CPU, disk, queue |
| Cardinality | Number of unique label combinations | `user_id` in labels — an explosion |
| Span | A single operation within a trace | SQL query, HTTP call |
| Trace ID | Identifier for the entire request | `traceparent` |
| Head sampling | Sampling decision at the start of a trace | Cheaper, but rare errors may be lost |
| Tail sampling | Decision after the trace is complete | Keep errors and slow traces |
| Burn rate | Rate at which the error budget is consumed | SLO alert |
| Alert fatigue | People ignore alerts because of their number/noise | Duplicates, false positives, no runbook |
| Symptom-based alert | An alert on a user-facing symptom | Error rate, p99, SLO burn |
| Cause-based alert | An alert on a cause | CPU, disk, a crashed worker |
| Page / Ticket | Alert severity: wake up now or handle during working hours | Page: payments are down; Ticket: balance < threshold |
