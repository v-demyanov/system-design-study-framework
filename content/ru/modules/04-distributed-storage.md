# Модуль 4. Распределённое хранение данных

**Статус:** ✅ готов · **Дней:** 2/2 · **Практика:** 5 интеграционных задач — 5/5

> Интеграционные задачи: [`04-distributed-storage-tasks.md`](04-distributed-storage-tasks.md).

## Блоки

| ID | Блок | Темы | Теория | Вопросы | Статус |
|---|---|---|---|---|---|
| M4.1 | Репликация | sync/async/semi, leader/follower, logical/physical, failover, split brain, lag | ✅ | ✅ 4/4 | ✅ |
| M4.2 | Партиционирование и шардирование | range/hash, shard key, consistent/rendezvous hashing, resharding, routing | ✅ | ✅ 4/4 | ✅ |
| M4.3 | CAP/PACELC, кворумы, консистентность | CAP, PACELC, R+W>N, strong/eventual, read-your-writes | ✅ | ✅ 4/4 | ✅ |
| M4.4 | CDN и CDC | push/pull CDN, TTL, invalidation, origin shield, log-based CDC | ✅ | ✅ 4/4 | ✅ |

## Цель

Понять, как данные живут на нескольких машинах: как копируются, как делятся, что происходит при отказе и в сетевом разделении, как доставлять данные близко к пользователю.

## Темы

### 1. Репликация

- [x] Синхронная / асинхронная / полусинхронная
- [x] Один ведущий / несколько ведущих / без ведущих (leaderless)
- [x] Логическая (statement-based SBR / row-based RBR) и физическая
- [x] Hot standby / warm standby
- [x] Фильтрация репликаций
- [x] Split brain
- [x] Failover, promotion, quorum
- [x] Replication lag и read-your-writes

### 2. Партиционирование

- [x] Вертикальное / горизонтальное
- [x] Range based / hash based / directory based
- [x] Горячие партиции и монотонные ключи

### 3. Шардирование

- [x] Перебалансировка, virtual buckets
- [x] Resharding: consistent hashing, rendezvous hashing
- [x] Роутинг: client-side / proxy / coordinator
- [x] Выбор шард-ключа
- [x] Распределённые запросы и fan-out
- [x] Бэкапы и восстановление

### 4. Теория распределённых систем

- [x] CAP-теорема: что на самом деле означает
- [x] PACELC: latency vs consistency
- [x] Кворумы: R + W > N
- [x] Консистентность: strong, eventual, read-your-writes, monotonic reads

### 5. Доставка данных

- [x] CDN: push vs pull, TTL, инвалидация, origin shield
- [x] CDC (Change Data Capture): log-based, Debezium, сценарии

## Опорные тезисы

- Репликация — про доступность, durability и чтение; шардирование — про объём и запись.
- Асинхронная репликация даёт низкую latency и риск потери данных; синхронная — наоборот.
- Split brain — два лидера считают себя главными. Лечится кворумом и fencing.
- Read-your-writes: после своей записи пользователь должен видеть её; иначе — читать с лидера или ждать lag.
- Шард-ключ определяет всё: равномерность, локальность, возможность запросов. Плохой ключ — горячий шард.
- Consistent hashing минимизирует перемещение данных при изменении числа узлов; virtual nodes выравнивают нагрузку.
- Resharding — самая болезненная операция; планировать заранее.
- CAP: при сетевом разделении выбираем согласованность или доступность. P — не «опция», а реальность.
- PACELC: даже без разделения есть выбор latency vs consistency.
- CDN — кэш на краю; инвалидация и TTL определяют свежесть.
- CDC читает журнал изменений и превращает его в поток событий, не нагружая основную БД.

## Вопросы по блокам

### M4.1 — Репликация

- [x] 1. Sync/async/semi-sync для платежей, ленты, аналитики, броней. Что выбираешь и чем платишь?
- [x] 2. Пользователь обновил профиль и сразу читает. Почему возможен stale и как гарантировать read-your-writes?
- [x] 3. Primary упал: шаги failover, promotion, split brain и как его предотвратить.
- [x] 4. Logical vs physical replication; SBR/RBR; replication lag.

### M4.2 — Партиционирование и шардирование

- [x] 1. Shard key для пользователей, сообщений, броней, платежей, логов. Где hot partition?
- [x] 2. Range vs hash partitioning: time-series, пользователи, мультитенантный SaaS.
- [x] 3. Consistent hashing vs rendezvous; virtual nodes; resharding с 4 на 8 шардов.
- [x] 4. Роутинг client/proxy/coordinator; распределённые запросы и fan-out.

### M4.3 — CAP/PACELC, кворумы, консистентность

- [x] 1. CP или AP для бронирования, ленты, платежей, просмотров? Что при partition?
- [x] 2. Что добавляет PACELC к CAP? Пример без partition.
- [x] 3. Кворум R+W>N: read-heavy, write-heavy, R+W<=N.
- [x] 4. Strong vs eventual vs read-your-writes vs monotonic reads.

### M4.4 — CDN и CDC

- [x] 1. Push vs pull CDN; TTL, инвалидация, origin shield.
- [x] 2. CDC vs dual write; как обновлять поисковый индекс.
- [x] 3. CDN для приватных документов и signed URLs.
- [x] 4. Multi-region чтение и запись.

## Вопросы для самопроверки (итоговый checkpoint, 16/16)

1. Чем репликация отличается от шардирования? Что решает каждая?
2. Синхронная vs асинхронная репликация: как выбирать? Что такое semi-sync?
3. Что такое split brain и как его предотвращают?
4. Как работает failover? Что такое promotion и почему это опасно?
5. Чем logical replication отличается от physical?
6. Что такое replication lag и как обеспечить read-your-writes?
7. Как выбрать шард-ключ для соцсети, для такси, для платежей?
8. Range vs hash партиционирование: плюсы, минусы, примеры.
9. Как работает consistent hashing? Зачем virtual nodes?
10. Какие есть стратегии роутинга запросов к шардам?
11. Как сделать resharding без простоя?
12. Что на самом деле утверждает CAP? Приведи CP и AP системы.
13. Что добавляет PACELC?
14. Как работают кворумы R + W > N?
15. Push vs pull CDN: когда что? Как инвалидировать контент?
16. Что такое CDC и зачем он нужен, если есть репликация?

## Практика

5 интеграционных задач: [`04-distributed-storage-tasks.md`](04-distributed-storage-tasks.md).

## Критерии готовности

- [x] Объясняю репликацию и шардирование без путаницы.
- [x] Выбираю шард-ключ и обосновываю равномерность и локальность.
- [x] Понимаю CAP/PACELC и не повторяю миф «выбери два из трёх».
- [x] Могу посчитать число шардов и хостов.
- [x] Проектирую CDN и CDC под задачу.
