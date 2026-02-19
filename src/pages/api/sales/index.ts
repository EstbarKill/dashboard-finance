import type { APIRoute } from "astro";
import { db } from "../../../lib/db";

export const prerender = false;

/* =========================
   GET → LISTAR VENTAS
========================= */
export const GET: APIRoute = async () => {
  const [rows] = await db.query(`
    SELECT 
      s.id,
      s.total,
      s.payment_method,
      s.status,
      s.created_at
    FROM orders s
    ORDER BY s.created_at DESC
  `);

  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json" },
  });
};

/* =========================
   POST → CREAR VENTA
========================= */
export const POST: APIRoute = async ({ request }) => {
  const data = await request.json();

  const { items, payment_method = "cash" } = data;
  // items = [{ product_id, quantity, price }]

  let total = 0;
  items.forEach((i:any) => {
    total += i.quantity * i.price;
  });

  const [saleResult]: any = await db.execute(
    `INSERT INTO orders (total, payment_method, status)
     VALUES (?, ?, 'paid')`,
    [total, payment_method]
  );

  const saleId = saleResult.insertId;

  for (const item of items) {
    const subtotal = item.quantity * item.price;

    await db.execute(
      `INSERT INTO orders_items 
       (sale_id, product_id, quantity, price, subtotal)
       VALUES (?, ?, ?, ?, ?)`,
      [saleId, item.product_id, item.quantity, item.price, subtotal]
    );

    // 🔻 Descontar stock
    await db.execute(
      `UPDATE products 
       SET stock = stock - ? 
       WHERE id = ?`,
      [item.quantity, item.product_id]
    );
  }

  return new Response(JSON.stringify({ ok: true, sale_id: saleId }), {
    status: 201,
  });
};
