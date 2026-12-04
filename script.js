// ---------- 1. MENU DATA (array of objects) ----------
const menuItems = [
  { id: 1, name: "Burger",       price: 120, category: "fastfood", emoji: "🍔" },
  { id: 2, name: "Pizza",        price: 250, category: "fastfood", emoji: "🍕" },
  { id: 3, name: "French Fries", price: 80,  category: "fastfood", emoji: "🍟" },
  { id: 4, name: "Biryani",      price: 220, category: "indian",   emoji: "🍛" },
  { id: 5, name: "Paneer Tikka", price: 180, category: "indian",   emoji: "🍢" },
  { id: 6, name: "Dosa",         price: 100, category: "indian",   emoji: "🥞" },
  { id: 7, name: "Cold Drink",   price: 40,  category: "drinks",   emoji: "🥤" },
  { id: 8, name: "Fresh Juice",  price: 70,  category: "drinks",   emoji: "🍹" }
];

// The cart is saved in localStorage, so it stays when we move between pages
let cart = JSON.parse(localStorage.getItem("quickbiteCart")) || [];

function saveCart() {
  localStorage.setItem("quickbiteCart", JSON.stringify(cart));
}

// ---------- 2. MENU (menu.html) AND POPULAR DISHES (index.html) ----------
function itemCard(item) {
  return `
    <div class="menu-item">
      <div class="emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    </div>`;
}

function showMenu(category) {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;                         // this page has no menu
  grid.innerHTML = "";
  menuItems.forEach(function (item) {
    if (category === "all" || item.category === category) {
      grid.innerHTML += itemCard(item);
    }
  });
}

function showPopular() {
  const box = document.getElementById("popular-grid");
  if (!box) return;                          // this page has no popular section
  [1, 2, 4].forEach(function (id) {
    box.innerHTML += itemCard(menuItems.find(i => i.id === id));
  });
}

function filterMenu(category, btn) {
  showMenu(category);
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

// ---------- 3. CART FUNCTIONS ----------
function addToCart(id) {
  cart.push(menuItems.find(i => i.id === id));
  saveCart();
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
}

function updateCart() {
  // cart count in the navbar (every page)
  document.getElementById("cart-count").textContent = cart.length;

  // cart list and total (cart.html only)
  const list = document.getElementById("cart-list");
  if (!list) return;

  let total = 0;
  list.innerHTML = "";
  if (cart.length === 0) {
    list.innerHTML = "<li>Your cart is empty 🛒</li>";
  }
  cart.forEach(function (item, index) {
    total += item.price;
    list.innerHTML += `
      <li>
        <span>${item.emoji} ${item.name}</span>
        <span>₹${item.price} <button onclick="removeFromCart(${index})">✖</button></span>
      </li>`;
  });
  document.getElementById("cart-total").textContent = total;
}

function placeOrder() {
  if (!localStorage.getItem("quickbiteUser")) {
    alert("Please login first to place your order.");
    window.location.href = "login.html";
    return;
  }
  if (cart.length === 0) {
    alert("Please add some food to your cart first!");
    return;
  }
  alert("Thank you! Your order has been placed. It will arrive in 30 minutes 🚴");
  clearCart();
}

// ---------- 4. CONTACT FORM (contact.html) ----------
function sendMessage(event) {
  event.preventDefault();

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msgBox  = document.getElementById("form-msg");

  if (name === "" || email === "" || message === "") {
    msgBox.style.color = "red";
    msgBox.textContent = "Please fill in all the fields.";
  } else if (!email.includes("@")) {
    msgBox.style.color = "red";
    msgBox.textContent = "Please enter a valid email.";
  } else {
    msgBox.style.color = "green";
    msgBox.textContent = "Thanks " + name + "! We will contact you soon.";
    document.getElementById("contact-form").reset();
  }
  return false;
}

// ---------- 5. SHOW LOGGED-IN USER IN NAVBAR ----------
function showUser() {
  const user = localStorage.getItem("quickbiteUser");
  const link = document.getElementById("login-link");

  link.textContent = "Login";
  link.href = "login.html";
  link.onclick = null;

  if (user) {                                // user is logged in
    link.textContent = "👤 " + user + " (Logout)";
    link.href = "#";
    link.onclick = function (e) {
      e.preventDefault();
      localStorage.removeItem("quickbiteUser");   // logout
      location.reload();
    };
  }
}

// ---------- 6. RUN WHEN PAGE LOADS ----------
showMenu("all");
showPopular();
updateCart();
showUser();
