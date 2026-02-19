import { verifyToken, type JWTPayload } from "./jwt";
import { getCookie } from "./cookies";

export function getSession(request: Request): JWTPayload | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) return null;

  const token = getCookie("auth", cookie);
  if (!token) return null;

  try {
    return verifyToken(token); // ahora siempre es JWTPayload
  } catch {
    return null;
  }
}
