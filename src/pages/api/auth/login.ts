import type { APIRoute } from "astro";
import { db } from "../../../lib/db";
import bcrypt from "bcrypt";
import { signToken } from "../../../lib/jwt";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const { email, password } = await request.json();

  const [[user]]: any = await db.query(
    `SELECT * FROM users WHERE email = ? AND active = 1`,
    [email]
  );

  if (!user) {
    return new Response(JSON.stringify({ message: "Usuario no existe" }), { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return new Response(JSON.stringify({ message: "Credenciales incorrectas" }), { status: 401 });
  }
const role = user.role || "buyer"; // fallback seguro

const token = signToken({
  id: user.id,
  role,
  email: user.email
});


  return new Response(JSON.stringify({ ok: true, role: role }), {
    headers: {
      "Set-Cookie": `auth=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Strict`
    }
  });
};
