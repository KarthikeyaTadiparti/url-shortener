# Pending

Work put off for later.

- [ ] **Replace `console.*` with the Pino `logger`** (rest of step 1.2, about 10 minutes)
  - Files: `backend/src/server.ts` and `backend/src/app.ts`.
  - Use `logger.info(...)` or `logger.error({ err: error }, "...")`.
  - Leave the two `console.error` calls in `backend/src/config/env.ts`. The logger imports `env`, so it is not available there.
- [ ] **Allow only `http` and `https` URLs** (step 1.3, about 30 minutes)
  - Until then, `javascript:`, `data:` and `ftp:` URLs are accepted.
  - File: `backend/src/modules/urls/urls.validation.ts`.
  - Look up the `protocol` option of `z.url()` in the Zod docs.
  - Limit `originalUrl` to 2048 characters.
  - Done when: `javascript:alert(1)` sent to `POST /api/urls` returns 400.
