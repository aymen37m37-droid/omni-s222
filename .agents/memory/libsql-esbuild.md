---
name: libsql esbuild externals
description: Correct esbuild external/dependency config for @libsql/client in the api-server bundle.
---

## Rule
In `artifacts/api-server/build.mjs`, add `"libsql"` to the `external` array. Do NOT add `"@libsql/client"` to externals.

**Why:** `@libsql/client` is a pure-JS wrapper that dynamically loads `libsql` (the native Rust/WASM addon). If `@libsql/client` is externalized, the dist bundle tries to import it at runtime from a path that has no `node_modules`. If `libsql` is bundled, esbuild can't handle the dynamic native binary loading.

The correct split: bundle `@libsql/client` (JS only), externalize `libsql` (native addon).

**How to apply:**
- Add `"libsql"` to externals list in `build.mjs`.
- Also add `libsql` and `@libsql/client` as direct dependencies of `@workspace/api-server` (not just `@workspace/db`), so the externalized `libsql` resolves from api-server's node_modules tree at runtime.

## Version notes
- `@libsql/client` 0.15.x works with `drizzle-orm` 0.43.x using `drizzle-orm/libsql`.
- The native binary package is `@libsql/linux-x64-gnu` and must be present in api-server's node_modules.
