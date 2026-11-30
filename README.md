# SafeStride

Community Safety Intelligence and Route Simulation Platform.

## Project Structure

- `client/` — React + TypeScript + Vite + Tailwind CSS frontend
- `server/` — Node.js + Express + TypeScript + Prisma backend
- `shared/` — Shared TypeScript types and enums (`UserRole`, `ReportStatus`, `SeverityLevel`)
- `docker-compose.yml` — Local PostgreSQL + PostGIS database service

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended) and npm
- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (required to run PostgreSQL with PostGIS locally)

## Setup Instructions

1. **Create your local `.env` file**
   Copy `.env.example` to `.env` in the root folder and fill in your local values (database user, password, database name, `DATABASE_URL`, and `SESSION_SECRET`). Never commit `.env`.

2. **Install dependencies**
   From the root `SafeStride/` folder, run:
   ```bash
   npm install
   ```

3. **Build shared types**
   ```bash
   npm run build --workspace=shared
   ```

4. **Start PostgreSQL + PostGIS (Docker)**
   Make sure Docker Desktop is running, then run:
   ```bash
   docker compose up -d
   ```
   > Note: Prisma migrations are intentionally paused until the shared database schema is reviewed and agreed upon.

5. **Run frontend and backend in development**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:5173
   - Backend health check: http://localhost:5000/api/health
