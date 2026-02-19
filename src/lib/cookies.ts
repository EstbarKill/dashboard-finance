/**
 * Extrae una cookie específica desde el header "cookie"
 * @param name Nombre de la cookie
 * @param cookieHeader Header completo de cookies
 */
export function getCookie(name: string, cookieHeader: string): string | null {
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(";").map(c => c.trim());

  for (const c of cookies) {
    if (c.startsWith(name + "=")) {
      return decodeURIComponent(c.substring(name.length + 1));
    }
  }

  return null;
}
