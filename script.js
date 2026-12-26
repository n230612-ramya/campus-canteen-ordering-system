// 1. Variable scope demo (var vs let vs const)
var canteenName = "Campus Canteen";

function showScopeDemo() {
  let activeSession = "Lunch";
  const gstRate = 0.05;

  if (true) {
    let blockNote = "Block scope stays inside if/for";
    var hoistedNote = "var leaks out of the block";
  }

  const out = document.getElementById("scopeOutput");
  if (out) {
    out.textContent =
      "Global (var): " + canteenName +
      "\nFunction (let): " + activeSession +
      "\nConstant (const GST): " + (gstRate * 100) + "%" +
      "\nBlock var leak: " + hoistedNote;
  }
}

// 2. Functions demo
function calculateItemTotal(price, qty) {
  return price * qty;
}

const formatRupees = function (amount) {
  return "₹" + amount.toFixed(2);
};

function showFunctionDemo() {
  const sampleTotal = calculateItemTotal(80, 2);
  const out = document.getElementById("functionOutput");
  if (out) {
    out.textContent = "2 x Veg Fried Rice (₹80) = " + formatRupees(sampleTotal);
  }
}

// 3. Events demo (mouse, keyboard, form submit)
const mouseBtn = document.getElementById("mouseClickBtn");
const keyboardInput = document.getElementById("keyboardInput");
const eventForm = document.getElementById("canteenEventForm");
const eventsOutput = document.getElementById("eventsOutput");

if (mouseBtn && eventsOutput) {
  mouseBtn.addEventListener("click", function () {
    eventsOutput.textContent = "Mouse event: Click button pressed.";
  });
}

if (keyboardInput && eventsOutput) {
  keyboardInput.addEventListener("input", function () {
    eventsOutput.textContent = "Keyboard event: Typing '" + keyboardInput.value + "'";
  });
}

if (eventForm && eventsOutput) {
  eventForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("studentNameInput");
    const studentName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Student";
    eventsOutput.textContent = "Form event: Submitted for " + studentName + ".";
  });
}

// 4. Event triggers demo
const triggerBtn = document.getElementById("triggerEventBtn");
const triggerOutput = document.getElementById("triggerOutput");

if (triggerBtn && triggerOutput) {
  triggerBtn.addEventListener("click", function () {
    triggerOutput.textContent = "Triggered: Event handler ran (manual or programmatic).";
  });

  // Programmatic trigger once on load so the section shows a live trace
  triggerBtn.dispatchEvent(new Event("click"));
}

// 5. Popup boxes demo
const popupBtn = document.getElementById("popupDemoBtn");
const popupOutput = document.getElementById("popupOutput");

if (popupBtn && popupOutput) {
  popupBtn.addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
    const wantsOrder = confirm("Do you want to add a student note?");
    if (!wantsOrder) {
      popupOutput.textContent = "Popup result: Cancelled.";
      return;
    }
    const note = prompt("Enter table or pickup note:", "Counter 1");
    popupOutput.textContent = "Popup result: Note = " + (note || "None");
  });
}

// 6. Shopping cart + GST bill
const cart = [];

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  const billSummary = document.getElementById("billSummary");
  if (!cartBody || !billSummary) return;

  cartBody.innerHTML = "";
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;

    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + item.name + "</td>" +
      "<td>₹" + item.price + "</td>" +
      "<td>" + item.qty + "</td>" +
      "<td>₹" + lineTotal + "</td>" +
      '<td><button type="button" onclick="removeCartItem(' + i + ')">Remove</button></td>';
    cartBody.appendChild(row);
  }

  const gst = subtotal * 0.05;
  const total = subtotal + gst;
  billSummary.textContent =
    "Subtotal: ₹" + subtotal +
    " | GST (5%): ₹" + gst.toFixed(2) +
    " | Total: ₹" + total.toFixed(2);
}

function addToCart(name, price) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].qty += 1;
      renderCart();
      return;
    }
  }
  cart.push({ name: name, price: price, qty: 1 });
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  renderCart();
}

const cards = document.querySelectorAll(".food-card");
for (let i = 0; i < cards.length; i++) {
  const btn = cards[i].querySelector(".add-to-cart-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      const name = cards[i].getAttribute("data-name");
      const price = Number(cards[i].getAttribute("data-price"));
      addToCart(name, price);
    });
  }
}

const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderOutput = document.getElementById("orderOutput");

if (placeOrderBtn && orderOutput) {
  placeOrderBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      orderOutput.textContent = "Your cart is empty. Add at least one item first.";
      return;
    }

    let subtotal = 0;
    for (let i = 0; i < cart.length; i++) {
      subtotal += cart[i].price * cart[i].qty;
    }
    const total = subtotal * 1.05;

    orderOutput.textContent = "Order placed! Payable amount: ₹" + total.toFixed(2);
    cart.length = 0;
    renderCart();
  });
}