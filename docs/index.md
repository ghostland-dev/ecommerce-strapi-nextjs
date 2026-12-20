# Recipito

A recipe and restaurant platform. Restaurants publish recipes in a **Strapi** headless CMS; visitors browse them in a **Next.js 14** frontend and sign in through **NextAuth**.

<div class="grid cards" markdown>

- **Headless CMS**

    Strapi 4 manages recipes, steps, ingredients, restaurants, media and users.

- **Modern frontend**

    Next.js 14 App Router, React 18, TypeScript and Tailwind CSS.

- **Flexible sign-in**

    Email and password through Strapi, or GitHub, Google and Discord through OAuth.

- **Private by design**

    The Strapi API token stays on the server; the browser only calls the app's own API routes.

</div>

!!! note "About the repository name"
    The repository started as an e-commerce template, hence `ecommerce-strapi-nextjs`. It became a recipe platform, and the name was kept so existing links keep working.

## Next steps

- [Getting started](getting-started.md): run Strapi and Next.js locally.
- [Content model](content-model.md): the Strapi content types and their relations.
- [Architecture](architecture.md): how data and authentication flow.
- [Configuration](configuration.md): every environment variable.
