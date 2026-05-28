# Service Desk — Корпоративный портал (MVP scaffold)

Этот репозиторий — базовый каркас корпоративной веб‑платформы:

- **Frontend**: Next.js (React) + Tailwind + shadcn/ui (заготовка структуры)
- **Backend**: NestJS (REST + WebSocket) — модули Auth/JWT+RBAC, Tickets, Approval, Reports(Excel)
- **DB**: PostgreSQL (SQL‑схема в `db/schema.sql`)
- **Infra**: Docker Compose (Postgres/Redis/MinIO)

## 1) Структура проекта

```text
service-desk-portal/
  backend/                    # NestJS API
    src/
      app.module.ts
      main.ts
      common/
        decorators/roles.decorator.ts
        guards/jwt-auth.guard.ts
        guards/roles.guard.ts
      auth/
        auth.controller.ts
        auth.module.ts
        auth.service.ts
        dto/
          login.dto.ts
          refresh.dto.ts
        strategies/jwt.strategy.ts
      tickets/
        tickets.controller.ts
        tickets.module.ts
        tickets.service.ts
        dto/
          create-ticket.dto.ts
          update-status.dto.ts
      approvals/
        approvals.controller.ts
        approvals.module.ts
        approvals.service.ts
        dto/
          approve.dto.ts
          reject.dto.ts
      reports/
        reports.controller.ts
        reports.module.ts
        reports.service.ts
  frontend/                   # Next.js (заготовка)
    src/
      app/
      components/
      lib/
  db/
    schema.sql                # PostgreSQL DDL (таблицы/enum/индексы)
  infra/
    docker-compose.yml
```

## 2) Основные REST API эндпоинты (черновик)

### Auth
- `POST /auth/login` — выдача access/refresh
- `POST /auth/refresh` — обновление access по refresh
- `POST /auth/logout` — инвалидация refresh (при хранении в БД/Redis)
- `GET /auth/me` — профиль текущего пользователя

### Tickets
- `POST /tickets` — создать заявку (Оператор/HR/Бухгалтер/Руководитель/Админ)
- `GET /tickets` — список + фильтры: `from/to`, `category`, `priority`, `status`, `creatorId`, `assigneeId`
- `GET /tickets/:id` — детально
- `PATCH /tickets/:id/status` — смена статуса по workflow
- `PATCH /tickets/:id/assign` — назначить исполнителя (Админ/Руководитель/Оператор для своих?)

### Approvals (для Руководителя)
- `POST /tickets/:id/approve` — согласовать текущий шаг
- `POST /tickets/:id/reject` — отклонить с причиной

### Reports (Excel)
- `GET /reports/excel/tickets?from=...&to=...` — выгрузка по заявкам (доступ по ролям)
- `GET /reports/excel/hr?from=...&to=...` — кадровые отчеты
- `GET /reports/excel/finance?from=...&to=...` — финансовые отчеты

## 3) Workflow статусов заявок

`NEW -> ACCEPTED -> IN_PROGRESS -> PENDING -> (CLOSED | REJECTED)`

> В `tickets.service.ts` заложена точка расширения для валидации переходов и автормаршрутизации (назначение исполнителя/шаблоны согласования).

