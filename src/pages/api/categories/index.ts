import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

export const GET: APIRoute = async () => {
  const [rows] = await db.query(`
    SELECT id, name
    FROM categories
    ORDER BY name
  `);

  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
};