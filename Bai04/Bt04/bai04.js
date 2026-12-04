const express = require('express');
const path = require('path');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhật ký
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(
            `[${new Date().toLocaleString('vi-VN')}] ` +
            `${req.method} ${req.originalUrl} - ${res.statusCode}`
        );
    });
    next();
});

// Tạo lỗi
function createError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

// Xếp loại học tập
function xepLoai(diem) {
    if (diem >= 8) return 'Giỏi';
    if (diem >= 6.5) return 'Khá';
    if (diem >= 5) return 'Trung bình';
    return 'Yếu';
}

// Kiểm tra điểm hợp lệ
function kiemTraDiem(value) {
    return (
        typeof value === 'string' &&
        value.trim() !== '' &&
        /^\d+(\.\d+)?$/.test(value.trim()) &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= 10
    );
}

// Trang chủ
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Hệ thống tính điểm'
    });
});

// Tiếp nhận dữ liệu POST
app.post('/calculate', (req, res, next) => {
    try {
        const {
            hoten,
            thuongxuyen,
            giuaky,
            cuoiky
        } = req.body || {};

        if (typeof hoten !== 'string' || !hoten.trim()) {
            throw createError(400, 'Vui lòng nhập họ và tên!');
        }

        if (hoten.trim().length > 100) {
            throw createError(400, 'Họ tên quá dài!');
        }

        if (!kiemTraDiem(thuongxuyen)) {
            throw createError(400,
                'Điểm thường xuyên phải từ 0 đến 10!');
        }

        if (!kiemTraDiem(giuaky)) {
            throw createError(400,
                'Điểm giữa kỳ phải từ 0 đến 10!');
        }

        if (!kiemTraDiem(cuoiky)) {
            throw createError(400,
                'Điểm cuối kỳ phải từ 0 đến 10!');
        }

        const tx = Number(thuongxuyen);
        const gk = Number(giuaky);
        const ck = Number(cuoiky);

        const diemTX = tx * 0.2;
        const diemGK = gk * 0.3;
        const diemCK = ck * 0.5;

        const dtb = Math.round(
            (diemTX + diemGK + diemCK + Number.EPSILON) * 100
        ) / 100;

        const loai = xepLoai(dtb);

        let color = '#00ff99';

        if (loai === 'Khá') color = '#38bdf8';
        if (loai === 'Trung bình') color = '#facc15';
        if (loai === 'Yếu') color = '#ff4567';

        res.render('result', {
            title: 'Kết quả phân tích',
            hoten: hoten.trim(),
            tx,
            gk,
            ck,
            diemTX: diemTX.toFixed(2),
            diemGK: diemGK.toFixed(2),
            diemCK: diemCK.toFixed(2),
            dtb: dtb.toFixed(2),
            loai,
            color,
            percent: dtb * 10
        });

    } catch (error) {
        next(error);
    }
});

// Xử lý lỗi 404
app.use((req, res, next) => {
    next(createError(404,
        'Đường dẫn bạn yêu cầu không tồn tại!'));
});

// Middleware xử lý lỗi
app.use(errorHandler);

// Khởi động máy chủ
app.listen(PORT, '0.0.0.0', () => {
    console.log('===================================');
    console.log('     CYBER SCORE SYSTEM V1.0');
    console.log('===================================');
    console.log('SYSTEM STATUS: ONLINE');
    console.log(`Server: http://localhost:${PORT}`);
    console.log('Framework: Express + Pug');
    console.log('===================================');
});