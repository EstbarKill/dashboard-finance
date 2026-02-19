import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

/* =========================
   GET → VENTAS DEL MES ACTUAL
========================= */
export const GET: APIRoute = async () => {
  const [[result]]: any = await db.query(`
    SELECT COUNT(*) AS total_orders_month
    FROM orders
    WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
      AND MONTH(created_at) = MONTH(CURRENT_DATE())
  `);

  return new Response(JSON.stringify({
    total: result.total_orders_month
  }), {
    headers: { "Content-Type": "application/json" },
  });
};
