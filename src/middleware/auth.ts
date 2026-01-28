import jwt from "jsonwebtoken";

export function requireAuth(context: any) {
  // context can be the Astro object (server-side) or an object with cookies
  const cookies = context?.cookies || context?.request?.cookies;
  let token: string | undefined;

  try {
    token = cookies?.get ? cookies.get('token')?.value : undefined;
  } catch (e) {
    token = undefined;
  }

  if (!token) return null;

  try {
    return jwt.verify(token, import.meta.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
}
