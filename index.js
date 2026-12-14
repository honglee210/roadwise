document.addEventListener("DOMContentLoaded", () => {
  const LOGIN_PAGE = "login.html";
  const SESSION_KEY = "roadwise_user_session";

  // 3 trang thông tin mở thẳng tự do, không bị chặn sang login.html
  const freePages = ["intro.html", "how-it-works.html", "about.html", "index.html"];

  function hasSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      return Boolean(data && (data.loggedIn || data.role === "guest"));
    } catch {
      return false;
    }
  }

  // Nếu có đoạn code cũ nào bắt tất cả link/nút nhảy qua login.html, đoạn này sẽ xử lý chuẩn:
  // - Link tới intro.html, how-it-works.html, about.html, index.html -> đi thẳng, không chặn
  // - Các nút/link khác (Bắt đầu, Bắt đầu trải nghiệm, thẻ tình huống...) -> chưa có session thì sang login.html
  document.addEventListener(
    "click",
    (e) => {
      const target = e.target.closest("a, button");
      if (!target) return;

      const text = (target.textContent || "").trim().toLowerCase();
      const href = (target.getAttribute("href") || "").trim();

      const isFreeMenu =
        freePages.some((page) => href.endsWith(page)) ||
        text.includes("giới thiệu") ||
        text.includes("cách hoạt động") ||
        text.includes("về dự án");

      if (isFreeMenu) {
        return; // Cho qua tự do, không nhảy sang login.html
      }

      if (!hasSession()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const nextUrl = href && !href.startsWith("#") ? href : "progress.html";
        window.location.href = `${LOGIN_PAGE}?next=${encodeURIComponent(nextUrl)}`;
      }
    },
    true
  );
});