---
name: SQLite driver choice
description: Why @libsql/client is used instead of better-sqlite3, and the setup pitfalls that follow.
---

## Rule
Use `@libsql/client` (via `drizzle-orm/libsql`) for the SQLite database driver. Do NOT attempt to use `better-sqlite3`.

**Why:** `better-sqlite3` requires `node-gyp` + Python to compile its native module. Neither is available in this Replit NixOS environment (nodejs-20 module only). The prebuild-install step fails with "No prebuilt binaries found" for node v20.20.0 on linux-x64.

**How to apply:**
- `lib/db/src/index.ts` must import from `drizzle-orm/libsql` and use `createClient({ url: DATABASE_URL })`.
- `lib/db/drizzle.config.ts` should use `dialect: "turso"` (libsql dialect).
- All schema files must use `drizzle-orm/sqlite-core` (`sqliteTable`, `integer`, `text`, `numeric`, etc.). Never mix `pg-core` tables with sqlite dialect — they cause type errors and are silently ignored by drizzle-kit.
- `DATABASE_URL` format for local SQLite: `file:./restaurant.db` (relative, passed inline in workflow command) or `file:///absolute/path`.

## drizzle-kit push limitation
`drizzle-kit push` with `dialect: "turso"` fails to resolve `@libsql/client` via its own internal `require.resolve` even when the package is present in node_modules. **Workaround:** create tables manually via SQL using `@libsql/client` directly (run from `lib/db` directory so the package resolves correctly).

## Esbuild externals
`libsql` (the native wrapper inside @libsql/client) must be in the `external` list in `artifacts/api-server/build.mjs`. `@libsql/client` itself should be bundled (NOT externalized) so it is available inside the dist bundle.

`libsql` and `@libsql/client` must also be direct dependencies of `@workspace/api-server` (not just `@workspace/db`), because the externalized `libsql` needs to resolve from the api-server's node_modules tree at runtime.
