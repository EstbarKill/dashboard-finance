import type { APIRoute } from "astro";
import { db } from "../../../lib/db";
import { getSession } from "../../../lib/session";

export const GET: APIRoute = async ({ request }) => {
  const session = getSession(request);

  if (!session || typeof session !== "object" || !("id" in session)) {
    return new Response(JSON.stringify(null), { status: 401 });
  }

  const userId = session.id;

  const [[store]]: any = await db.query(
    `SELECT id, name FROM stores WHERE user_id = ? LIMIT 1`,
    [userId]
  );

  return new Response(JSON.stringify(store || null), {
    headers: { "Content-Type": "application/json" }
  });
};
