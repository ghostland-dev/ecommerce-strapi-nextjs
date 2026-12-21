# Recipito: Strapi + Next.js

[![Docs](https://github.com/ghostland-dev/ecommerce-strapi-nextjs/actions/workflows/pages.yml/badge.svg)](https://ghostland-dev.github.io/ecommerce-strapi-nextjs/)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![Strapi](https://img.shields.io/badge/Strapi-4-4945FF?logo=strapi&logoColor=white)](https://strapi.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Recipito** is a recipe and restaurant platform. Restaurants publish recipes, with photos, difficulty, preparation time, ingredients and steps, in a **Strapi** headless CMS. Visitors browse them in a **Next.js 14** frontend and sign in with email/password, GitHub, Google or Discord through **NextAuth**.

**Documentation:** https://ghostland-dev.github.io/ecommerce-strapi-nextjs/

> The repository name dates from the original plan for an e-commerce template. The project became a recipe platform; the name was kept so existing links keep working.

## Features

- Recipe catalogue with photo, difficulty, preparation time and author
- Recipe pages with ingredients (quantity and unit) and step-by-step instructions
- Restaurant pages with photos, opening hours and location
- Sign-in with email/password (Strapi users) or OAuth (GitHub, Google, Discord)
- Protected pages (`/recettes`, `/profile`) through NextAuth middleware
- Strapi admin panel to manage content, media and permissions
- Strapi token kept server-side: the browser only calls the app's own API routes

## Quick start

Requirements: Node.js 18 or 20.

```bash
git clone https://github.com/ghostland-dev/ecommerce-strapi-nextjs.git
cd ecommerce-strapi-nextjs

# 1. Strapi backend
cd server-strapi
cp .env.example .env        # fill in the secrets
npm install
npm run develop             # admin panel: http://localhost:1337/admin

# 2. Next.js frontend (in another terminal)
cd frontend
cp .env.example .env.local  # set STRAPI_API_HOST, STRAPI_TOKEN and NEXTAUTH_SECRET
npm install
npm run dev                 # http://localhost:3000
```

The [getting started guide](https://ghostland-dev.github.io/ecommerce-strapi-nextjs/getting-started/) explains how to create the Strapi API token and set the public permissions.

## Tech stack

| Part | Technologies |
|------|--------------|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Flowbite, NextAuth |
| Backend | Strapi 4.20, TypeScript, Users & Permissions plugin |
| Database | SQLite by default; MySQL or PostgreSQL through environment variables |

## Project structure

```text
frontend/         Next.js 14 app (App Router)
  src/app/        pages, layouts and API routes
  src/components/ UI components
  src/db/         server-side Strapi client (uses the API token)
  src/lib/        browser-side client (calls the app's API routes)
  src/libs/       NextAuth configuration
server-strapi/    Strapi 4 backend
  src/api/        content types: recette, etape, ingredient, restaurant
  config/         server, database, admin and plugin settings
docs/             documentation site (MkDocs Material)
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).

## Author

**Ismail Mouyahada**, Software Engineer and DevSecOps
- [GitHub](https://github.com/ghostland-dev)
- [LinkedIn](https://www.linkedin.com/in/ismail-mouyahada/)
- [Website](https://www.ismail-mouyahada.com)
