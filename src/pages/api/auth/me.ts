import type { APIRoute } from "astro";
import { verifyToken } from "../../../lib/jwt";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const cookie = request.headers.get("cookie");

  if (!cookie) return new Response(null, { status: 401 });

  const token = cookie.split("auth=")[1];
  if (!token) return new Response(null, { status: 401 });

  try {
    const user = verifyToken(token);
    return new Response(JSON.stringify(user));
  } catch {
    return new Response(null, { status: 401 });
  }
};
