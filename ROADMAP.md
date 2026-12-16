# Roadmap

Your next steps, in order. Details for each phase are in [the learning plan](url-shortener-learning-and-implementation-plan.md).

**Rules**

- Automated testing is left out by choice, even where the learning plan mentions it.
- Do one step at a time. Commit after each one.
- You write the code. Ask for a review or an explanation when stuck.
- A step is finished only when its "Done when" is true.
- Time estimates are rough and include learning.

## Where you are (16 Dec 2026)

| Plan phase | Status |
| --- | --- |
| 0 Setup | Mostly done. Typecheck fails. |
| 1 Backend foundation | Mostly done. |
| 2 Database | Done for `urls`. |
| 3 Core shortener | Create and redirect written. List, details, update and delete are missing. |
| 4 to 14 | Not started. |

---

## Stage 1: Fix what is broken (about 1 evening)

- [ ] **1.1 Make `npm run typecheck` pass**
  - `src/middleware/errorHandler.ts` imports `AppError.js`, but the file is `appError.ts`. Fix the casing in all imports, or rename the file.
  - `src/modules/urls/urls.repository.ts`: `result.rows` does not type-check. Find out what type `db.execute` returns.
  - Learn: case-sensitive file systems, TypeScript types from libraries.
  - Done when: `npm run typecheck` prints no errors.
- [ ] **1.2 Make `npm run lint` show no errors**
  - Remove the unused import in `encodeShortCode.ts`.
  - `decodeShortCode.ts` has no `export`. Nothing uses it, so delete it, or export it if you want to keep it.
  - Replace `console.*` with your Pino `logger` in `server.ts` and `app.ts`.
  - Done when: `npm run lint` shows 0 errors.
- [ ] **1.3 Allow only `http` and `https` URLs**
  - Today `javascript:alert(1)`, `data:` and `ftp:` URLs are all accepted. This is a security hole.
  - Also reject URLs longer than 2048 characters. The database column has that limit.
  - Learn: input validation, unsafe redirects.
  - Done when: those inputs return 400.
- [ ] **1.4 Return 400, not 500, for broken JSON**
  - Send `{"originalUrl":` to the create endpoint and look at the response.
  - Learn: how Express passes parser errors to your error handler.

## Stage 2: Finish the core product (about 1 week)

- [ ] **2.1 Match the API in the plan:** `POST /api/urls` and `GET /:shortCode`. Today they are `/urls` and `/urls/:shortcode`.
  - Watch out: `/:shortCode` at the root can capture `/health`. Route order matters.
- [ ] **2.2 Add a 404 handler** for unknown routes.
- [ ] **2.3 Return the full short URL** in the create response. Add a `BASE_URL` environment variable.
- [ ] **2.4 Add `expires_at` and `is_active`.** Expired or inactive links return 410. New migration.
  - Also make your timestamps time-zone aware.
- [ ] **2.5 Add list, details, update and delete.** Deactivate instead of deleting, and never reuse a code. Add pagination to the list.
- [ ] **2.6 Write a README** with the commands to run the project.
  - Done when: you have called each endpoint with good input and with bad input, and the responses are correct.

## Stage 3: Review the structure (1 to 2 evenings)

- [ ] **3.1 Decide: one `urls` module, or `url-creation` and `url-redirection`?**
  - Your plan says two. Your last commit uses one.
  - Recommendation: keep one until Stage 4, then split if the redirect code has grown.
- [ ] **3.2 Write your first decision record:** `docs/decisions/001-sequence-and-base62-ids.md`. Include the trade-off that codes are guessable.

## Later stages

Do these in order. Break a stage into small steps only when you reach it.

| Stage | Build | Main lesson | Plan phase |
| --- | --- | --- | --- |
| 4 | Redis cache. Measure redirect speed first. | Cache invalidation | 5 |
| 5 | Click analytics, synchronous | Event modelling | 6 |
| 6 | RabbitMQ and a worker | Retries, idempotency | 7 |
| 7 | Accounts and link ownership | Authentication, authorization | 8 |
| 8 | Custom aliases, rate limits, security headers | Abuse prevention | 9 |
| 9 | React dashboard | Frontend and API integration | 10 |
| 10 | Index and query experiments | `EXPLAIN ANALYZE` | 11 |
| 11 | Metrics, dashboards, load and failure checks | Observability | 12, 13 (skip automated tests) |
| 12 | Final review | Production readiness | 14 |

Use [the review context](url-shortener-review-context.md) as a checklist at the end of stages 2, 4, 6 and 12. Skip its testing sections.
