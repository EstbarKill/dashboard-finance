import { defineMiddleware } from "astro:middleware";
import { getSession } from "./lib/session";

export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url;

  // 🔓 Rutas públicas
  const publicRoutes = [
    "/login",
    "/register",
    "/shop",
    "/api/auth/login",
    "/api/auth/register"
  ];

  if (publicRoutes.some(p => pathname.startsWith(p))) {
    return next();
  }

  const session = getSession(context.request);

  // 🔐 Protege dashboard completo
  if (pathname.startsWith("/dashboard")) {

    // No sesión → login
    if (!session) {
      return context.redirect("/login");
    }
    
    // Roles no permitidos
    if (session.role !== "admin" && session.role !== "seller") {
      return context.redirect("/shop");
    }
  }
  // 🔐 Protege shop completo
  if (pathname.startsWith("/shop")) {

    // No sesión → login
    if (!session) {
      return context.redirect("/shop");
    }

    // Roles no permitidos
    if (session.role !== "admin" && session.role !== "seller") {
      return context.redirect("/shop");
    }
  }
  // 🔐 Protege rutas admin
  if (pathname.startsWith("/admin")) {
    if (!session) return context.redirect("/login");
    if (session.role === "seller") return context.redirect("/shop");
    if (session.role !== "admin") return context.redirect("/403");
  }

  return next();
});
