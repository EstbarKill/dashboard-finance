const grid = document.getElementById("product-grid");

async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();

  grid.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image"></div>
      <h3>${p.name}</h3>`;

    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);
