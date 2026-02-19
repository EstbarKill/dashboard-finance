import type { APIRoute } from "astro";
import { db } from "../../../lib/db.js";

export const GET: APIRoute = async () => {
  const [rows] = await db.query("SELECT * FROM categories");
  return new Response(JSON.stringify(rows));
};

export const POST: APIRoute = async ({ request }) => {
  const { name } = await request.json();
  await db.query(
    "INSERT INTO categories (name, active) VALUES (?, 1)",
    [name]
  );
  return new Response(JSON.stringify({ ok: true }));
};
export const PUT: APIRoute = async ({ request }) => {
  const { id, name, active } = await request.json();

  await db.query(
    "UPDATE categories SET name = ?, active = ? WHERE id = ?",
    [name, active ? 1 : 0, id]
  );

  return new Response(JSON.stringify({ ok: true }));
};

export const DELETE: APIRoute = async ({ request }) => {
  const { id } = await request.json();
  await db.query("DELETE FROM categories WHERE id = ?", [id]);
  return new Response(JSON.stringify({ ok: true }));
};
