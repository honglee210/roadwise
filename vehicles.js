function selectVehicle(element) {
    // 1. Bỏ chọn tất cả các thẻ
    document.querySelectorAll('.vehicle-card').forEach(card => {
        card.classList.remove('selected');
    });

    // 2. Đánh dấu thẻ vừa bấm
    element.classList.add('selected');

    // 3. Đổi màu nút TIẾP TỤC sang màu xanh
    const btn = document.getElementById('nextBtn');
    if (btn) {
        btn.classList.remove('disabled');
        btn.classList.add('active');
    }
}

function goToDashboard() {
    const btn = document.getElementById('nextBtn');
    if (btn && btn.classList.contains('active')) {
        // Lưu lại phương tiện vừa chọn (nếu cần dùng sau này)
        const selectedCard = document.querySelector('.vehicle-card.selected');
        if (selectedCard) {
            const vehicleName = selectedCard.querySelector('.vehicle-name').innerText;
            localStorage.setItem('roadwise_vehicle', vehicleName);
        }

        // Chuyển sang trang Dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Vui lòng chọn một phương tiện trước khi tiếp tục!');
    }
}