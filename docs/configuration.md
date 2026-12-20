# Configuration

## Strapi (`server-strapi/.env`)

| Variable | Description |
|----------|-------------|
| `HOST`, `PORT` | Listen address, `0.0.0.0:1337` by default |
| `APP_KEYS` | Four comma-separated secrets used to sign cookies |
| `API_TOKEN_SALT` | Salt for API tokens |
| `ADMIN_JWT_SECRET` | Secret for admin panel sessions |
| `TRANSFER_TOKEN_SALT` | Salt for data-transfer tokens |
| `JWT_SECRET` | Secret for user JWTs (Users & Permissions plugin) |
| `DATABASE_CLIENT` | `sqlite` (default), `mysql` or `postgres` |
| `DATABASE_FILENAME` | SQLite file, `.tmp/data.db` by default |
| `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_SSL` | MySQL or PostgreSQL connection |

## Next.js (`frontend/.env.local`)

| Variable | Exposed to the browser | Description |
|----------|------------------------|-------------|
| `STRAPI_API_HOST` | yes | Strapi base URL, without a trailing slash, for example `http://localhost:1337` |
| `STRAPI_TOKEN` | no | Strapi API token (read-only) |
| `NEXTAUTH_URL` | no | Public URL of the frontend |
| `NEXTAUTH_SECRET` | no | Secret that signs NextAuth sessions |
| `GITHUB_ID`, `GITHUB_SECRET` | no | GitHub OAuth app |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | no | Google OAuth client |
| `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` | no | Discord OAuth app |

!!! warning "Keep secrets server-side"
    Values listed in the `env` block of `next.config.mjs` are inlined into the browser bundle. Only list public values there.
