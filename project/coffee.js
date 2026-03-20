document.addEventListener("DOMContentLoaded", function() {

/* ------------------------------
   1. MOBILE NAVIGATION
------------------------------ */
const navToggle = document.createElement("div");
navToggle.classList.add("hamburger");
navToggle.innerHTML = "☰";

const navbar = document.querySelector(".navbar");
if(navbar){
  navbar.prepend(navToggle);
}

const menu = document.querySelector(".navbar ul");

if(menu){
  navToggle.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
}
/* ------------------------------
   VIEW MENU BUTTON
------------------------------ */

const viewMenuBtn = document.querySelector(".hero .btn");

if(viewMenuBtn){
  viewMenuBtn.addEventListener("click", function() {

    const menuSection = document.getElementById("menu");

    if(menuSection){
      menuSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });
}


/* ------------------------------
   2. CART FUNCTIONALITY
------------------------------ */
let cart = [];

const cartIcon = document.createElement("div");
cartIcon.innerHTML = `
<i class="fa fa-shopping-cart"></i> 
<span id="cart-count">0</span>
`;

cartIcon.style.position = "fixed";
cartIcon.style.top = "20px";
cartIcon.style.right = "20px";
cartIcon.style.background = "black";
cartIcon.style.color = "white";
cartIcon.style.padding = "10px 15px";
cartIcon.style.borderRadius = "30px";
cartIcon.style.cursor = "pointer";
cartIcon.style.zIndex = "1000";

document.body.appendChild(cartIcon);

const cartPanel = document.createElement("div");
cartPanel.style.position = "fixed";
cartPanel.style.top = "0";
cartPanel.style.right = "-400px";
cartPanel.style.width = "350px";
cartPanel.style.height = "100%";
cartPanel.style.background = "#fff";
cartPanel.style.boxShadow = "-3px 0 10px rgba(0,0,0,0.2)";
cartPanel.style.padding = "20px";
cartPanel.style.transition = "0.3s";

cartPanel.innerHTML = `
<h2>Your Cart</h2>
<div id="cart-items"></div>
<h3>Total: $<span id="cart-total">0.00</span></h3>
<button id="close-cart">Close</button>
`;

document.body.appendChild(cartPanel);

cartIcon.addEventListener("click", () => {
  cartPanel.style.right = "0";
});

document.getElementById("close-cart").addEventListener("click", () => {
  cartPanel.style.right = "-400px";
});

const buttons = document.querySelectorAll(".menu-card .btn.small, .app-card .btn.small");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    const card = btn.parentElement;
    const name = card.querySelector("h3").innerText;
    const price = parseFloat(card.querySelector(".price").innerText.replace("$",""));

    const existing = cart.find(item => item.name === name);

    if(existing){
      existing.qty++;
    } else {
      cart.push({name, price, qty:1});
    }

    updateCart();
  });
});

function updateCart(){
  const items = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  const countElement = document.getElementById("cart-count");

  items.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item,index) => {
    total += item.price * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.innerHTML = `
      <p><strong>${item.name}</strong></p>
      <p>$${item.price} x ${item.qty}</p>
      <button onclick="increase(${index})">+</button>
      <button onclick="decrease(${index})">-</button>
      <button onclick="removeItem(${index})">Remove</button>
      <hr>
    `;
    items.appendChild(div);
  });

  totalElement.innerText = total.toFixed(2);
  countElement.innerText = count;
}

window.increase = function(index){
  cart[index].qty++;
  updateCart();
}

window.decrease = function(index){
  if(cart[index].qty > 1){
    cart[index].qty--;
  } else {
    cart.splice(index,1);
  }
  updateCart();
}

window.removeItem = function(index){
  cart.splice(index,1);
  updateCart();
}


/* ------------------------------
   3. CONTACT POPUP FORM
------------------------------ */

const contactBtn = document.querySelector(".reserve .btn");

if(contactBtn){

  const overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "rgba(0,0,0,0.6)";
  overlay.style.display = "none";
  overlay.style.justifyContent = "center";
  overlay.style.alignItems = "center";
  overlay.style.zIndex = "2000";

  overlay.innerHTML = `
    <div style="background:#fff;padding:30px;border-radius:10px;width:300px;position:relative;">
      <h3>Contact Us</h3>
      <input type="text" id="name" placeholder="Your Name" style="width:100%;margin:5px 0;padding:8px;">
      <input type="email" id="email" placeholder="Your Email" style="width:100%;margin:5px 0;padding:8px;">
      <textarea id="message" placeholder="Your Message" style="width:100%;margin:5px 0;padding:8px;"></textarea>
      <button id="sendBtn" style="width:100%;padding:8px;margin-top:5px;">Send</button>
      <button id="closeForm" style="width:100%;padding:8px;margin-top:5px;background:red;color:white;">Close</button>
    </div>
  `;

  document.body.appendChild(overlay);

  contactBtn.addEventListener("click", () => {
    overlay.style.display = "flex";
  });

  overlay.addEventListener("click", function(e){
    if(e.target === overlay){
      overlay.style.display = "none";
    }
  });

  overlay.querySelector("#closeForm").addEventListener("click", () => {
    overlay.style.display = "none";
  });

  overlay.querySelector("#sendBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){
      alert("Please fill all fields!");
    } else {
      alert("Message Sent Successfully! ☕");
      overlay.style.display = "none";
    }
  });

}


/* ------------------------------
   4. SMOOTH SCROLL
------------------------------ */
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

});
/* ------------------------------
   LEARN MORE TOGGLE (SAFE)
------------------------------ */

document.addEventListener("click", function(e) {

  if (e.target.classList.contains("learn-btn")) {

    const parent = e.target.parentElement;
    const moreContent = parent.querySelector(".more-content");

    if (moreContent.style.display === "block") {
      moreContent.style.display = "none";
      e.target.innerText = "Learn More";
    } else {
      moreContent.style.display = "block";
      e.target.innerText = "Show Less";
    }

  }

});