import type { APIRoute } from "astro";
import { db } from "../../../lib/db";
import bcrypt from "bcrypt";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const { name, email, password } = await request.json();

  const hash = await bcrypt.hash(password, 10);

  await db.execute(
    `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'buyer')`,
    [name, email, hash]
  );

  return new Response(JSON.stringify({ ok: true }), { status: 201 });
};
