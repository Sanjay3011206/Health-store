let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart-items");
  let total = 0;

  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price} × ${item.qty}
      <button onclick="increaseQty(${index})">+</button>
      <button onclick="decreaseQty(${index})">-</button>
      <button onclick="removeItem(${index})">❌</button>
    `;

    cartList.appendChild(li);

    total += item.price * item.qty;
  });

  document.getElementById("total").innerText = total;
  document.getElementById("cart-count").innerText =
    cart.reduce((sum, item) => sum + item.qty, 0);

  localStorage.setItem("cart", JSON.stringify(cart));
}

function increaseQty(index) {
  cart[index].qty++;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("Order placed successfully! 🎉");
  cart = [];
  updateCart();
}

updateCart(); // load on page refresh