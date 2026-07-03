# EstateHub — Smart Real Estate Platform (Web)

Production-grade monorepo for **EstateHub** with:

- **Frontend**: React + Vite + TypeScript + Tailwind CSS + Zustand + React Query
- **Backend**: Express + TypeScript + Prisma + JWT + Socket.io
- **Database**: PostgreSQL (recommended via Docker)
- **Cache (optional)**: Redis (Docker)

## Repo structure

```
ESTATEHUB-WEB-APP/
├── client/                 # React app
├── server/                 # Express API + Socket.io + Prisma
├── shared/                 # Shared TS types/enums/constants
├── docker-compose.yml      # Postgres + Redis
├── .env.example            # Environment variable template
├── package.json            # npm workspaces
└── package-lock.json
```

## Prerequisites

- Node.js **18+**
- npm **9+**
- (Recommended) **Docker Desktop** for PostgreSQL + Redis

## Environment variables

1) Copy the template:

```bash
copy .env.example server\.env
copy .env.example client\.env
```

2) Ensure these are correct:

**server/.env**

- `PORT=5000`
- `DATABASE_URL="postgresql://estateuser:estatepassword@localhost:5432/estatehub?schema=public"`
- `JWT_SECRET="..."`
- `CLIENT_URL="http://localhost:5173"`
- `REDIS_URL="redis://localhost:6379"` (optional)

**client/.env**

- `VITE_API_URL="http://localhost:5000"`
- `VITE_SOCKET_URL="http://localhost:5000"`

## Run locally (recommended: Docker DB)

### 1) Start Postgres + Redis

From the repo root:

```bash
docker compose up -d
```

If you don’t have `docker` available, you can run PostgreSQL manually, but you must still provide a valid `DATABASE_URL`.

### 2) Install dependencies

```bash
npm install
```

### 3) Setup database schema + seed

```bash
npm run db:setup
```

If you want to run these individually:

```bash
npm run db:push
npm run db:seed
```

### 4) Run backend + frontend

Run both together:

```bash
npm run dev
```

Or separately (two terminals):

```bash
npm run dev:server
```

```bash
npm run dev:client
```

## URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

## Seed accounts (development)

Password for all seeded users: `password123`

- **Admin**: `admin@estatehub.com`
- **Agent**: `agent@estatehub.com`
- **Owner**: `owner@estatehub.com`
- **Buyer**: `buyer@estatehub.com`

## Useful scripts

From repo root:

- `npm run dev` — run server + client
- `npm run build` — build shared + server + client
- `npm run db:setup` — push schema + seed
- `npm run db:push` — push schema
- `npm run db:seed` — seed data

## Troubleshooting

### Port 5000 already in use

Backend uses port `5000` by default. On Windows:

```bash
netstat -ano | findstr :5000
taskkill /PID <pid> /F
```

Or change `PORT` in `server/.env`.

