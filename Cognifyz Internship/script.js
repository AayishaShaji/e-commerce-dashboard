let cart = [];

function addToCart(name, price) {
  const item = cart.find(p => p.name === name);
  if (item) item.qty++;
  else cart.push({ name, price, qty: 1 });
  updateCartUI();
}

function updateCartUI() {
  const list = document.getElementById("cartItems");
  const count = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    list.innerHTML += `
      <li>
        ${item.name}<br>
        ₹${item.price} × ${item.qty}
        <button onclick="changeQty(${index},1)">+</button>
        <button onclick="changeQty(${index},-1)">−</button>
      </li>
    `;
  });

  count.innerText = cart.length;
  totalEl.innerText = total;
}

function changeQty(i, v) {
  cart[i].qty += v;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  updateCartUI();
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("✅ Order placed successfully!");
  cart = [];
  updateCartUI();
  toggleCart();
}

function searchProducts() {
  const value = document.querySelector("input").value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
}

function submitForm(e) {
  e.preventDefault();

  const n = document.getElementById("name").value.trim();
  const em = document.getElementById("email").value.trim();
  const m = document.getElementById("message").value.trim();
  const error = document.getElementById("error");

  if (!n || !em || !m) {
    error.style.display = "block";
    return;
  }

  error.style.display = "none";
  alert("📩 Message sent successfully!");
  e.target.reset();
}


const customerReviews = [
  { name: "Rahul S.", rating: 5, text: "Excellent quality and fast delivery." },
  { name: "Ananya M.", rating: 4, text: "Great UI and smooth checkout process." },
  { name: "Karthik R.", rating: 5, text: "Best value products and trusted brands." },
  { name: "Sneha P.", rating: 4, text: "Customer support was very responsive." }
];

const reviewBox = document.getElementById("reviews");

customerReviews.forEach(r => {
  reviewBox.innerHTML += `
    <div class="review-card">
      <div style="color:gold;font-size:18px;">${"⭐".repeat(r.rating)}</div>
      <b>${r.name}</b>
      <p style="color:#ccc">${r.text}</p>
    </div>
  `;
});
