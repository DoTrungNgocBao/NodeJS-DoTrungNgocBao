
const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const { counter, stats } = require('./middleware/counter');
const auth = require('./middleware/auth');
const news = require('./news');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware ghi nhật ký và đếm yêu cầu
app.use(logger);
app.use(counter);

// Đọc dữ liệu form
app.use(express.urlencoded({ extended: false }));

// Thư mục giao diện
app.use(express.static(path.join(__dirname, 'public')));

// Bảo vệ nội dung HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// GIAO DIỆN CHUNG
function layout(title, content, active = '') {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>${escapeHTML(title)} | TECH NEWS PRO</title>
        <link rel="stylesheet" href="/style.css">
    </head>

    <body>

        <aside class="sidebar">

            <a href="/" class="logo">
                <div class="logo-icon">⚡</div>
                <div>
                    TECH NEWS
                    <span>PRO SYSTEM</span>
                </div>
            </a>

            <div class="menu-label">MENU HỆ THỐNG</div>

            <nav>

                <a href="/"
                   class="${active === 'home' ? 'active' : ''}">
                    🏠 Trang chủ
                </a>

                <a href="/news"
                   class="${active === 'news' ? 'active' : ''}">
                    📰 Tin tức
                </a>

                <a href="/stats"
                   class="${active === 'stats' ? 'active' : ''}">
                    📊 Thống kê
                </a>

                <a href="/admin"
                   class="${active === 'admin' ? 'active' : ''}">
                    🛡️ Quản trị
                </a>

            </nav>

            <div class="menu-label">KIỂM TRA HTTP</div>

            <nav>
                <a href="/news">🟢 HTTP 200</a>
                <a href="/admin">🟡 Kiểm tra HTTP 403</a>
                <a href="/khong-ton-tai">🔴 HTTP 404</a>
            </nav>

            <div class="server-info">
                <span class="online-dot"></span>
                Máy chủ đang hoạt động

                <p>NodeJS / Express</p>
            </div>

            <div class="student">
                <div class="avatar">NB</div>
                <div>
                    <b>Đỗ Trung Ngọc Bảo</b>
                    <small>CD-CNTT18A05</small>
                </div>
            </div>

        </aside>

        <div class="main-wrapper">

            <header class="topbar">
                <div>
                    <b>TECH NEWS PRO</b>
                    <small>Express Middleware Dashboard</small>
                </div>

                <div class="online-label">
                    ● SERVER ONLINE
                </div>
            </header>

            <main class="content">
                ${content}
            </main>

            <footer>
                <b>TECH NEWS PRO</b>
                <p>Đỗ Trung Ngọc Bảo | CD-CNTT18A05</p>
                <p>Bài 4 - Bt03 - Express Framework</p>
                <p>© 2026 - Website thực hành NodeJS</p>
            </footer>

        </div>

    </body>
    </html>
    `;
}

// Cho Auth Middleware sử dụng giao diện chung
app.use((req, res, next) => {
    res.locals.layout = layout;
    next();
});

// THẺ THỐNG KÊ
function statCards() {
    return `
        <div class="stats-grid">

            <div class="stat-card blue">
                <div class="stat-icon">📡</div>
                <p>TỔNG YÊU CẦU</p>
                <h2>${stats.total}</h2>
                <small>HTTP Requests</small>
            </div>

            <div class="stat-card green">
                <div class="stat-icon">✓</div>
                <p>HTTP 200 - OK</p>
                <h2>${stats.success}</h2>
                <small>Truy cập thành công</small>
            </div>

            <div class="stat-card yellow">
                <div class="stat-icon">🔒</div>
                <p>HTTP 403</p>
                <h2>${stats.forbidden}</h2>
                <small>Truy cập bị từ chối</small>
            </div>

            <div class="stat-card red">
                <div class="stat-icon">!</div>
                <p>HTTP 404</p>
                <h2>${stats.notFound}</h2>
                <small>Không tìm thấy trang</small>
            </div>

        </div>
    `;
}

// BIỂU ĐỒ THỐNG KÊ
function statusChart() {
    const total = Math.max(stats.completed, 1);

    const items = [
        ['HTTP 200', stats.success, '#22c55e'],
        ['HTTP 403', stats.forbidden, '#f59e0b'],
        ['HTTP 404', stats.notFound, '#ef4444'],
        ['Khác', stats.other, '#64748b']
    ];

    return `
        <section class="panel">

            <div class="panel-header">
                <h2>📊 Phân bố trạng thái HTTP</h2>
                <span class="tag">Dữ liệu thực tế</span>
            </div>

            ${items.map(item => {
                const percent = item[1] / total * 100;

                return `
                    <div class="chart-item">

                        <div class="chart-label">
                            <b>${item[0]}</b>
                            <span>
                                ${item[1]} yêu cầu -
                                ${percent.toFixed(1)}%
                            </span>
                        </div>

                        <div class="bar">
                            <div style="
                                width:${percent}%;
                                background:${item[2]};
                            "></div>
                        </div>

                    </div>
                `;
            }).join('')}

        </section>
    `;
}

// BẢNG NHẬT KÝ
function logTable() {
    return `
        <section class="panel">

            <div class="panel-header">
                <h2>⌨ Nhật ký truy cập gần đây</h2>
                <span class="tag">SERVER LOGS</span>
            </div>

            <div class="table-wrapper">

                <table>
                    <thead>
                        <tr>
                            <th>Thời gian</th>
                            <th>Phương thức</th>
                            <th>Đường dẫn</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${stats.logs.length === 0
                            ? `<tr>
                                <td colspan="4">
                                    Chưa có nhật ký.
                                </td>
                               </tr>`
                            : stats.logs.map(log => `
                                <tr>
                                    <td>${escapeHTML(log.time)}</td>

                                    <td>
                                        <span class="method">
                                            ${escapeHTML(log.method)}
                                        </span>
                                    </td>

                                    <td>${escapeHTML(log.path)}</td>

                                    <td>
                                        <span class="status s${log.status}">
                                            ${log.status}
                                        </span>
                                    </td>
                                </tr>
                            `).join('')
                        }

                    </tbody>
                </table>

            </div>

        </section>
    `;
}

// THẺ TIN TỨC
function newsCard(item) {
    return `
        <article class="news-card">

            <div class="news-image"
                 style="background:linear-gradient(
                     135deg, #111827, ${item.color}
                 )">
                <span>${item.icon}</span>
            </div>

            <div class="news-body">

                <small class="news-category">
                    ${item.category}
                </small>

                <h2>${item.title}</h2>

                <p>${item.description}</p>

                <a href="/news/${item.id}" class="btn">
                    Đọc bài viết →
                </a>

            </div>

        </article>
    `;
}

// 1. TRANG CHỦ
app.get('/', (req, res) => {

    res.status(200).send(layout('Trang chủ', `

        <section class="hero">

            <div>
                <span class="tag">NODEJS / EXPRESS</span>

                <h1>TECH NEWS <span>PRO</span></h1>

                <h2>Hệ thống quản trị và tin tức công nghệ</h2>

                <p>
                    Theo dõi yêu cầu HTTP, kiểm tra Middleware,
                    thống kê truy cập và quản trị hệ thống.
                </p>

                <a href="/news" class="btn">
                    Khám phá tin tức →
                </a>

                <a href="/stats" class="btn secondary">
                    Xem thống kê
                </a>
            </div>

            <div class="hero-icon">⚡</div>

        </section>

        <div class="section-title">
            <h2>Tổng quan hệ thống</h2>
            <a href="/stats" class="text-link">
                Xem chi tiết →
            </a>
        </div>

        ${statCards()}

        ${statusChart()}

        <div class="section-title">
            <h2>Tin tức nổi bật</h2>
            <a href="/news" class="text-link">
                Tất cả tin tức →
            </a>
        </div>

        <div class="news-grid">
            ${news.slice(0, 3).map(newsCard).join('')}
        </div>

        ${logTable()}

    `, 'home'));
});

// 2. TRANG TIN TỨC
app.get('/news', (req, res) => {

    res.status(200).send(layout('Tin tức', `

        <div class="page-heading">

            <span class="tag">HTTP 200 - OK</span>

            <h1>Tin tức công nghệ</h1>

            <p>
                Khám phá kiến thức lập trình,
                công nghệ và hệ thống thông tin.
            </p>

        </div>

        <div class="news-grid">
            ${news.map(newsCard).join('')}
        </div>

    `, 'news'));
});

// Chi tiết bài viết
app.get('/news/:id', (req, res) => {

    const article = news.find(
        item => item.id === Number(req.params.id)
    );

    if (!article) {
        return res.status(404).send(
            notFoundPage()
        );
    }

    res.status(200).send(layout(article.title, `

        <section class="panel article">

            <a href="/news" class="text-link">
                ← Quay lại tin tức
            </a>

            <div class="article-icon">
                ${article.icon}
            </div>

            <span class="tag">
                ${article.category}
            </span>

            <h1>${article.title}</h1>
            <p>${article.description}</p>

            <hr>

            <p>${article.content}</p>

        </section>

    `, 'news'));
});

// 3. TRANG NHẬP MÃ QUẢN TRỊ
app.get('/admin', (req, res) => {

    res.status(200).send(layout('Quản trị', `

        <section class="login-card">

            <div class="security-icon">🛡️</div>

            <span class="tag">SECURITY CENTER</span>

            <h1>ADMIN CONTROL</h1>

            <p>
                Nhập mã truy cập để vào
                khu vực quản trị hệ thống.
            </p>

            <form action="/admin" method="POST">

                <label>Mã truy cập</label>

                <input
                    type="password"
                    name="code"
                    placeholder="Nhập mã truy cập..."
                    required
                >

                <button class="btn full" type="submit">
                    🔓 Xác nhận truy cập
                </button>

            </form>

            <div class="demo-note">
                Hệ thống xác thực giả lập bằng
                Express Auth Middleware.
            </div>

            <a href="/" class="text-link">
                ← Quay lại trang chủ
            </a>

        </section>

    `, 'admin'));
});

// Kiểm tra mã truy cập qua Auth Middleware
app.post('/admin', auth, (req, res) => {

    res.status(200).send(layout('Quản trị thành công', `

        <section class="success-panel">

            <div class="success-icon">✓</div>

            <span class="tag">HTTP 200 - AUTHORIZED</span>

            <h1>TRUY CẬP THÀNH CÔNG</h1>

            <p>Chào mừng quản trị viên TECH NEWS PRO.</p>

        </section>

        ${statCards()}

        <section class="panel">

            <h2>Thông tin quản trị viên</h2>

            <div class="admin-info">
                <p>Họ tên: Đỗ Trung Ngọc Bảo</p>
                <p>Mã sinh viên: CD-CNTT18A05</p>
                <p>Lớp: CD-CNTT18A</p>
                <p>Quyền: Quản trị viên giả lập</p>
                <p>Trạng thái: Đã xác thực</p>
            </div>

            <a href="/stats" class="btn">
                Xem thống kê
            </a>

            <a href="/admin" class="btn secondary">
                Thoát khu vực quản trị
            </a>

        </section>

        ${logTable()}

    `, 'admin'));
});

// 4. TRANG THỐNG KÊ
app.get('/stats', (req, res) => {

    const uptime = Math.floor(process.uptime());

    res.status(200).send(layout('Thống kê', `

        <div class="page-heading">

            <span class="tag">SYSTEM MONITOR</span>

            <h1>Thống kê máy chủ</h1>

            <p>
                Theo dõi số lượng yêu cầu HTTP
                được ghi nhận bởi Counter Middleware.
            </p>

            <a href="/stats" class="btn">
                ↻ Làm mới dữ liệu
            </a>

        </div>

        ${statCards()}

        <div class="system-grid">

            <div class="panel">
                <h3>Thời gian hoạt động</h3>
                <h2 class="system-value">${uptime} giây</h2>
            </div>

            <div class="panel">
                <h3>Yêu cầu đã hoàn thành</h3>
                <h2 class="system-value">${stats.completed}</h2>
            </div>

        </div>

        ${statusChart()}

        <section class="panel">

            <div class="panel-header">
                <h2>Thống kê theo đường dẫn</h2>
            </div>

            <div class="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Đường dẫn</th>
                            <th>Số yêu cầu</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${Object.entries(stats.paths)
                            .sort((a, b) => b[1] - a[1])
                            .map(([url, count]) => `
                                <tr>
                                    <td>${escapeHTML(url)}</td>
                                    <td>${count}</td>
                                </tr>
                            `).join('')
                        }

                    </tbody>

                </table>

            </div>

        </section>

        ${logTable()}

        <p class="muted">
            Thống kê được lưu trong bộ nhớ máy chủ
            và sẽ đặt lại khi khởi động lại server.
        </p>

    `, 'stats'));
});

// 5. GIAO DIỆN HTTP 404
function notFoundPage() {
    return layout('Lỗi 404', `

        <div class="error-page">

            <div class="error-icon">🖥️</div>

            <div class="error-number danger">404</div>

            <h1>TRANG KHÔNG TỒN TẠI</h1>

            <p>Đường dẫn bạn truy cập không hợp lệ.</p>

            <a href="/" class="btn">
                Về trang chủ
            </a>

            <a href="/news" class="btn secondary">
                Xem tin tức
            </a>

        </div>

    `);
}

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send(notFoundPage());
});

// KHỞI ĐỘNG MÁY CHỦ
app.listen(PORT, '0.0.0.0', () => {

    console.log('=====================================');
    console.log('TECH NEWS PRO - SERVER STARTED');
    console.log('Sinh viên: Đỗ Trung Ngọc Bảo');
    console.log('Mã SV: CD-CNTT18A05');
    console.log('http://localhost:' + PORT);
    console.log('=====================================');

});
    