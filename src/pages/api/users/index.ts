import { db } from "../../../lib/db";
import bcrypt from "bcrypt";

export async function POST({ request }) {
  const data = await request.json();
  data.password = await bcrypt.hash(data.password, 10);

  await db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
    [data.name, data.email, data.password, data.role]
  );

  return new Response(null, { status: 201 });
}
