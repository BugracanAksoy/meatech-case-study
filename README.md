# Task Manager Case Study for MeaTech (JWT + React/Express/Prisma)

Here is task manager case study project where each user registers/logs in and manages their own tasks developed by Buğracan Aksoy.

## Tech Stack
**Frontend:** React (Vite + TypeScript), TailwindCSS, Redux Toolkit, React Router, Axios, React Hook Form + Zod  
**Backend:** Node.js + Express (TypeScript), Prisma ORM, PostgreSQL, JWT

## Features
- Register/Login (bcrypt-hashed passwords) → JWT issued on login
- Token stored in Redux + `localStorage`
- Task CRUD (title, optional description, status: `PENDING | COMPLETED`)
- Per-user isolation (queries scoped by JWT `sub` via auth middleware)
- Validation on both client (Zod) and server (Zod)

## Repository Layout
```
backend/
frontend/
```

---

## Prerequisites
- Node 18+
- A running PostgreSQL instance (local or cloud)

---

## Backend — Run Locally

1) **Configure environment**
```bash
cd backend
```

**`backend/.env` keys**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskdb?schema=public"
JWT_SECRET="change_me"
JWT_EXPIRES_IN="1h"
PORT=4000
FRONTEND_URL="http://localhost:5173"
```

2) **Install, migrate, run**
```bash
npm install
npx prisma migrate dev --name init
npm run dev   # http://localhost:4000  (health: /health)
```

---

## Frontend — Run Locally

1) **Configure environment**
```bash
cd frontend
```

2) **Install & start**
```bash
npm install
npm run dev   # http://localhost:5173
```

---

## API (Quick Reference)

**Auth**
- `POST /api/auth/register` → `{ id, username }`
- `POST /api/auth/login` → `{ token }`  
  Use header: `Authorization: Bearer <token>`

**Tasks** _(JWT required)_
- `GET    /api/tasks`               → list current user’s tasks
- `POST   /api/tasks`               → create `{ title, description?, status? }`
- `PUT    /api/tasks/:id`           → update any subset of fields
- `DELETE /api/tasks/:id`           → delete

