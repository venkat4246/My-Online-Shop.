let cart = [];

function loadCart() {
  const storedCart = localStorage.getItem("cart");
  if (storedCart) {
    cart = JSON.parse(storedCart);
    updateCartDisplay();
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productName, price) {
  const existingItem = cart.find(item => item.name === productName);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: productName, price: price, quantity: 1 });
  }
  saveCart();
  updateCartDisplay();
}

function changeQuantity(productName, change) {
  const item = cart.find(item => item.name === productName);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.name !== productName); // remove if 0
    }
    saveCart();
    updateCartDisplay();
  }
}

function removeFromCart(productName) {
  cart = cart.filter(item => item.name !== productName);
  saveCart();
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ?${item.price} × ${item.quantity} = ?${item.price * item.quantity}
      <button onclick="changeQuantity('${item.name}', -1)">–</button>
      <button onclick="changeQuantity('${item.name}', 1)">+</button>
      <button onclick="removeFromCart('${item.name}')">?? Remove</button>
    `;
    cartItems.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = total;
}

window.onload = loadCart;
