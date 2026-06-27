# نظام إدارة المطعم — Restaurant ERP + POS

A full-featured restaurant management system with POS, kitchen display, table management, inventory, employees, and reporting.

## Architecture

- **Frontend**: React + Vite (`artifacts/restaurant-pos/`) — runs on port 5000
- **Backend**: Node.js + Express (`artifacts/api-server/`) — runs on port 3000
- **Database**: SQLite via `@libsql/client` + Drizzle ORM (`lib/db/`)
- **Shared libs**: `lib/api-client-react`, `lib/api-spec`, `lib/api-zod`

## Workflows

- **Backend API** — `PORT=3000 DATABASE_URL=file:///home/runner/workspace/restaurant.db pnpm --filter @workspace/api-server run dev`
- **Start application** — `PORT=5000 BASE_PATH=/ pnpm --filter @workspace/restaurant-pos run dev`

The Vite dev server proxies `/api` requests to `http://localhost:3000`.

## Database

SQLite file at `/home/runner/workspace/restaurant.db`. Tables are created via a manual SQL script (drizzle-kit push is not available in this environment — see notes below).

To recreate tables if the DB is lost, run the SQL creation script from `lib/db` directory using `@libsql/client`.

## Key Notes

- `better-sqlite3` **cannot** be used here — it requires Python/node-gyp to compile. Use `@libsql/client` (drizzle-orm/libsql) instead.
- `DATABASE_URL` must be an **absolute** path: `file:///home/runner/workspace/restaurant.db`
- All schema files must use `drizzle-orm/sqlite-core` (not pg-core).
- `libsql` must be in the esbuild externals list AND as a direct dependency of `@workspace/api-server`.

## User Preferences

- Language: Arabic UI, mixed Arabic/English codebase comments
