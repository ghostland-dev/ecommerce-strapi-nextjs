# Recipito: Strapi backend

Strapi 4 headless CMS for Recipito. See the [project README](../README.md) and the [documentation](https://ghostland-dev.github.io/ecommerce-strapi-nextjs/).

```bash
cp .env.example .env   # generate the secrets with: openssl rand -base64 32
npm install
npm run develop        # admin panel on http://localhost:1337/admin
npm run build && npm run start
```

Content types live in `src/api/`: `recette`, `etape`, `ingredient` and `restaurant`.
