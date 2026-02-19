import type { APIRoute } from "astro";
import { db } from "../../../lib/db.js";

export const GET: APIRoute = async () => {
  const [rows] = await db.query(`
    SELECT
      p.name AS product,
      oI.subtotal
    FROM order_items oI 
    JOIN products p ON p.id = Oi.product_id
    ORDER BY oI.product_id DESC
    LIMIT 10
  `);

  return new Response(JSON.stringify(rows));
};
