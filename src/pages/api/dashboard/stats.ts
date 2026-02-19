import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

export const GET: APIRoute = async () => {
  const [dailySales] = await db.query(`
    SELECT 
      DATE(created_at) AS date,
      SUM(total) AS total
    FROM sales
    GROUP BY DATE(created_at)
    ORDER BY date DESC
    LIMIT 30
  `);

  return new Response(JSON.stringify(dailySales), {
    headers: { "Content-Type": "application/json" },
  });
};
