// Browser-side helpers. They call this app's own API routes, which add the
// Strapi token on the server, so the token never reaches the browser.
import type { Recette, StrapiEntity } from "@/app/types/Strapi";

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Request to ${url} failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const fetchRecipes = () => getJSON<Array<StrapiEntity<Recette>>>("/api/recettes");

export const fetchRecipe = (id: number | string) =>
  getJSON<StrapiEntity<Recette>>(`/api/recettes/${encodeURIComponent(String(id))}`);
