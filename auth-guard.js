// auth-guard.js — dùng chung cho toàn bộ trang ROADWISE
(function () {
  var SESSION_KEY = "roadwise_user_session";
  var VEHICLE_KEY = "roadwise_vehicle";
  var DONE_KEY = "roadwise_done_ids";
  var TOTAL_LESSONS = 100;
  var LOGIN_PAGE = "login.html";
  var VEHICLE_PAGE = "vehicles.html";
  var DEFAULT_PAGE = "dashboard.html";

  function currentPage() {
    return window.location.pathname.split("/").pop() || "index.html";
  }

  // Chỉ cho phép tên file .html đơn giản, tránh chuyển hướng ra ngoài
  function safePage(name) {
    return /^[a-z-]+\.html$/.test(name) ? name : DEFAULT_PAGE;
  }

  function getSession() {
    try {
      var s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      return s && s.loggedIn ? s : null;
    } catch (e) {
      return null;
    }
  }

  function hasVehicle() {
    try {
      return !!localStorage.getItem(VEHICLE_KEY);
    } catch (e) {
      return false;
    }
  }

  // Xác định trang đích khi người dùng muốn vào một trang cần đăng nhập
  function resolveTarget(next) {
    if (!getSession()) return LOGIN_PAGE + "?next=" + encodeURIComponent(next);
    if (!hasVehicle()) return VEHICLE_PAGE + "?next=" + encodeURIComponent(next);
    return next;
  }

  // ---- Ghi nhận bài học dùng chung ----
  function getDoneIds() {
    try {
      var arr = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  // id: chuỗi duy nhất cho mỗi bài, ví dụ "circ-01", "reflex-03"
  function recordLesson(id) {
    var ids = getDoneIds();
    var key = String(id || currentPage());
    if (ids.indexOf(key) === -1) {
      ids.push(key);
      try {
        localStorage.setItem(DONE_KEY, JSON.stringify(ids));
      } catch (e) {}
    }
    return Math.min(TOTAL_LESSONS, ids.length);
  }

  window.RoadWise = {
    TOTAL_LESSONS: TOTAL_LESSONS,
    getDoneCount: function () {
      return Math.min(TOTAL_LESSONS, getDoneIds().length);
    },
    recordLesson: recordLesson
  };

  // Tương thích với code cũ đang gọi completeOneLesson()
  window.completeOneLesson = function (id) {
    recordLesson(id);
  };

  // ---- Bảo vệ trang ----
  var page = currentPage();
  var isProtected = document.documentElement.dataset.protected === "true";

  if (isProtected) {
    if (!getSession()) {
      window.location.replace(LOGIN_PAGE + "?next=" + encodeURIComponent(safePage(page)));
      return;
    }
    if (!hasVehicle() && page !== VEHICLE_PAGE) {
      window.location.replace(VEHICLE_PAGE + "?next=" + encodeURIComponent(safePage(page)));
      return;
    }
  }

  // ---- Nút cần đăng nhập (trang chủ, giới thiệu, cách hoạt động) ----
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-requires-auth]");
    if (!el) return;
    e.preventDefault();
    var next = safePage(el.getAttribute("data-next") || DEFAULT_PAGE);
    window.location.href = resolveTarget(next);
  });
})();