
require('dotenv').config();

const express = require('express');
const path = require('path');

const {
    connectDB,
    getDB,
    closeDB
} = require('./models/dbConnection');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

// Middleware ghi nhật ký
app.use((req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        console.log(
            new Date().toISOString(),
            req.method,
            req.originalUrl,
            res.statusCode,
            `${Date.now() - start}ms`
        );
    });

    next();
});

// Nhận dữ liệu JSON
app.use(express.json({
    limit: '50kb'
}));

// RESTful API
app.use('/api/tasks', taskRoutes);

// Kiểm tra trạng thái MongoDB
app.get('/api/health', async (req, res) => {
    await getDB().command({ ping: 1 });

    res.status(200).json({
        success: true,
        message: 'CYBER TASK API ONLINE',
        database: 'connected',
        author: 'Đỗ Trung Ngọc Bảo'
    });
});

// Giao diện website
app.use(express.static(
    path.join(__dirname, 'public')
));

// Xử lý HTTP 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Đường dẫn không tồn tại.'
    });
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error(err.message);

    if (res.headersSent) {
        return next(err);
    }

    let status = 500;

    if (
        err.status === 400 ||
        err.type === 'entity.parse.failed' ||
        err.type === 'entity.too.large'
    ) {
        status = 400;
    }

    res.status(status).json({
        success: false,
        message: status === 400
            ? (
                err.type === 'entity.parse.failed'
                    ? 'JSON không hợp lệ.'
                    : err.type === 'entity.too.large'
                        ? 'Dữ liệu gửi lên quá lớn.'
                        : err.message
            )
            : 'Lỗi máy chủ nội bộ.'
    });
});

// Khởi động server
let server;

async function start() {
    try {
        await connectDB();

        server = app.listen(
            PORT,
            '0.0.0.0',
            () => {
                console.log('================================');
                console.log('CYBER TASK 2077 ONLINE');
                console.log('Author: Đỗ Trung Ngọc Bảo');
                console.log(`Local: http://localhost:${PORT}`);
                console.log(`API: http://localhost:${PORT}/api/tasks`);
                console.log('================================');
            }
        );
    } catch (error) {
        console.error(
            'Không thể khởi động:',
            error.message
        );

        await closeDB().catch(() => {});
        process.exit(1);
    }
}

// Đóng kết nối khi tắt server
function shutdown() {
    if (server) {
        server.close(async () => {
            await closeDB();
            process.exit(0);
        });
    }
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

start();
