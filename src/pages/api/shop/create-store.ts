import type { APIRoute } from "astro";
import { db } from "../../../lib/db";
import { getSession } from "../../../lib/session";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const session = getSession(request);

  if (!session) {
    return new Response(JSON.stringify({ message: "No autorizado" }), { status: 401 });
  }

  const { name, description } = await request.json();

  // Verificar que no tenga tienda
  const [[store]]: any = await db.query(
    `SELECT id FROM stores WHERE user_id = ?`,
    [session.id]
  );

  if (store) {
    return new Response(JSON.stringify({ message: "Ya tienes una tienda" }), { status: 400 });
  }

  // Crear tienda
  await db.execute(
    `INSERT INTO stores (user_id, name, description) VALUES (?, ?, ?)`,
    [session.id, name, description]
  );

  // Cambiar rol a seller
  await db.execute(
    `UPDATE users SET role = 'seller' WHERE id = ?`,
    [session.id]
  );

  return new Response(JSON.stringify({ ok: true }), { status: 201 });
};
