/** SERVICIOS DE INVENTARIO */
document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.getElementById("low-stock-body");
  if (!tbody) return;

  const res = await fetch("/api/products/low-stock");
  const products = await res.json();

  tbody.innerHTML = "";

  products.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.name}</td>
      <td class="text-red-600 font-semibold">${p.stock}</td>
    `;
    tbody.appendChild(row);
  });
});

/** */



/** Función para obtener las últimas ventas **/
document.addEventListener("DOMContentLoaded", async () => {
  const list = document.getElementById("last-sales-list");
  if (!list) return;

  const res = await fetch("/api/sales/last");
  const sales = await res.json();

  list.innerHTML = "";

  sales.forEach(s => {
    const li = document.createElement("li");
    li.className = "general-list-item";
    li.innerHTML = `
      <span>${s.product}</span>
      <span>$${s.subtotal}</span>
    `;
    list.appendChild(li);
  });
});

/** */



/** Reportes */
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("reports-summary");
  if (!container) return;

  const res = await fetch("/api/reports/summary");
  const data = await res.json();

  container.innerHTML = `
    <div class="report-card">Ventas: ${data.orders}</div>
    <div class="report-card">Productos: ${data.products}</div>
    <div class="report-card">Categorías: ${data.categories}</div>
    <div class="report-card">Pendientes: ${data.pending}</div>
  `;
});



/** */


