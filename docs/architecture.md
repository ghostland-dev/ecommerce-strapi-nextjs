# Architecture

```mermaid
flowchart LR
    B[Browser] -->|pages| N[Next.js 14<br/>App Router]
    B -->|/api/recettes| R[Next.js API routes]
    R -->|Bearer STRAPI_TOKEN| S[Strapi 4 REST API]
    N -->|NextAuth| A[/api/auth/*]
    A -->|credentials| S
    A -->|OAuth| O[GitHub, Google, Discord]
    S --> D[(SQLite / MySQL / PostgreSQL)]
```

## Data flow

1. Pages such as `/recettes` are React client components.
2. They call `src/lib/api.ts`, which requests the app's own routes: `/api/recettes` and `/api/recettes/:id`.
3. Those routes run on the server and call Strapi through `src/db/fetchData.ts` with the `STRAPI_TOKEN` API token.
4. The token never reaches the browser. Only `STRAPI_API_HOST`, a public URL used to build image links, is exposed.

## Authentication

NextAuth (`src/libs/auth.ts`) uses JWT sessions and four providers:

- **Credentials**: email and password, checked by Strapi's `POST /api/auth/local`,
- **GitHub**, **Google** and **Discord** OAuth.

`src/middleware.ts` protects `/recettes` and `/profile`: unauthenticated visitors are redirected to the sign-in page.

## Frontend layout

| Path | Role |
|------|------|
| `src/app/` | Routes: home, `recettes`, `recettes/[id]`, `restaurants`, `profile`, `propos`, and API routes |
| `src/components/` | Header, sidebar, cards, slider, difficulty indicator, modals |
| `src/Layouts/` | Public and authenticated layouts |
| `src/db/fetchData.ts` | Server-side Strapi client |
| `src/lib/api.ts` | Browser-side client for the app's API routes |
| `src/libs/auth.ts` | NextAuth options |
