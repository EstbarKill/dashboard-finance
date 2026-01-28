import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../lib/db";

export async function login(email: string, password: string) {
  const [rows]: any = await db.query(
    "SELECT * FROM users WHERE email = ? AND active = 1",
    [email]
  );

  if (!rows.length) throw new Error("Usuario no encontrado");

  const user = rows[0];

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Credenciales inválidas");

  const token = jwt.sign(
    { id: user.id, role: user.role },
    import.meta.env.JWT_SECRET,
    { expiresIn: "8h" }
  );

  return { token, user };
}
