document.addEventListener("DOMContentLoaded", () => {
  const skillData = {
    hazard: {
      title: "Nhận diện nguy cơ",
      before: 55,
      after: 85,
    },
    reflex: {
      title: "Phản xạ",
      before: 48,
      after: 76,
    },
    decision: {
      title: "Lựa chọn an toàn",
      before: 62,
      after: 89,
    },
  };

  // Khởi tạo biểu đồ vòng tròn tiến độ 82%
  const circle = document.getElementById("readinessCircle");
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  const readinessPercent = 82;

  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = circumference;

  requestAnimationFrame(() => {
    const offset = circumference - (readinessPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  });

  // Tương tác khi chọn từng thẻ kỹ năng để cập nhật phần so sánh Trước / Sau
  const skillCards = document.querySelectorAll(".skill-card");
  const comparisonTitle = document.getElementById("comparisonSkillTitle");
  const beforeBar = document.getElementById("beforeBar");
  const afterBar = document.getElementById("afterBar");
  const beforeText = document.getElementById("beforeText");
  const afterText = document.getElementById("afterText");

  function selectSkill(card) {
    const key = card.dataset.skill;
    const data = skillData[key];
    if (!data) return;

    skillCards.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    card.classList.add("active");
    card.setAttribute("aria-pressed", "true");

    comparisonTitle.textContent = data.title;
    beforeBar.style.width = `${data.before}%`;
    afterBar.style.width = `${data.after}%`;
    beforeText.textContent = `${data.before}%`;
    afterText.textContent = `${data.after}%`;
  }

  skillCards.forEach((card) => {
    card.addEventListener("click", () => selectSkill(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectSkill(card);
      }
    });
  });

  // Xử lý nút "LUYỆN TIẾP" (mô phỏng tăng tiến độ tình huống)
  const continueBtn = document.getElementById("continueBtn");
  const scenarioTitle = document.getElementById("scenarioTitle");
  const scenarioDesc = document.getElementById("scenarioDesc");
  const toast = document.getElementById("toast");

  let completedCount = 12;
  const totalCount = 15;
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  continueBtn.addEventListener("click", () => {
    if (completedCount < totalCount) {
      completedCount += 1;
      scenarioTitle.textContent = `Bạn đã hoàn thành ${completedCount}/${totalCount} tình huống`;
      showToast(`Đang mở tình huống số ${completedCount}/${totalCount}...`);

      if (completedCount === totalCount) {
        scenarioDesc.textContent =
          "Xuất sắc! Bạn đã hoàn thành toàn bộ bộ tình huống luyện tập.";
        continueBtn.innerHTML = "<span>HOÀN THÀNH</span><span>✓</span>";
      }
    } else {
      showToast("Bạn đã hoàn thành tất cả 15/15 tình huống!");
    }
  });
});