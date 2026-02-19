import type { APIRoute } from "astro";

export const prerender = false;

export const POST: APIRoute = async () => {
  return new Response(JSON.stringify({ ok: true }), {
    headers: {
      "Set-Cookie": `auth=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict`
    }
  });
};
