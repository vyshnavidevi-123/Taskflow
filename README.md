# TaskFlow — Full-Stack Task Management App

A task management web app built with **Next.js 14 (App Router)**, **TypeScript**, and **PostgreSQL** (via **Prisma ORM**). Supports creating, filtering, updating, and deleting tasks with categories, priority levels, due dates, and a live dashboard summary.

## Features

- Create, update, and delete tasks via a REST API built on Next.js Route Handlers
- Filter tasks by status (To Do / In Progress / Done) and priority
- Dashboard stats card showing task counts at a glance
- Optimistic UI updates for instant feedback on status changes
- Type-safe end to end with shared TypeScript interfaces between API and UI
- Relational schema managed with Prisma migrations against PostgreSQL

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Styling | Tailwind CSS |

## Getting Started

### 1. Prerequisites
- Node.js 18.17+
- A PostgreSQL database (local install, Docker, or a hosted service like Supabase/Neon/Railway)

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
# then edit .env and set DATABASE_URL to your PostgreSQL connection string
```

### 4. Run database migrations
```bash
npx prisma migrate dev --name init
```

### 5. Start the dev server
```bash
npm run dev
```
Visit `http://localhost:3000`.

## Project Structure

```
taskflow/
├── prisma/
│   └── schema.prisma        # Task model + enums (Priority, Status)
├── src/
│   ├── app/
│   │   ├── api/tasks/       # REST API route handlers (GET, POST, PUT, DELETE)
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Dashboard page (client component)
│   │   └── globals.css
│   ├── components/          # TaskForm, TaskCard, DashboardStats
│   ├── lib/prisma.ts         # Prisma client singleton
│   └── types/task.ts        # Shared TypeScript types
└── README.md
```

## API Reference

| Method | Route | Description |
|---|---|---|
| GET | `/api/tasks` | List tasks (optional `?status=` and `?priority=` filters) |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Fetch a single task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Notes on Development Workflow

This project was scaffolded and iterated on with the help of an AI-assisted coding tool (Claude Code) for boilerplate generation and refactoring, with all logic reviewed and understood before committing.

## Possible Next Steps

- Add user authentication so tasks are scoped per user
- Add unit tests for API routes (Vitest/Jest)
- Deploy to Vercel with a hosted Postgres instance (Neon/Supabase)
