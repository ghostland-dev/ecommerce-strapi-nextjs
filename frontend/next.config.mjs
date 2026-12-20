/** @type {import('next').NextConfig} */

const nextConfig = {
    // Only public values belong here: they are inlined into the browser bundle.
    // Secrets (NEXTAUTH_SECRET, STRAPI_TOKEN) are read from process.env on the server.
    env:{
        STRAPI_API_HOST: process.env.STRAPI_API_HOST,
    },

    images:{
          domains:['i.ibb.co','localhost','placehold.co','cdn3.iconfinder.com','img/malechef.jpg'],
    }
};

export default nextConfig;
