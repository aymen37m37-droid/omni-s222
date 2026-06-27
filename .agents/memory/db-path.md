---
name: Database absolute path
description: Why DATABASE_URL must use an absolute path, not a relative one.
---

## Rule
Always set `DATABASE_URL=file:///home/runner/workspace/restaurant.db` (absolute) in the workflow command, never `file:./restaurant.db`.

**Why:** The api-server package runs with its working directory set to `artifacts/api-server/`. A relative path like `file:./restaurant.db` resolves to `artifacts/api-server/restaurant.db`, creating an empty database there instead of using the populated one at the workspace root.

**How to apply:** The "Backend API" workflow command must include `DATABASE_URL=file:///home/runner/workspace/restaurant.db` inline. The `drizzle.config.ts` push command (run from `lib/db`) also needs the absolute path.

## Schema push workaround
`drizzle-kit push` with `dialect: "turso"` fails its internal `@libsql/client` peer check even when the package is present. Workaround: create/recreate tables directly with SQL via `@libsql/client` node script run from the `lib/db` directory.
