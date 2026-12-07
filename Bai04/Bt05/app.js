const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');

const {
    notFound,
    errorHandler
} = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ========================================
// 1. CẤU HÌNH TEMPLATE ENGINE EJS
// ========================================

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

// ========================================
// 2. CẤU HÌNH MIDDLEWARE
// ========================================

app.use(logger);

app.use(express.urlencoded({
    extended: false,
    limit: '50kb'
}));

app.use(express.json({
    limit: '50kb'
}));

app.use(
    express.static(path.join(__dirname, 'public'))
);

// ========================================
// 3. THÔNG TIN SINH VIÊN
// ========================================

app.locals.studentName = 'Đỗ Trung Ngọc Bảo';

// ========================================
// 4. HÌNH ẢNH 12 QUYỂN SÁCH TRỰC TUYẾN
// ========================================

const bookImages = {

    // S001 - Dế Mèn Phiêu Lưu Ký
    S001: 'https://bizweb.dktcdn.net/thumb/medium/100/576/749/products/de-men-phieu-luu-ky-tb-2019-bbc57af7b12d49ff9feb3b49b7b96ce4-7ea8beeb-0769-4c09-8508-81ed7c9c76b5.jpg?v=1782789667120',

    // S002 - Mắt Biếc
    S002: 'https://www.netabooks.vn/Data/Sites/1/Product/17125/thumbs/mat-biec-nguyen-nhat-anh.jpg',

    // S003 - Tôi Thấy Hoa Vàng Trên Cỏ Xanh
    S003: 'https://www.netabooks.vn/Data/Sites/1/Product/77925/thumbs/toi-thay-hoa-vang-tren-co-xanh-kho-nho.jpg',

    // S004 - Cho Tôi Xin Một Vé Đi Tuổi Thơ
    S004: 'https://www.netabooks.vn/Data/Sites/1/Product/17150/thumbs/cho-toi-xin-mot-ve-di-tuoi-tho-tai-ban-2022.jpg',

    // S005 - Nhà Giả Kim
    S005: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg?default=false',

    // S006 - Đắc Nhân Tâm
    S006: 'https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg?default=false',

    // S007 - Tuổi Trẻ Đáng Giá Bao Nhiêu
    S007: 'https://www.netabooks.vn/Data/Sites/1/Product/2625/thumbs/tuoi-tre-dang-gia-bao-nhieu-01.jpg',

    // S008 - Hoàng Tử Bé
    S008: 'https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg?default=false',

    // S009 - Clean Code
    S009: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false',

    // S010 - JavaScript: The Good Parts
    S010: 'https://covers.openlibrary.org/b/isbn/9780596517748-L.jpg?default=false',

    // S011 - Lược Sử Thời Gian
    S011: 'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg?default=false',

    // S012 - Không Gia Đình
    S012: 'https://www.netabooks.vn/Data/Sites/1/Product/42598/thumbs/khong-gia-dinh.jpg'
};

// Lấy đường dẫn ảnh theo mã sách
// Không ghép thêm đường dẫn ISBN

app.locals.bookImage = function(id) {
    return bookImages[id] || '';
};

// ========================================
// 5. MÀU BÌA THAY THẾ THEO THỂ LOẠI
// ========================================

app.locals.coverClass = function(category) {

    const colors = {
        'Văn học': 'cover-green',
        'Tiểu thuyết': 'cover-brown',
        'Kỹ năng sống': 'cover-orange',
        'Công nghệ': 'cover-blue',
        'Khoa học': 'cover-purple'
    };

    return colors[category] || 'cover-green';
};

// ========================================
// 6. TRANG CHỦ
// ========================================

app.get('/', (req, res) => {
    res.redirect('/books');
});

// ========================================
// 7. ROUTES QUẢN LÝ SÁCH
// ========================================

app.use('/books', bookRoutes);

// ========================================
// 8. MIDDLEWARE XỬ LÝ LỖI
// ========================================

app.use(notFound);

app.use(errorHandler);

// ========================================
// 9. KHỞI ĐỘNG MÁY CHỦ
// ========================================

app.listen(PORT, '0.0.0.0', () => {

    console.log('===================================');
    console.log('       GREEN LIBRARY SYSTEM');
    console.log('===================================');
    console.log('Sinh viên: Đỗ Trung Ngọc Bảo');
    console.log('Môn học: NodeJS - Express');
    console.log('Bài 05: Quản lý thư viện');
    console.log(`Server: http://localhost:${PORT}`);
    console.log('===================================');
    console.log('Đã khai báo 12 đường dẫn ảnh bìa.');
    console.log('Hệ thống đã sẵn sàng!');
    console.log('===================================');

});