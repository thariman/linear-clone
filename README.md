# Linear Clone - MCP Workshop

A working Linear-style issue tracker built with React, TypeScript, Express, and PostgreSQL. Designed as part of the MCP Dev Summit NYC 2026 workshop.

## System Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend   │────▶│   Backend    │────▶│  PostgreSQL  │
│  React/Vite  │     │  Express/TS  │     │   Database   │
│  Port 5173   │     │  Port 3001   │     │  Port 5432   │
└─────────────┘     └─────────────┘     └─────────────┘
```

- **Frontend**: React 18 with TypeScript, Vite dev server, React Router for navigation
- **Backend**: Express.js with TypeScript, RESTful API, `pg` library for PostgreSQL
- **Database**: PostgreSQL 16, initialized with seed data via `db/init.sql`
- **Proxy**: Vite proxies `/api/*` requests to the backend for seamless dev experience

## Features

- Full CRUD operations for issues (create, read, update, delete)
- Team view with issue list grouped by status
- Tab filtering (All Issues, Active, Backlog)
- Issue detail view with inline editing for title and description
- Custom dropdown menus for status and priority
- Create issue modal with status/priority selection
- Dark theme matching Linear's design language
- Auto-incrementing issue identifiers (MCP-1, MCP-2, ...)

## Quick Start

```bash
docker compose up -d
```

The app will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Database**: localhost:5432

## Running Multiple Dev Containers

To run multiple instances simultaneously without port conflicts, override the port environment variables:

**Instance 1** (default):
```bash
docker compose up -d
# Frontend: 5173, Backend: 3001, DB: 5432
```

**Instance 2**:
```bash
FRONTEND_PORT=5174 BACKEND_PORT=3002 DB_PORT=5433 docker compose -p instance2 up -d
# Frontend: 5174, Backend: 3002, DB: 5433
```

**Instance 3**:
```bash
FRONTEND_PORT=5175 BACKEND_PORT=3003 DB_PORT=5434 docker compose -p instance3 up -d
# Frontend: 5175, Backend: 3003, DB: 5434
```

The `-p` flag sets a unique project name to avoid container name collisions. Each instance gets its own isolated database volume.

You can also create a `.env` file per instance:
```bash
cp .env.example .env
# Edit .env with your desired ports
```

## API Endpoints

| Method | Endpoint          | Description         |
|--------|-------------------|---------------------|
| GET    | /api/issues       | List all issues     |
| GET    | /api/issues/:id   | Get single issue    |
| POST   | /api/issues       | Create new issue    |
| PUT    | /api/issues/:id   | Update issue        |
| DELETE | /api/issues/:id   | Delete issue        |
| GET    | /api/health       | Health check        |

## Project Structure

```
├── docker-compose.yml      # Container orchestration
├── .env.example            # Environment variable template
├── frontend/
│   ├── Dockerfile
│   ├── src/
│   │   ├── App.tsx         # Main app with routing
│   │   ├── api.ts          # API client functions
│   │   ├── types.ts        # TypeScript interfaces
│   │   └── components/
│   │       ├── Sidebar.tsx          # Navigation sidebar
│   │       ├── IssueList.tsx        # Team view with filtering
│   │       ├── IssueDetail.tsx      # Issue detail with editing
│   │       ├── CreateIssueModal.tsx  # Create issue dialog
│   │       └── StatusIcon.tsx       # Status indicator icons
│   └── index.html
├── backend/
│   ├── Dockerfile
│   └── src/
│       ├── index.ts        # Express server setup
│       ├── db.ts           # PostgreSQL connection pool
│       └── routes/
│           └── issues.ts   # CRUD route handlers
└── db/
    └── init.sql            # Schema + seed data
```

## Development

The Docker setup mounts source directories as volumes, so changes to frontend and backend code are reflected immediately via hot reload.

To stop all containers:
```bash
docker compose down
```

To reset the database (clear all data and re-seed):
```bash
docker compose down -v
docker compose up -d
```
