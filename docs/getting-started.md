# Getting started

## Requirements

- Node.js 18 or 20 (Strapi 4 does not support newer versions)
- npm

## 1. Start Strapi

```bash
git clone https://github.com/ghostland-dev/ecommerce-strapi-nextjs.git
cd ecommerce-strapi-nextjs/server-strapi
cp .env.example .env
```

Generate the secrets in `.env`:

```bash
# Run once per variable: API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET
openssl rand -base64 32
# APP_KEYS takes four comma-separated values
```

```bash
npm install
npm run develop
```

Open http://localhost:1337/admin and create the first administrator.

## 2. Configure Strapi

1. **Add content.** In the Content Manager, create a few ingredients, steps, recipes and restaurants, then publish them.
2. **Create an API token.** Go to **Settings > API Tokens > Create new API Token**, choose the *Read-only* type and copy the token.
3. **Allow sign-in.** In **Settings > Users & Permissions > Roles > Public**, check that `auth/local` is allowed (it is by default).
4. **Optional: OAuth.** To use GitHub, Google or Discord, create an OAuth app with each provider. The callback URL is `http://localhost:3000/api/auth/callback/<provider>`.

## 3. Start Next.js

```bash
cd ../frontend
cp .env.example .env.local
```

```ini
STRAPI_API_HOST=http://localhost:1337
STRAPI_TOKEN=<the token from step 2>
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<openssl rand -base64 32>
```

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production builds

```bash
# Strapi
cd server-strapi && npm run build && npm run start

# Next.js
cd frontend && npm run build && npm run start
```
