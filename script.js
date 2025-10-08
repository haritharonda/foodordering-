const API_URL = "http://localhost:8080/api";

async function loadMenu() {
  const res = await fetch(`${API_URL}/foods`);
  const foods = await res.json();

  const menuDiv = document.getElementById('menu');
  menuDiv.innerHTML = '';

  foods.forEach(food => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${food.img}" alt="${food.name}">
      <div class="card-content">
        <h3>${food.name}</h3>
        <p><b>Category:</b> ${food.category}</p>
        <p><b>₹${food.price}</b></p>
        <button onclick="addToCart(${food.id})">Add to Cart</button>
      </div>
    `;
    menuDiv.appendChild(card);
  });
}

async function addToCart(id) {
  await fetch(`${API_URL}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  loadCart();
}

async function loadCart() {
  const res = await fetch(`${API_URL}/cart`);
  const cart = await res.json();

  const cartDiv = document.getElementById('cart');
  cartDiv.innerHTML = cart.map(item => `
    <div class="card">
      <img src="${item.img}" alt="${item.name}">
      <div class="card-content">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
      </div>
    </div>
  `).join('');

  const totalRes = await fetch(`${API_URL}/total`);
  const totalData = await totalRes.json();
  document.getElementById('total').innerText = `Total: ₹${totalData.total}`;
}

document.getElementById('clearCart').addEventListener('click', async () => {
  await fetch(`${API_URL}/cart`, { method: 'DELETE' });
  loadCart();
});

loadMenu();
loadCart();
