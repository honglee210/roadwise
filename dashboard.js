// dashboard.js — trang Dashboard ROADWISE
// Phụ thuộc: auth-guard.js phải được nạp trước để có window.RoadWise

const TOTAL_LESSONS = 100;
const DONE_KEY = "roadwise_done_ids";
const USER_KEY = "roadwise_user";

// Cấu hình 4 mục chức năng
const FEATURES = {
  "TÌNH HUỐNG": {
    url: "circumstance.html",
    title: "Quan sát nguy cơ tại khu vực cổng trường",
    desc: "Luyện một quyết định nhỏ cho hành trình an toàn hơn."
  },
  "PHẢN XẠ": {
    url: "reflex.html",
    title: "Quyết định nhanh trong 5 giây",
    desc: "Rèn phản xạ xử lý tình huống bất ngờ trên đường."
  },
  "TUYẾN ĐƯỜNG": {
    url: "route.html",
    title: "Khám phá hành trình đến trường",
    desc: "Đi qua từng chặng đường và nhận diện điểm lưu ý."
  },
  "TIẾN BỘ": {
    url: "progress.html",
    title: "Xem kết quả và tiến độ của bạn",
    desc: "Theo dõi số bài đã hoàn thành và kỹ năng cần rèn thêm."
  }
};

const DEFAULT_FEATURE = "TÌNH HUỐNG";

document.addEventListener("DOMContentLoaded", () => {
  loadUserData();
  renderProgress();
  setupFeatureCards();
});

// ---------- Tiến độ ----------

// Đếm số bài đã hoàn thành, ưu tiên dùng hàm chung từ auth-guard.js
function getCompletedCount() {
  if (window.RoadWise && typeof window.RoadWise.getDoneCount === "function") {
    return window.RoadWise.getDoneCount();
  }
  try {
    const ids = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
    return Array.isArray(ids) ? Math.min(TOTAL_LESSONS, ids.length) : 0;
  } catch (e) {
    return 0;
  }
}

function renderProgress() {
  updateProgressBar(getCompletedCount(), TOTAL_LESSONS);
}

// Cập nhật thanh tiến độ, phần trăm và dòng chữ "x / 100 bài"
function updateProgressBar(completed, total = TOTAL_LESSONS) {
  const safeCompleted = Math.max(0, Math.min(total, completed));
  const percent = Math.round((safeCompleted / total) * 100);

  const fillElem = document.getElementById("progressFill");
  if (fillElem) fillElem.style.width = percent + "%";

  const percentElem = document.getElementById("progressPercent");
  if (percentElem) percentElem.textContent = percent + "%";

  const textElem = document.getElementById("progressText");
  if (textElem) textElem.textContent = `${safeCompleted} / ${total} bài đã hoàn thành`;
}

// ---------- Thông tin người dùng ----------

function loadUserData() {
  let username = "Khách";
  try {
    username = (localStorage.getItem(USER_KEY) || "").trim() || "Khách";
  } catch (e) {}

  const userNameElem = document.getElementById("userName");
  if (userNameElem) userNameElem.textContent = username;

  const avatarElem = document.getElementById("userAvatar");
  if (avatarElem) avatarElem.textContent = username.charAt(0).toUpperCase();
}

// ---------- Chọn tính năng và chuyển trang ----------

// Lấy khóa tính năng từ tiêu đề h3 của ô
function findFeatureKey(card) {
  const h3 = card.querySelector("h3");
  const text = h3 ? h3.textContent.trim().toUpperCase() : "";
  return Object.keys(FEATURES).find((key) => text === key) || DEFAULT_FEATURE;
}

function setupFeatureCards() {
  const cards = document.querySelectorAll(".feature-card");
  const practiceBtn = document.getElementById("continuePracticeBtn");
  const titleElem = document.getElementById("continueTitle");
  const descElem = document.getElementById("continueDesc");

  let selectedUrl = FEATURES[DEFAULT_FEATURE].url;

  // Các ô bắt đầu ở trạng thái chưa chọn
  cards.forEach((card) => {
    card.classList.remove("active");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
  });

  function selectCard(card) {
    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");

    const config = FEATURES[findFeatureKey(card)];
    selectedUrl = config.url;
    if (titleElem) titleElem.textContent = config.title;
    if (descElem) descElem.textContent = config.desc;
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => selectCard(card));

    // Hỗ trợ bàn phím: Enter hoặc Space để chọn ô
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectCard(card);
      }
    });
  });

  if (practiceBtn) {
    practiceBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = selectedUrl;
    });
  }
}
