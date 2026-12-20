import { NextResponse } from "next/server";
import { fetchRecipe } from "@/db/fetchData";

// Runs on the server: the Strapi token stays private.
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ message: "Invalid recipe id" }, { status: 400 });
  }
  try {
    const data = await fetchRecipe(id);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ message: "Could not load the recipe" }, { status: 502 });
  }
}
