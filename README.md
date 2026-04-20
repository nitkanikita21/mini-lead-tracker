# Artic Web

Lead Management System з NestJS backend та Next.js frontend.

## Demo

- **Web**: https://artic-web.demo
- **API**: https://artic-api.demo
- **Swagger**: https://artic-api.demo/api/docs

## Як запустити локально

### Backend + Frontend (без Docker)

```bash
# PostgreSQL має бути встановлено локально

# Backend
cd apps/backend
pnpm install
pnpm dev

# Frontend (в новому терміналі)
cd apps/web
pnpm install
pnpm dev
```

### Через Docker

```bash
docker compose up --build
```

## Змінні оточення

### apps/backend/.env.example

```env
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/artic
```

| Ключ | Опис |
|------|------|
| `PORT` | Порт для NestJS сервера |
| `DATABASE_URL` | PostgreSQL connection string |

### apps/web/.env.example

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

| Ключ | Опис |
|------|------|
| `NEXT_PUBLIC_API_URL` | URL backend API |

## Як перевірити API

### Отримати список Lead

```bash
curl http://localhost:3001/api/leads
```

### Створити Lead

```bash
curl -X POST http://localhost:3001/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "company": "Acme Inc"}'
```

### Додати коментар до Lead

```bash
curl -X POST http://localhost:3001/api/comments \
  -H "Content-Type: application/json" \
  -d '{"leadId": "lead-id", "text": "Great lead!"}'
```

### Swagger документація

http://localhost:3001/api/docs

## Build та запуск в prod-режимі

### Backend

```bash
cd apps/backend
pnpm install
pnpm build
pnpm start
```

### Frontend

```bash
cd apps/web
pnpm install
pnpm build
pnpm start
```

### Через Docker

```bash
docker build -t artic-backend ./apps/backend
docker run -p 3001:3001 -e DATABASE_URL=... artic-backend

docker build -t artic-web ./apps/web
docker run -p 3000:3000 artic-web
```