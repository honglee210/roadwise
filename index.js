function selectVehicle(element) {
    document.querySelectorAll('.vehicle-card').forEach(card => {
        card.classList.remove('selected');
    });
    element.classList.add('selected');

    const btn = document.getElementById('nextBtn');
    btn.classList.remove('disabled');
    btn.classList.add('active');
}

function goToNextStep() {
    const btn = document.getElementById('nextBtn');
    // Nếu nút đã được kích hoạt (đã chọn phương tiện) thì mới cho chuyển trang
    if (btn.classList.contains('active')) {
        window.location.href = 'step2.html'; // Tên file trang tiếp theo của bạn
    }
}
function checkAuthAndStart() {
    // Kiểm tra xem người dùng đã đăng nhập hoặc chọn chế độ khách chưa
    const currentUser = localStorage.getItem('roadwise_user');
    
    if (currentUser) {
        // Nếu đã có danh tính -> Vào thẳng dashboard
        window.location.href = 'dashboard.html';
    } else {
        // Nếu chưa -> Bắt buộc chuyển sang trang Đăng nhập / Đăng ký / Chọn chế độ khách
        window.location.href = 'login.html';
    }
}