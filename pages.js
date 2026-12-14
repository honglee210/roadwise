document.addEventListener("DOMContentLoaded", () => {
  // Xử lý phần thử nghiệm tình huống nhanh ở trang how-it-works.html
  const optionsContainer = document.getElementById("demoOptions");
  const feedbackEl = document.getElementById("demoFeedback");

  if (optionsContainer && feedbackEl) {
    const buttons = optionsContainer.querySelectorAll(".demo-option-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");

        const message = btn.getAttribute("data-feedback") || btn.textContent.trim();
        feedbackEl.textContent = message;
      });
    });
  }
});