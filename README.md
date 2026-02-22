Решение оставлено в минимально необходимом виде, без "production-hardening" и опциональных фич:

- Нет `refresh token` механики (только один access token с TTL 24h).
- Нет серверного logout endpoint и отзыва токенов (revocation/blacklist).
- Нет cookie-based auth (используется Bearer token в `Authorization`, на клиенте хранение в `localStorage`).
- Нет graceful/safe shutdown сценария (нет `app.enableShutdownHooks()`, обработки `SIGTERM/SIGINT`, PM2 `ready`/`wait_ready` handoff).
- Нет миграций БД (используется `synchronize: true` в TypeORM).
- Нет rate limiting / brute-force защиты для `/auth`.
- Нет WebSocket/SSE для live-обновлений (round list обновляется polling, таймер раунда считается на клиенте).
- Нет Redis/очередей/кэша.
- Нет пагинации для списка раундов.
- Нет automated tests (unit/integration/e2e) и CI-пайплайна.

## Быстрый запуск

### 1) Запустить backend

```bash
cd server
npm install
cp .env.example .env
npm run start:dev
```

Для production-сборки:

```bash
npm run build
npm run start:prod
```

### 3) Запустить frontend

```bash
cd client
npm install
npm run dev
```