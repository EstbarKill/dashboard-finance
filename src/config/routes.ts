export const ROUTES = {
  home: "/",
  login: "/login",

  shop: {
    root: "/shop",
    promociones: "/shop/promociones",
    categorias: "/shop/categorias",
    about:"/shop/about",
    contacto:"/shop/contacto",
    estadisticas:"/shop/estadisticas",
  },

  dashboard: {
    root: "/dashboard",
    inventario: "/dashboard/inventario",
    estadisticas:"/dashboard/estadisticas",
    reportes: "/dashboard/reportes",
    cuenta:"/dashboard/cuenta",
    configuraciones: "/dashboard/configuraciones"
  },
  admin:{
    root: "/admin",
    usuarios: "/admin/usuarios"
  },
  prueba: {
    root: "/prueba",
    ventas: "/dashboard",
    compras:"/store",
    admin:"/admin"
  },
  account:{
    root: "/account",
  }
};
