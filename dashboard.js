// Chạy ngay khi toàn bộ tài liệu HTML được tải xong
document.addEventListener("DOMContentLoaded", function () {
    // 1. Khởi tạo và hiển thị thông tin người dùng (Tên & Avatar góc phải)
    loadUserData();

    // 2. Khởi tạo và cập nhật thanh tiến độ học tập từ localStorage
    initDashboard();

    // 3. Gắn sự kiện chọn ô (giữ màu xanh) và bấm LUYỆN NGAY để chuyển trang
    setupFeatureCards();
});
const TOTAL_LESSONS = 100; // Tổng mốc 100 bài từ 4 mục
// Hàm khởi tạo tiến độ
function initDashboard() {
    let completedLessons = 0;

    try {
        const doneIds = JSON.parse(localStorage.getItem("roadwise_done_ids") || "[]");
        if (Array.isArray(doneIds) && doneIds.length > 0) {
            completedLessons = doneIds.length;
        } else {
            const rawCompleted = parseInt(localStorage.getItem("roadwise_completed") || "0", 10);
            completedLessons = isNaN(rawCompleted) ? 0 : rawCompleted;
        }
    } catch (e) {
        completedLessons = 0;
    }

    // Giới hạn tối đa không vượt quá 100 bài
    completedLessons = Math.max(0, Math.min(TOTAL_LESSONS, completedLessons));
    localStorage.setItem("roadwise_completed", completedLessons);

    updateProgressBar(completedLessons, TOTAL_LESSONS);
}

// Hàm tính toán và cập nhật giao diện thanh tiến độ (%)
function updateProgressBar(completed, total = TOTAL_LESSONS) {
    const safeCompleted = Math.max(0, Math.min(total, completed));
    const percent = Math.round((safeCompleted / total) * 100);

    const fillElem = document.getElementById("progressFill");
    if (fillElem) {
        fillElem.style.width = percent + "%";
    }

    const percentElem = document.getElementById("progressPercent");
    if (percentElem) {
        percentElem.innerText = percent + "%";
    }

    const textElem = document.getElementById("progressText");
    if (textElem) {
        textElem.innerText = `${safeCompleted} / ${total} bài đã hoàn thành`;
    }
}

// Hiển thị tên người dùng và chữ cái đầu ở Avatar
function loadUserData() {
    const username = localStorage.getItem("roadwise_user") || "Khách";

    const userNameElem = document.getElementById("userName");
    if (userNameElem) {
        userNameElem.innerText = username;
    }

    const avatarElem = document.getElementById("userAvatar");
    if (avatarElem) {
        avatarElem.innerText = username.charAt(0).toUpperCase();
    }
}

// Cấu hình 4 mục chức năng
const featureConfigs = {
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

// Hàm xử lý chọn ô (giữ xanh .active) và chuyển trang khi bấm LUYỆN NGAY
function setupFeatureCards() {
    const cards = document.querySelectorAll(".feature-card");
    const practiceBtn =
        document.getElementById("continuePracticeBtn") ||
        document.querySelector(".continue-banner .btn-primary") ||
        document.querySelector(".continue-banner button");
    const titleElem = document.getElementById("continueTitle");
    const descElem = document.getElementById("continueDesc");

    let selectedUrl = "circumstance.html";

    // Lúc mới vào trang: cả 4 ô đều trắng tinh (không có .active)
    cards.forEach(card => card.classList.remove("active"));

    cards.forEach(card => {
        card.addEventListener("click", function (e) {
            e.preventDefault();

            // Bỏ xanh ở các ô khác, giữ xanh hẳn ở ô vừa nhấp
            cards.forEach(c => c.classList.remove("active"));
            this.classList.add("active");

            const h3Elem = this.querySelector("h3");
            const h3Text = h3Elem ? h3Elem.innerText.trim().toUpperCase() : "";
            const matchedKey = Object.keys(featureConfigs).find(key => h3Text.includes(key));
            const config = matchedKey ? featureConfigs[matchedKey] : featureConfigs["TÌNH HUỐNG"];

            selectedUrl = config.url;
            if (titleElem) titleElem.innerText = config.title;
            if (descElem) descElem.innerText = config.desc;
        });
    });

    if (practiceBtn) {
        practiceBtn.addEventListener("click", function (e) {
            e.preventDefault();
            window.location.href = selectedUrl;
        });
    }
}

// HÀM GỌI KHI HOÀN THÀNH 1 BÀI HỌC (Dùng cho các trang bài tập)
function completeOneLesson() {
    let completed = parseInt(localStorage.getItem("roadwise_completed") || 0);
    let total = 20;

    if (completed < total) {
        completed += 1;
        localStorage.setItem("roadwise_completed", completed);
        updateProgressBar(completed, total);
    }
}
