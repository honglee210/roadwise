document.addEventListener("DOMContentLoaded", () => {
  const LOGIN_PAGE = "login.html";
  const SESSION_KEY = "roadwise_user_session";

  function hasValidSession() {
    try {
      const raw =
        localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && (parsed.loggedIn || parsed.role === "guest"));
    } catch (err) {
      return false;
    }
  }

  // 3 nút trên thanh điều hướng (.nav-link) luôn mở tự do trang intro.html / how-it-works.html / about.html
  // Chỉ nút Bắt đầu (.btn-start) mới nhảy sang login.html khi chưa có phiên đăng nhập/khách
  const startButtons = document.querySelectorAll(".btn-start");
  startButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (!hasValidSession()) {
        e.preventDefault();
        const nextPage = btn.getAttribute("href") || "progress.html";
        window.location.href = `${LOGIN_PAGE}?next=${encodeURIComponent(nextPage)}`;
      }
    });
  });

  // Xử lý phần thử nghiệm tình huống nhanh ở trang how-it-works.html
  const optionsContainer = document.getElementById("demoOptions");
  const feedbackEl = document.getElementById("demoFeedback");

  if (optionsContainer && feedbackEl) {
    const buttons = optionsContainer.querySelectorAll(".demo-option-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("correct", "wrong");
        });

        const isCorrect = btn.dataset.correct === "true";
        feedbackEl.style.display = "block";

        if (isCorrect) {
          btn.classList.add("correct");
          feedbackEl.style.color = "#15803d";
          feedbackEl.textContent =
            "Chính xác! Phía đầu xe buýt là điểm mù rất nguy hiểm vì hành khách vừa xuống xe thường băng qua đường bất ngờ. Giảm tốc độ và giữ khoảng cách là lựa chọn an toàn nhất.";
        } else {
          btn.classList.add("wrong");
          feedbackEl.style.color = "#b91c1c";
          feedbackEl.textContent =
            "Chưa an toàn! Vượt nhanh hoặc giữ nguyên tốc độ sát xe buýt dễ dẫn đến va chạm nếu có người đi bộ bước ra từ đầu xe buýt.";
        }
      });
    });
  }
});