const slider = document.getElementById("featured-slider");

async function loadFeaturedProducts() {
  const res = await fetch("/api/products?featured=true");
  const products = await res.json();

  slider.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="/images/product-prueba.png" />
      </div>
      <div class="details">
      <h3 class="product-title">${product.name}</h3>
      <p class="product-price">$${Number(product.price).toLocaleString()}</p>

      <button class="buy-btn">Ver</button>
      <span class="product-stock ${product.stock <= 5 ? 'low' : ''}">
        ${product.stock <= 5 ? '⚠ Últimas unidades' : 'Disponible'}
      </span>    
      </div>
    </article>
  `).join("");
}

loadFeaturedProducts();
