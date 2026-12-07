document.addEventListener('DOMContentLoaded', () => {

    // Xác nhận trước khi xóa sách
    const deleteForms = document.querySelectorAll('.delete-form');

    deleteForms.forEach(form => {

        form.addEventListener('submit', event => {

            const title = form.dataset.title;

            const confirmed = window.confirm(
                `Bạn có chắc chắn muốn xóa sách "${title}" không?`
            );

            if (!confirmed) {
                event.preventDefault();
            }

        });

    });

    // Đóng thông báo thành công
    const closeButtons = document.querySelectorAll('.close-alert');

    closeButtons.forEach(button => {

        button.addEventListener('click', () => {

            const alert = button.closest('.alert');

            if (alert) {
                alert.remove();
            }

        });

    });

    // Tự động ẩn thông báo thành công
    const successAlert = document.querySelector('.alert-success');

    if (successAlert) {

        setTimeout(() => {
            successAlert.remove();
        }, 6000);

    }

    console.log('Green Library System đã sẵn sàng.');

});