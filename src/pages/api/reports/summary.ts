import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

export const GET: APIRoute = async () => {
  const [[products]] = await db.query(`SELECT COUNT(*) AS total FROM products`);
  const [[categories]] = await db.query(`SELECT COUNT(*) AS total FROM categories`);
  const [[orders]] = await db.query(`SELECT COUNT(*) AS total FROM orders WHERE status = 'paid'`);
  const [[pending]] = await db.query(`SELECT COUNT(*) AS total, subtotal FROM orders WHERE status = 'pending' OR status = 'processing'`);

  return new Response(JSON.stringify({
    products: products.total,
    categories: categories.total,
    orders: orders.total, // aún no existe tabla sales
    pending: pending.total // aún no existe tabla sales
  }), {
    headers: { "Content-Type": "application/json" },
  });
};
