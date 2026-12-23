var canteen = "Campus Canteen";

function checkScope() {
  let meal = "Lunch";
  const tax = 0.05;
  var note = "var works inside function";

  var out = document.getElementById("scopeOutput");
  if (out) {
    out.textContent = canteen + " | " + meal + " | GST " + (tax * 100) + "% | " + note;
  }
}

function itemTotal(price, qty) {
  return price * qty;
}

function showFunc() {
  var out = document.getElementById("functionOutput");
  if (out) {
    out.textContent = "2 x Veg Fried Rice = Rs." + itemTotal(80, 2);
  }
}

var clickBtn = document.getElementById("mouseClickBtn");
var keyBox = document.getElementById("keyboardInput");
var form = document.getElementById("canteenEventForm");
var evOut = document.getElementById("eventsOutput");

if (clickBtn && evOut) {
  clickBtn.onclick = function () {
    evOut.textContent = "Mouse clicked";
  };
}

if (keyBox && evOut) {
  keyBox.oninput = function () {
    evOut.textContent = "Typed: " + keyBox.value;
  };
}

if (form && evOut) {
  form.onsubmit = function (e) {
    e.preventDefault();
    var nameBox = document.getElementById("studentNameInput");
    var student = nameBox && nameBox.value ? nameBox.value : "Student";
    evOut.textContent = "Form submitted by " + student;
  };
}