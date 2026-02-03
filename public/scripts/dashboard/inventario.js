async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();

  const tbody = document.querySelector(".inventary-table tbody");
  tbody.innerHTML = "";

  products.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.category ?? "Sin categoría"}</td>
      <td>${p.stock}</td>
      <td>$${p.price}</td>
      <td class="text-center">
        <button class="btn-edit pr-5">Editar</button>
        <button class="btn-delete">Eliminar</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);
