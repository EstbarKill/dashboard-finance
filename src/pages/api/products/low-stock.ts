import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

/* =========================
   GET → PRODUCTOS CON STOCK BAJO
========================= */
export const GET: APIRoute = async () => {
  const [rows] = await db.query(`
    SELECT 
      P.id,
      P.name,
      pV.stock
    FROM products P
    JOIN product_variants pV ON p.id = pV.product_id
    WHERE pV.stock <= pV.min_stock
    ORDER BY P.id ASC
  `);

  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
};
