import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

/* =========================
   GET → LISTAR PRODUCTOS
========================= */
export const GET: APIRoute = async () => {
  const [rows] = await db.query(`
    SELECT 
      p.id,
      p.name,
      p.sku,
      p.price,
      p.stock,
      c.name AS category
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    ORDER BY p.created_at DESC
  `);

  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
};

/* =========================
   POST → CREAR PRODUCTO
========================= */
export const POST: APIRoute = async ({ request }) => {
  const data = await request.json();

  const {
    name,
    sku,
    category_id,
    price,
    cost,
    stock,
    min_stock,
    description,
  } = data;

  await db.execute(
    `INSERT INTO products 
    (name, sku, category_id, price, cost, stock, min_stock, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, sku, category_id, price, cost, stock, min_stock, description]
  );

  return new Response(
    JSON.stringify({ ok: true, message: "Producto creado" }),
    { status: 201 }
  );
};
