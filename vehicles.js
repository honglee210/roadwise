var VEHICLE_KEY = "roadwise_vehicle";

function cleanVehicleName(card) {
  var el = card.querySelector(".vehicle-name");
  // Bỏ emoji ở đầu tên, chỉ giữ chữ
  return el ? el.textContent.replace(/^[^\p{L}]+/u, "").trim() : "";
}

function safeNextPage() {
  var next = new URLSearchParams(window.location.search).get("next") || "";
  return /^[a-z-]+\.html$/.test(next) ? next : "dashboard.html";
}

function setHint(text, isError) {
  var hint = document.querySelector(".vh-hint");
  if (!hint) return;
  hint.textContent = text;
  hint.style.color = isError ? "#b91c1c" : "";
}

function selectVehicle(element) {
  document.querySelectorAll(".vehicle-card").forEach(function (card) {
    card.classList.remove("selected");
  });
  element.classList.add("selected");

  var btn = document.getElementById("nextBtn");
  if (btn) {
    btn.classList.remove("disabled");
    btn.classList.add("active");
  }
  setHint("Nhấn tiếp tục để vào Dashboard");
}

function goToDashboard() {
  var selectedCard = document.querySelector(".vehicle-card.selected");
  if (!selectedCard) {
    setHint("Vui lòng chọn một phương tiện để tiếp tục", true);
    return;
  }

  try {
    localStorage.setItem(VEHICLE_KEY, cleanVehicleName(selectedCard));
  } catch (e) {}

  window.location.href = safeNextPage();
}

// Khi quay lại trang, đánh dấu lại phương tiện đã chọn
document.addEventListener("DOMContentLoaded", function () {
  var saved = null;
  try {
    saved = localStorage.getItem(VEHICLE_KEY);
  } catch (e) {}
  if (!saved) return;

  document.querySelectorAll(".vehicle-card").forEach(function (card) {
    if (cleanVehicleName(card) === saved) selectVehicle(card);
  });
});