import { NextResponse } from "next/server";
import { fetchRecipes } from "@/db/fetchData";

// Runs on the server: the Strapi token stays private.
export async function GET() {
  try {
    const data = await fetchRecipes();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: "Could not load recipes" }, { status: 502 });
  }
}
