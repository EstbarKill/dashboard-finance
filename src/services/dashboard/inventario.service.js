async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();

  const tbody = document.querySelector(".inventary-table tbody");



  products.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.category ?? "Sin categoría"}</td>
      <td>${p.stock}</td>
      <td>$${p.price}</td>
      <td class="text-center">
    <button class="btn-edit" data-id="${p.id}" data-name="${p.name}">Editar</button>
    <button class="btn-delete" data-id="${p.id}">Eliminar</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("product-modal");
  const openBtn = document.getElementById("open-modal-btn");
  const closeBtn = document.getElementById("close-modal");
  const cancelBtn = document.getElementById("cancel-modal");

});

/**Eliminar Producto */


const tbody = document.querySelector(".inventary-table tbody");
 tbody.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".btn-edit");
  const deleteBtn = e.target.closest(".btn-delete");

  if (editBtn) {
    const id = editBtn.dataset.id;
    const name = editBtn.dataset.name;
    editarProducto(id, name);
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.id;
    eliminarProducto(id);
  }
});

function editarProducto(id, name) {
  console.log("Editar producto:", id);
  if (!confirm("Editar "+ name )) return;
}

async function eliminarProducto(id) {
  if (!confirm("¿Eliminar producto?")) return;

  await fetch(`/api/products/${id}`, {
    method: "DELETE"
  });

  loadProducts(); // recargar tabla
}
/** Fin */