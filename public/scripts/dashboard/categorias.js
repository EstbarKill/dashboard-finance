/** Categorias */
async function loadCategories() {
  const res = await fetch("/api/categories");
  const categories = await res.json();

  const filterSelect = document.getElementById("category_id");
  const modalSelect = document.getElementById("modal-category");

  if (filterSelect) {
    filterSelect.innerHTML = `<option value="">Todas</option>`;
  }

  if (modalSelect) {
    modalSelect.innerHTML = `<option value="">Seleccionar</option>`;
  }

  categories.forEach((cat) => {
    if (filterSelect) {
      const opt1 = document.createElement("option");
      opt1.value = cat.id;
      opt1.textContent = cat.name;
      filterSelect.appendChild(opt1);
    }

    if (modalSelect) {
      const opt2 = document.createElement("option");
      opt2.value = cat.id;
      opt2.textContent = cat.name;
      modalSelect.appendChild(opt2);
    }
  });
}

document.addEventListener("DOMContentLoaded", loadCategories);

/** Fin categorias */