# Module 1. Fundamentals of System Design

**Status:** ✅ done · **Days:** 2/2 · **Practice:** 5/5 tasks (legacy closed)

> Integration tasks: [`01-fundamentals-tasks.md`](01-fundamentals-tasks.md). Additional tasks are in the `## Additional tasks for review` section below.

## Blocks

| ID | Block | Topics | Theory | Questions | Status |
|---|---|---|---|---|---|
| M1.1 | Properties and criteria | reliability/availability/durability, scalability/performance, criteria | ✅ | ✅ | ✅ |
| M1.2 | Reliability, SLO/SLI/SLA, failures | MTBF/MTTR, failover, degradation, chaos, SLO/SLI/SLA, error budget | ✅ | ✅ | ✅ |
| M1.3 | Load and percentiles | latency/throughput, p50/p99, Little's Law, QPS/storage/bandwidth | ✅ | ✅ | ✅ |
| M1.4 | Load balancing, DNS, L4/L7 | DNS/geoDNS, L4/L7, algorithms, sticky, health checks | ✅ | ✅ | ✅ |
| M1.5 | Proxy | forward/reverse, LB/API Gateway/CDN, X-Forwarded-For | ✅ | ✅ | ✅ |
| M1.6 | Requirements, NFRs, load estimation | FR/NFR, NFR template, peak factor, capacity | ✅ | ✅ | ✅ |

> The module was closed under the legacy scheme: 14 block tasks. Integration tasks were added for a unified framework format.

## Goal

Learn to begin any System Design with requirements and numbers rather than by drawing microservices. Understand the properties we manage and the basic traffic distribution tools.

## Topics

### 1. Properties of information systems

- [x] Reliability: fault tolerance, recovery, degradation
- [x] Scalability: vertical vs horizontal, stateless, bottleneck
- [x] Performance: latency vs throughput, percentiles, tail latency
- [x] Maintainability: observability, deployment, configuration
- [x] Security: authentication, authorization, isolation, encryption

### 2. Criteria of information systems

- [x] Data intensive vs compute intensive
- [x] Read intensive vs write intensive
- [x] Low latency
- [x] High throughput

### 3. Load balancing

- [x] Client-side vs server-side
- [x] DNS and geoDNS load balancing
- [x] L4 vs L7, what exactly each layer balances
- [x] Algorithms: random, round robin, weighted round robin, least connections,
      least response time, least bandwidth, sticky sessions, power of two choices
- [x] Health checks, draining, retry policies

### 4. Proxying

- [x] Forward proxy vs reverse proxy
- [x] Where TLS termination, cache, and rate limiting live

### 5. Requirements and load estimation

- [x] Functional requirements: what the system does and does not do
- [x] Non-functional: latency, availability, consistency, durability, cost, security
- [x] Back-of-the-envelope: QPS, peak factor, storage, bandwidth, cache size, servers
- [x] SLO/SLI/SLA and availability "nines"

## Key takeaways

- Requirements first, architecture second. Every decision is an answer to a specific requirement.
- Scaling is about moving the bottleneck, not about endlessly adding servers.
- Average latency lies. Users care about p95/p99, while capacity planning needs throughput.
- Availability is measured in "nines": 99.9% ≈ 8.8 h/year, 99.99% ≈ 53 min/year, 99.999% ≈ 5 min/year.
- An L4 balancer sees TCP/UDP; L7 sees HTTP and can route by path, headers, and cookies.
- Sticky sessions simplify state but complicate load balancing and node failure.
- Power of two choices: pick two random nodes and choose the less loaded one — almost like least connections, but cheaper.
- Load estimation: `QPS = DAU × actions/day / 86400`, then `peak ≈ 2–3 × average`.
- Storage: `volume = records × size × replication × retention × overhead`.
- Estimate the cache for the hot 20% of data, not "everything".

## Block questions

### M1.1 — Properties and criteria

- [x] 1. How does availability differ from reliability and durability?
- [x] 2. How does scalability differ from performance?
- [x] 3. What do data/compute/read/write intensive requirements change in a design?

### M1.2 — Reliability, SLO/SLI/SLA, failures

- [x] 1. How do SLA, SLO, and SLI differ? Give an example for an API.
- [x] 2. Calculate the error budget for 99.9% over 30 days and what to do when it is exhausted.
- [x] 3. What are MTBF, failover, graceful degradation, and chaos engineering?

### M1.3 — Load and percentiles

- [x] 1. What does p99 = 300 ms mean?
- [x] 2. How do you estimate QPS, storage, and bandwidth?
- [x] 3. Why does tail latency amplify in fan-out?

### M1.4 — Load balancing, DNS, L4/L7

- [x] 1. How does L4 differ from L7?
- [x] 2. Which load balancing algorithm should you choose for different scenarios?
- [x] 3. Why is DNS failover not instant, and how can you mitigate it?

### M1.5 — Proxy

- [x] 1. How does a forward proxy differ from a reverse proxy?
- [x] 2. How are a reverse proxy, a load balancer, an API Gateway, and a CDN related?
- [x] 3. Why can't `X-Forwarded-For` be trusted from any client?

### M1.6 — Requirements, NFRs, load estimation

- [x] 1. How do you write an NFR using the template "scope + metric + target + window + conditions"?
- [x] 2. Why is "we use Redis" not an NFR?
- [x] 3. How do you estimate load and choose NFRs for a booking API?

## Self-check questions (final checkpoint, legacy: closed with 14 tasks)

1. How does reliability differ from availability and durability?
2. What are SLA, SLO, and SLI? Give an example for an API.
3. Why does horizontal scaling require stateless services? Where should state be stored?
4. How does latency differ from throughput? Can a system have low latency and low throughput?
5. Why is average latency dangerous? What is tail latency and how is it reduced?
6. When is vertical scaling better than horizontal scaling?
7. How does an L4 balancer differ from an L7 balancer? What can each do?
8. How does a sticky session work, and what are its downsides?
9. How does a forward proxy differ from a reverse proxy?
10. How do you estimate QPS, storage, and bandwidth for a social network with 10M DAU?
11. What is a peak factor, and why is the average value not enough?
12. Which non-functional requirements are most often important in interviews, and why?

## Practice

Integration tasks: [`01-fundamentals-tasks.md`](01-fundamentals-tasks.md).

The module was closed on legacy tasks; integration tasks were added for review and a unified format.

## Additional tasks for review

> Useful block tasks from an earlier version of the module. Optional for closing; can be used for review.

### 1. Availability vs reliability

Classify each case: is it about availability, reliability, durability, or several properties?

1. The service responds `200 OK`, but returns data that is an hour old.
2. An instance crashes once an hour but restarts in 2 seconds, and the balancer routes traffic away.
3. After a disk failure, the last 10 minutes of writes were lost.
4. The service is unavailable for 2 hours, but no data is lost.
5. An AWS spot instance is reclaimed 5 minutes after launch.

### 2. SLA, SLO, SLI

For a meeting room booking API:

1. Come up with one SLI.
2. Come up with an SLO for that SLI.
3. Come up with an SLA for the customer.
4. Calculate the error budget over 30 days for a 99.9% SLO.
5. What should you do if the budget is exhausted?

### 3. Percentiles

1. What does `p99 = 300 ms` mean?
2. A page makes 50 downstream calls. Each has 1% slow requests. What is the probability that at least one call is slow?
3. Why can average latency look great while users suffer?
4. What do you optimize first: p50 or p99? Why?

### 4. QPS and capacity

Given:

- 5M DAU;
- 12 requests per user per day;
- peak factor 3;
- one server handles 500 RPS;
- target utilization is 50%.

Calculate:

1. Average QPS.
2. Peak QPS.
3. How many servers are needed.
4. What changes if the peak factor becomes 10.

### 5. Storage and bandwidth

A notes service:

- 2M users;
- 3 notes per week per user;
- average note size is 20 KB;
- replication factor is 3;
- retention is 1 year;
- 10% of notes have a 2 MB image (without replication).

Calculate:

1. The annual volume of text notes with replication.
2. The annual volume of images.
3. Outgoing traffic per day if each note is read 2 times.

### 6. Scaling

There are three services:

1. A stateless HTTP API.
2. A service with sessions in local memory.
3. PostgreSQL.

For each, answer:

- vertical or horizontal scaling;
- what must change to make horizontal scaling possible;
- where the bottleneck will be.

### 7. Load balancing algorithms

Choose an algorithm and explain why:

1. Five identical servers, short requests.
2. Servers of different capacity.
3. Long-lived WebSocket connections.
4. Video streaming.
5. One client must always reach the same instance.

### 8. L4 vs L7

Choose an L4 balancer or L7:

1. Proxying TCP connections to PostgreSQL.
2. Routing `/api/v1/*` to one service and `/admin/*` to another.
3. TLS termination and cookie inspection.
4. WebSocket passthrough.
5. Load balancing UDP traffic.

### 9. DNS and geoDNS

1. A user in Europe got an IP from the US region from DNS. What happens?
2. DNS TTL is 300 seconds. The region goes down. Why do some users keep going to the dead region?
3. How do you mitigate this problem?
4. Why is DNS not an ideal health check?

### 10. Forward vs reverse proxy

Identify the proxy type:

1. A corporate proxy for employees accessing the internet.
2. A CDN in front of a website.
3. An API Gateway in front of microservices.
4. A proxy for a service's outgoing requests to an external API.
5. Nginx in front of an application that terminates TLS.

### 11. Rewrite the NFR

Make the requirements measurable: add a metric, target, window, and conditions.

1. "The system must be highly available."
2. "The response must be fast."
3. "The system must scale."
4. "Data must not be lost."
5. "Everything must be secure."

### 12. Trade-offs (within module 1)

Choose and explain:

1. What is more expensive: 99.9% or 99.99% availability? Give two cost examples.
2. Latency vs throughput: an example where throughput matters more, and an example where latency matters more.
3. Vertical vs horizontal scaling: two pros and two cons each.
4. Reliability vs cost: where can you save, and where can you not.
5. Where can you sacrifice latency for throughput?

Questions about consistency/ACID belong to modules 3–4; we are not covering them now.

### 13. Component failure

What happens and what should you do:

1. Redis, used only as a cache, goes down.
2. Redis, which stores sessions, goes down.
3. One of three stateless servers behind a balancer goes down.
4. The DNS provider goes down.
5. One of two balancers goes down.
6. An entire availability zone goes down.

PostgreSQL primary and replication belong to modules 3–4; we are not covering them now.

### 14. A 10-minute mini-interview

You are asked to design a URL shortener service.

Answer only:

1. 3 functional requirements.
2. 3 non-functional requirements with numbers.
3. Average and peak QPS with 1M DAU and 5 links per day.
4. Where to store links.
5. The main bottleneck.

Do not design anything else.

## Readiness criteria

- [x] I can formulate requirements for an unfamiliar system in 5 minutes.
- [x] I can estimate QPS, storage, and bandwidth in my head without a calculator.
- [x] I can explain the L4/L7 difference and choose a balancer for a task.
- [x] I understand which system properties we improve and what we pay for them.
