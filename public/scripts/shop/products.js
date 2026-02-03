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
      <h3>${p.name}</h3>
      <p class="price">$ ${p.price.toLocaleString()}</p>
      <button class="buy-btn">Comprar</button>
      ${p.stock <= 5 ? `<span class="stock low">Últimas unidades</span>` : ""}
    `;

    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);
