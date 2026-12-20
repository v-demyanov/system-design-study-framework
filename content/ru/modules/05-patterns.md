# Модуль 5. Паттерны и приёмы проектирования

**Статус:** ✅ готов · **Дней:** 2/2 · **Практика:** 5 интеграционных задач — 5/5

> Интеграционные задачи: [`05-patterns-tasks.md`](05-patterns-tasks.md).

## Блоки

| ID | Блок | Темы | Теория | Вопросы | Статус |
|---|---|---|---|---|---|
| M5.1 | Архитектура и деплой | monolith/SOA/MSA, modular monolith, rolling/blue-green/canary, feature toggles | ✅ | ✅ 4/4 | ✅ |
| M5.2 | EDA, консенсус, распределённые транзакции | event notification/state transfer/collaboration, outbox, consensus, 2PC/3PC/SAGA | ✅ | ✅ 4/4 | ✅ |
| M5.3 | Асинхронность и отказоустойчивость | pub-sub, DLQ, rate limiting, retries, circuit breaker, bulkhead, degradation | ✅ | ✅ 4/4 | ✅ |

## Цель

Собрать разрозненные компоненты в архитектуру: выбрать стиль, организовать взаимодействие сервисов, обеспечить согласованность и устойчивость к отказам.

## Темы

### 1. Архитектура информационных систем

- [x] Файл-сервер / клиент-сервер / P2P
- [x] Монолит / SOA / микросервисы (MSA)
- [x] Модульный монолит и когда он лучше микросервисов

### 2. Паттерны развертывания

- [x] Rolling
- [x] Blue-green
- [x] Канареечный
- [x] Feature toggles

### 3. Событийно-ориентированная архитектура

- [x] Event notification / state transfer / event collaboration
- [x] Choreography vs orchestration
- [x] Outbox / inbox, идемпотентные потребители
- [x] Эволюция схемы событий

### 4. Консенсус и распределённые транзакции

- [x] Выбор лидера (Raft/Paxos — на уровне идей)
- [x] Кворумы
- [x] Распределённая блокировка, lease, fencing token
- [x] 2PC / 3PC
- [x] SAGA: хореография и оркестрация, компенсации

### 5. Асинхронные паттерны

- [x] Point-to-point / pub-sub / request-response
- [x] Отложенное выполнение задач
- [x] Dead letter queue
- [x] Приоритеты, delayed queue, scheduled jobs

### 6. Паттерны отказоустойчивости

- [x] Fallback
- [x] Bulkheads
- [x] Backpressure
- [x] Self-healing
- [x] Rate limiting: token bucket, leaky bucket, sliding window
- [x] Retries с exponential backoff и jitter
- [x] Feature toggles
- [x] Circuit breaker
- [x] Graceful degradation
- [x] Timeouts, load shedding, health checks

## Опорные тезисы

- Монолит — не ругательство. Микросервисы решают организационную проблему, а не только техническую.
- Любой распределённый вызов может зависнуть: timeout обязателен.
- Ретраи без backoff и jitter усиливают перегрузку. Ретраи без идемпотентности ломают данные.
- Circuit breaker защищает от каскадного отказа: перестаём звать сломанный сервис.
- Bulkhead изолирует ресурсы: один медленный сценарий не съедает все потоки.
- Backpressure — сигнал «медленнее»; без него очередь растёт до OOM.
- Graceful degradation: лучше отдать кэш/урезанный ответ, чем 500.
- SAGA — последовательность локальных транзакций с компенсациями; не даёт атомарности в классическом смысле.
- 2PC блокирует ресурсы и плохо переживает падения координатора; 3PC не спасает от всех проблем.
- Outbox решает dual-write: пишем в БД и в очередь атомарно через одну транзакцию.
- Идемпотентность — фундамент надёжной асинхронности и ретраев.
- Rate limiting защищает от перегрузки и абьюза; алгоритм выбирают по burst-профилю.

## Вопросы по блокам

### M5.1 — Архитектура и деплой

- [x] 1. Монолит, модульный монолит или микросервисы для 5 человек / 10 команд / высокой нагрузки?
- [x] 2. Чем SOA отличается от микросервисов?
- [x] 3. Rolling / blue-green / canary: что выбрать для API, платежей, схемы БД, ML-сервиса?
- [x] 4. Зачем feature toggles и как откатывать деплой?

### M5.2 — EDA, консенсус, распределённые транзакции

- [x] 1. Event notification / state transfer / event collaboration: примеры.
- [x] 2. Choreography vs orchestration; как работает outbox и идемпотентный consumer?
- [x] 3. 2PC vs 3PC vs SAGA: компенсации, блокировки, координатор.
- [x] 4. Leader election, quorum, distributed lock, fencing token, split brain.

### M5.3 — Асинхронность и отказоустойчивость

- [x] 1. At-most/at-least/exactly-once: как сделать consumer идемпотентным?
- [x] 2. Rate limiting: token bucket, leaky bucket, sliding window.
- [x] 3. Circuit breaker, bulkhead, retry с backoff+jitter, timeout: что от чего защищает?
- [x] 4. Graceful degradation и load shedding для ленты, платежей, уведомлений.

## Вопросы для самопроверки (итоговый checkpoint, 15/15)

1. Когда выбирать монолит, модульный монолит, микросервисы?
2. Чем SOA отличается от микросервисов?
3. Rolling vs blue-green vs canary: плюсы, минусы, когда что.
4. Чем event notification отличается от event collaboration?
5. Choreography vs orchestration: как выбрать?
6. Как работает outbox и какую проблему решает?
7. Что такое идемпотентный потребитель и зачем он нужен?
8. Как выбрать лидера в распределённой системе? Что такое split brain?
9. Как устроена распределённая блокировка? Зачем fencing token?
10. Сравни 2PC, 3PC и SAGA.
11. Три алгоритма rate limiting и их поведение при burst.
12. Зачем retry нужен jitter? Что будет без него?
13. Circuit breaker vs bulkhead: что именно защищает каждый?
14. Что такое graceful degradation? Приведи пример для ленты и для платежей.
15. Как проектировать таймауты в цепочке вызовов?

## Практика

5 интеграционных задач: [`05-patterns-tasks.md`](05-patterns-tasks.md).

## Критерии готовности

- [x] Выбираю архитектурный стиль и объясняю trade-off.
- [x] Проектирую асинхронное взаимодействие с гарантиями и идемпотентностью.
- [x] Знаю, как обеспечить согласованность без распределённых транзакций.
- [x] Применяю паттерны отказоустойчивости по месту, а не «на всякий случай».
- [x] Могу защитить архитектуру перед интервьюером.
