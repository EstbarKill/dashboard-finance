import { getSession } from "../lib/session";
import { rolesPermissions } from "../config/roles.ts";

/* =========================
   TIPOS DE RESPUESTA
========================= */
export type GuardResult = 
  | null               // no autenticado
  | "FORBIDDEN"        // autenticado pero sin permiso
  | any;               // sesión válida

/* =========================
   AUTH BÁSICO
========================= */
export function requireAuth(request: Request): GuardResult {
  const session = getSession(request);
  if (!session) return null;
  return session;
}

/* =========================
   VALIDACIÓN POR ROLES
========================= */
export function requireRole(
  request: Request,
  roles: string[]
): GuardResult {
  const session = getSession(request);
  if (!session) return null;

  if (!roles.includes(session.role)) return "FORBIDDEN";
  return session;
}

/* =========================
   VALIDACIÓN POR PERMISOS
========================= */
export function requirePermission(
  request: Request,
  permission: string
): GuardResult {
  const session = getSession(request);
  if (!session) return null;

  if (!session.role) return "FORBIDDEN"; // 🔐 seguridad extra

  const perms = rolesPermissions[session.role as keyof typeof rolesPermissions];

  if (!perms) return "FORBIDDEN"; // 🔐 rol inválido

  if (!perms.includes(permission)) return "FORBIDDEN";

  return session;
}


/* =========================
   VALIDACIÓN AVANZADA
========================= */
export function requireAdvanced(
  request: Request,
  config: {
    roles?: string[];
    permissions?: string[];
    allowBuyer?: boolean;
    allowNoUser?: boolean;
  }
): GuardResult {
  const session = getSession(request);

  // No autenticado
  if (!session) {
    if (config.allowNoUser) return "NOUSED";
    return null;
  }

  // Rol buyer
  if (session.role === "buyer" && !config.allowBuyer) {
    return "FORBIDDEN";
  }

  // Validar roles
  if (config.roles && !config.roles.includes(session.role)) {
    return "FORBIDDEN";
  }

  // Validar permisos
  if (config.permissions) {
    const perms = rolesPermissions[session.role] || [];
    for (const p of config.permissions) {
      if (!perms.includes(p)) return "FORBIDDEN";
    }
  }

  return session;
}
