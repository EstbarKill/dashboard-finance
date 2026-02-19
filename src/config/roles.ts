export const rolesPermissions = {
  admin: [
    "dashboard",
    "configuraciones",
    "usuarios",
    "tiendas",
    "reportes",
    "ventas",
    "inventario",
    "estadisticas",
    "shop"
  ],
  seller: [
    "dashboard",
    "inventario",
    "ventas",
    "reportes",
    "shop"
  ],
  buyer: [
    "shop",
    "orders",
    "profile"
  ],
  nouser: [
    "shop",
    "login",
    "register"
  ]
};
