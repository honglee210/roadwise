document.addEventListener("DOMContentLoaded", () => {
  // Giữ trang chủ sạch sẽ, không tự chặn hay đổi hướng link/nút khi người dùng bấm
  const yearEls = document.querySelectorAll("[data-current-year]");
  yearEls.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});