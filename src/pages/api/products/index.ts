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
      p.price
    FROM products p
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

  const { name, sku, category_id, price, cost, stock, min_stock, description } =
    data;

  await db.execute(
    `INSERT INTO products 
    (name, sku, category_id, price, cost, stock, min_stock, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, sku, category_id, price, cost, stock, min_stock, description],
  );

  return new Response(
    JSON.stringify({ ok: true, message: "Producto creado" }),
    { status: 201 },
  );
};

/* =========================
   DELETE → Eliminar PRODUCTO
========================= */
export const DELETE: APIRoute = async ({ request }) => {
  try {
    const { id } = await request.json();
    if (!id) {
      return new Response(
        JSON.stringify({ ok: false, message: "ID requerido" }),
        { status: 400 },
      );
    }
    await db.execute("DELETE FROM products WHERE id = ?", [id]);
    return new Response(
      JSON.stringify({ ok: true, message: "Producto eliminado" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    return new Response(
      JSON.stringify({ ok: false, message: "Error interno del servidor" }),
      { status: 500 },
    );
  }
};
