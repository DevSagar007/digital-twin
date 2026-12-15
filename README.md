# Digital Twin Operations Dashboard

A Next.js application where engineers and administrators monitor testbeds, read device telemetry and report incidents. Built for the SmartAvatar case study.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in SESSION_SECRET, see the file
npm run dev     # http://localhost:3000
```

For a presentation, use the faster production build: `npm run build`, then `npm start`.

| Check | Command |
|---|---|
| Types | `npm run typecheck` |
| Lint | `npm run lint` |

## Demo accounts

| Account | Role | Sees | Can do |
|---|---|---|---|
| Lotte de Vries | Engineer | 3 testbeds | Report incidents |
| Daan Bakker | Engineer | 3 testbeds | Report incidents |
| Noor Visser | Administrator | All 6 testbeds | Also add and edit testbeds, and review incidents |

**Simulate failures** in the header breaks parts of the mock backend on purpose: telemetry down, incident service down, or "saved, but the reply is lost".

## Structure

New to the code? [docs/CODE_GUIDE.md](docs/CODE_GUIDE.md) shows where to start and follows two actions from click to data.

```
src/
  app/
    (app)/          Pages that need a session. Server Components that load the first data.
    api/            Mock backend as Route Handlers.
    login/          Mock sign-in.
  components/
    ui/             shadcn/ui primitives.
    shared/         Reusable parts: QueryState, FormField, StatusBadge, Notice, EmptyState.
    layout/         Header, sidebar and providers.
    auth/ dashboard/ testbeds/ incidents/
  hooks/            use-queries (read data), use-mutations (change data), telemetry, submitting an incident.
  services/         Axios client and one function per API call.
  state/            One React Context per topic: filters, unsent incident report, current user.
  lib/              Shared by browser and server.
    types.ts        Types of all data the API sends and receives.
    validation.ts   Rules for user input, used by the forms and by the API.
    permissions.ts  One table of what each role may do.
    freshness.ts    Decides whether a reading is live.
    queries.ts      TanStack Query: cache names, fetch functions and polling.
  server/           Server only. Never sent to the browser.
    session.ts      Signed cookie: who is signed in.
    data/           Data access layer: every read and write, with its access rules.
    mock/           Example data in memory. Replaced by the real backend.
      seed/         One file each for users, testbeds, devices and incidents.
docs/               Code guide, presentation guide, AI decision log.
```

## How data flows

```
Page (Server Component) -> src/server/data -> first data, already in the HTML
        |
        v  HydrationBoundary
TanStack Query cache <-> services (Axios) <-> /api
        |
        v
Client Components      Context + useReducer: filters, incident draft
```

- **Server Components** check the session and load the first data, so a page opens with content and not with a spinner.
- **Client Components** take over for polling, filters, forms and charts.
- **TanStack Query** owns everything that comes from the server. The dashboard and the lists read the same cache entries, so their numbers cannot disagree.
- **React Context with `useReducer`** owns only what the user creates in the browser. Server data is never copied into it.

## Decisions and alternatives

| Choice | Why | Alternative considered |
|---|---|---|
| TanStack Query | Polling, retries and keeping old data after a failed refresh are built in | SWR is smaller, but has less support for mutations |
| React Context + `useReducer` | Only filters and one draft are shared, so React itself is enough. Filters and draft have separate contexts, which limits re-renders | Redux Toolkit was used first and removed. Zustand or Redux pays off when more features share state |
| Filters in shared state | They stay set while moving between pages | URL parameters, better if users need to share filtered views |
| Browser forms with a small `useForm` hook | Three small forms. `FormData` reads the inputs and the hook keeps the error messages | React Hook Form was used first and removed. It pays off in long forms with steps or repeating rows |
| Own validation functions | Few and simple rules, no extra library, and the form and the API share them | Zod: also checks API responses at runtime. Better when there are many or nested forms |
| Polling every 5 s | Simple and works with any REST API | WebSocket or Server-Sent Events when updates must arrive faster |
| Cache Components off | Every page is personal and live, so there is little to share | Turn it on if public or slow-changing pages are added |
| Own signed cookie | Small and easy to explain for a mock | Auth.js or the company identity provider in production |

## Failure handling

| Situation | What happens |
|---|---|
| Telemetry API down | Old readings stay but turn grey, dashed and "last known", with their age. Testbeds, devices and incidents keep working. The app retries every 5 s |
| One device silent | Only that device is marked as not live, even when the API works |
| Incident not confirmed | The text stays in the form and in this tab. Retrying uses the same idempotency key |
| Reply lost after saving | The retry returns the existing incident. No duplicate |
| Text edited after a lost reply | The server answers 409. The user chooses to keep the first version or send a separate incident |
| First load fails | That section shows an error with "Try again". The rest of the page works |

Known limit: cached readings live in memory, so a full page reload during an outage loses them. The unsent report does survive a reload.

## Security

- The session cookie is signed, HTTP-only and SameSite. It holds only a user id; the role is looked up on the server for each request.
- Access rules run in `src/server/data/`, next to the data. Hidden buttons are not a security measure.
- All input is validated on the server with the rules in `src/lib/validation.ts`, and unknown fields are rejected. React escapes all text on output.
- `SESSION_SECRET` exists only on the server. Nothing secret uses the `NEXT_PUBLIC_` prefix.

## From mock to production

| Part | Now | Production |
|---|---|---|
| API responses | TypeScript types, not checked at runtime | Generate types from the OpenAPI specification, or check responses with Zod |
| Data | `src/server/mock/store.ts`, in memory, resets on restart | Replace the function bodies in `src/server/data/` with calls to the real API, using a server-side token, and delete `src/server/mock/` |
| Sign-in | Choose an account, no password | OpenID Connect with the identity provider. Replace `session.ts` |
| Permissions | Checked in this app | The backend must check them too |
| Idempotency | In-memory map | Unique database constraint on user and key |
| Failure simulator | On | `DEMO_CONTROLS=off` |
| Tests | None. Checked by hand in the browser | Unit tests for access rules, idempotency and freshness, and end-to-end tests (Playwright) |
| Operations | Checks are run by hand | CI workflow (lint, types, build, and tests once they exist), hosting, error tracking, rate limiting and a Content Security Policy |

The in-memory store needs one long-running Node.js process. Serverless hosting would give each instance its own data.

**Assumptions:** REST API with JSON, timestamps in UTC, roles as in the case study, one limit per metric.

**To confirm with the backend team:** Which identity provider? Does the incident API support idempotency keys, and for how long? Does telemetry include the time of measurement? Is streaming available? How many devices per testbed?
