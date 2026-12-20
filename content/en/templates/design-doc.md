# Design doc template

> Copy to `designs/<system>.md` and fill in as you design.
> Empty sections are an honest list of open questions, not a failure.

## Metadata

| Field | Value |
|---|---|
| System |  |
| Date |  |
| Author |  |
| Status | draft / review / done |
| Related modules |  |

## 1. Problem and goals

- What problem are we solving?
- Who are the users?
- What do we consider success?

## 2. Requirements

### Functional

- [ ] 
- [ ] 
- [ ] 

### Non-functional

| Property | Target | Comment |
|---|---|---|
| Latency p99 |  |  |
| Availability |  |  |
| Consistency |  |  |
| Durability |  |  |
| Scale |  |  |
| Security / compliance |  |  |

### Out of scope

- 

## 3. Load estimation

| Parameter | Calculation | Value |
|---|---|---|
| DAU |  |  |
| Actions per user |  |  |
| Average QPS |  |  |
| Peak QPS |  |  |
| Data volume/year |  |  |
| Outbound traffic |  |  |
| Cache size |  |  |
| Number of servers |  |  |

Assumptions:

- 

## 4. API

| Method | Path | Purpose | Input | Output |
|---|---|---|---|---|
|  |  |  |  |  |

Errors, pagination, idempotency, versioning:

- 

## 5. Data model

### Entities

| Entity | Fields | Key | Indexes |
|---|---|---|---|
|  |  |  |  |

### Storage choices

| Data | Storage | Why |
|---|---|---|
|  |  |  |

### Sharding and replication

- Shard key:
- Number of shards:
- Replication:
- Resharding:

## 6. Architecture

### Context (C4 level 1)

```
[Who] → [System] → [External systems]
```

### Containers (C4 level 2)

```
Client → CDN → LB → API → Services → Cache / DB / Queue → Workers
```

| Component | Responsibility | Technology | Failure → what we do |
|---|---|---|---|
|  |  |  |  |

### Flows

1. 
2. 
3. 

## 7. Deep dive

### Topic 1

- Options:
- Choice:
- Why:
- What breaks:

### Topic 2

- Options:
- Choice:
- Why:
- What breaks:

## 8. Failures and degradation

| Scenario | Behavior | Recovery |
|---|---|---|
| DB failure |  |  |
| Cache failure |  |  |
| Queue failure |  |  |
| Data center failure |  |  |
| Overload |  |  |

## 9. Observability

- Metrics:
- Logs:
- Traces:
- Alerts:

## 10. Alternatives

| Solution | Pros | Cons | Why not chosen |
|---|---|---|---|
|  |  |  |  |

## 11. Open questions

- [ ] 
- [ ] 

## 12. Summary

- Main bottleneck:
- What we would do with 10× growth:
- What we learned:
