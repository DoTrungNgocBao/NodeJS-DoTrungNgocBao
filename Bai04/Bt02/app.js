
const express = require('express');
const path = require('path');
const products = require('./products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const money = price => price.toLocaleString('vi-VN') + ' đ';

const escapeHTML = value => String(value).replace(
    /[&<>"']/g,
    char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]
);

// Giao diện chung
function layout(title, content, active = '') {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>${escapeHTML(title)} | TECH STORE</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <header>
            <nav class="container">
                <a class="logo" href="/">
                    🛒 TECH <span>STORE</span>
                </a>

                <div class="nav-links">
                    <a class="${active === 'home' ? 'active' : ''}"
                       href="/">Trang chủ</a>

                    <a class="${active === 'products' ? 'active' : ''}"
                       href="/products">Sản phẩm</a>

                    <a class="${active === 'search' ? 'active' : ''}"
                       href="/products#search">Tìm kiếm</a>

                    <a class="${active === 'filter' ? 'active' : ''}"
                       href="/products#filter">Lọc giá</a>

                    <a href="/cart">
                        Giỏ hàng (<span id="cart-count">0</span>)
                    </a>

                    <a href="/about">Giới thiệu</a>
                </div>
            </nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            <h2>TECH <span>STORE</span></h2>
            <p>Đỗ Trung Ngọc Bảo | CD-CNTT18A05</p>
            <p>Lớp CD-CNTT18A</p>
            <p>© 2026 - Bài 4 - Bt02 - Express Framework</p>
        </footer>

        <script src="/cart.js"></script>
    </body>
    </html>
    `;
}

// Hình ảnh sản phẩm
function productImage(p) {
    return `
        <div class="product-image">
            <img src="${p.image}"
                 alt="${escapeHTML(p.name)}"
                 onerror="this.hidden=true;this.nextElementSibling.hidden=false">
            <span class="product-icon" hidden>${p.icon}</span>
        </div>
    `;
}

// Thẻ sản phẩm
function productCard(p) {
    return `
        <article class="product-card">
            <span class="product-code">${p.id}</span>

            ${productImage(p)}

            <p class="category">${p.category}</p>
            <h3>${p.name}</h3>
            <p class="price">${money(p.price)}</p>

            <a class="btn full"
               href="/products/${p.id}">
                Xem chi tiết →
            </a>
        </article>
    `;
}

// Thanh tìm kiếm và lọc giá
function tools(name = '', maxPrice = '') {
    return `
        <div class="tools">
            <form id="search" action="/search" method="GET">
                <input type="text" name="name"
                       placeholder="Nhập tên sản phẩm..."
                       value="${escapeHTML(name)}" required>

                <button class="btn">🔍 Tìm kiếm</button>
            </form>

            <form id="filter" action="/filter" method="GET">
                <input type="number" name="maxPrice"
                       min="0" required
                       placeholder="Giá tối đa (VNĐ)"
                       value="${escapeHTML(maxPrice)}">

                <button class="btn orange">Lọc giá</button>
            </form>

            <a href="/products" class="btn outline">
                ↻ Làm mới
            </a>
        </div>
    `;
}

// Thông báo không tìm thấy
function empty(message) {
    return `
        <section class="empty">
            <div class="empty-icon">🔍</div>
            <h2>Không tìm thấy sản phẩm</h2>
            <p>${escapeHTML(message)}</p>
            <a href="/products#search" class="btn">Thử tìm lại</a>
            <a href="/products" class="btn orange">
                Xem tất cả sản phẩm
            </a>
        </section>
    `;
}

// Hiển thị danh sách
function listing(title, list, message, active, name = '', price = '') {
    return layout(title, `
        <section class="container section">

            <h1>${escapeHTML(title)}</h1>

            ${tools(name, price)}

            <div class="notice">
                ${escapeHTML(message)}
            </div>

            ${list.length > 0
                ? `<div class="product-grid">
                    ${list.map(productCard).join('')}
                   </div>`
                : empty('Không có sản phẩm phù hợp với yêu cầu.')
            }

        </section>
    `, active);
}

// 1. Trang chủ
app.get('/', (req, res) => {
    res.send(layout('Trang chủ', `
        <section class="hero">
            <div class="container hero-content">
                <div>
                    <p class="hero-label">CÔNG NGHỆ HIỆN ĐẠI</p>
                    <h1>TECH <span>STORE</span></h1>
                    <h2>Cửa hàng công nghệ hiện đại</h2>
                    <p>Tra cứu - Tìm kiếm - Lọc sản phẩm nhanh chóng</p>
                    <a class="btn orange" href="/products">
                        Xem sản phẩm →
                    </a>
                </div>

                <div class="hero-image">
                    ${productImage(products[0])}
                </div>
            </div>
        </section>

        <section class="container benefits">
            <div>🚚<h3>Giao hàng toàn quốc</h3></div>
            <div>🛡️<h3>Bảo hành chính hãng</h3></div>
            <div>💳<h3>Thanh toán linh hoạt</h3></div>
            <div>🎧<h3>Hỗ trợ 24/7</h3></div>
        </section>

        <section class="container section">
            <h1>Sản phẩm nổi bật</h1>
            <div class="product-grid">
                ${products.slice(0, 4).map(productCard).join('')}
            </div>

            <div class="center">
                <a href="/products" class="btn">
                    Xem tất cả 12 sản phẩm →
                </a>
            </div>
        </section>
    `, 'home'));
});

// 2. Danh sách sản phẩm
app.get('/products', (req, res) => {
    res.send(listing(
        'Danh sách sản phẩm',
        products,
        'Hiển thị ' + products.length + ' sản phẩm',
        'products'
    ));
});

// 3. Chi tiết sản phẩm
app.get('/products/:id', (req, res) => {

    const product = products.find(
        p => p.id === req.params.id.toUpperCase()
    );

    if (!product) {
        return res.status(404).send(layout(
            'Không tìm thấy sản phẩm',
            empty('Mã sản phẩm không tồn tại.'),
            'products'
        ));
    }

    res.send(layout(product.name, `
        <section class="container section">

            <a href="/products" class="back">
                ← Quay lại danh sách
            </a>

            <div class="detail">
                ${productImage(product)}

                <div class="detail-info">
                    <h1>${product.name}</h1>

                    <p>Mã sản phẩm: <b>${product.id}</b></p>
                    <p>Danh mục: <b>${product.category}</b></p>

                    <h2 class="price">${money(product.price)}</h2>

                    <hr>

                    <h3>Mô tả sản phẩm</h3>
                    <p>${product.description}</p>

                    <button class="btn orange"
                            data-add="${product.id}">
                        🛒 Thêm vào giỏ
                    </button>

                    <a href="/products" class="btn">
                        Quay lại →
                    </a>
                </div>
            </div>

            <h2>Sản phẩm liên quan</h2>

            <div class="product-grid">
                ${products.filter(p => p.id !== product.id)
                    .slice(0, 4).map(productCard).join('')}
            </div>
        </section>
    `, 'products'));
});

// 4. Tìm kiếm sản phẩm theo tên
app.get('/search', (req, res) => {
    const name = String(req.query.name || '').trim();

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    res.send(listing(
        'Kết quả tìm kiếm: "' + name + '"',
        result,
        'Tìm thấy ' + result.length + ' sản phẩm phù hợp.',
        'search',
        name
    ));
});

// 5. Lọc sản phẩm theo giá
app.get('/filter', (req, res) => {

    const raw = req.query.maxPrice;
    const maxPrice = Number(raw);

    if (raw === undefined || String(raw).trim() === '' ||
        !Number.isFinite(maxPrice) || maxPrice < 0) {

        return res.status(400).send(layout(
            'Giá không hợp lệ',
            empty('Vui lòng nhập mức giá hợp lệ từ 0 trở lên.')
        ));
    }

    const result = products.filter(
        p => p.price <= maxPrice
    );

    res.send(listing(
        'Kết quả lọc theo giá',
        result,
        'Giá tối đa: ' + money(maxPrice) +
        ' - Tìm thấy ' + result.length + ' sản phẩm.',
        'filter',
        '',
        maxPrice
    ));
});

// Dữ liệu cho giỏ hàng
app.get('/api/products', (req, res) => {
    res.json(products);
});

// 6. Giỏ hàng
app.get('/cart', (req, res) => {
    res.send(layout('Giỏ hàng', `
        <section class="container section">
            <h1>🛒 Giỏ hàng của bạn</h1>
            <div id="cart-content"></div>
        </section>
    `));
});

// 7. Giới thiệu sinh viên
app.get('/about', (req, res) => {
    res.send(layout('Giới thiệu', `
        <section class="container section">
            <div class="about">
                <div class="empty-icon">👨‍💻</div>
                <h1>Giới thiệu sinh viên</h1>

                <p>Họ tên: <b>Đỗ Trung Ngọc Bảo</b></p>
                <p>Mã sinh viên: <b>CD-CNTT18A05</b></p>
                <p>Lớp: CD-CNTT18A</p>
                <p>Môn học: Lập trình NodeJS</p>
                <p>Bài 4 - Bt02: Website tra cứu sản phẩm</p>

                <a href="/products" class="btn">
                    Xem sản phẩm
                </a>
            </div>
        </section>
    `));
});

// 8. Xử lý lỗi 404
app.use((req, res) => {
    res.status(404).send(layout('Lỗi 404', `
        <section class="empty">
            <div class="empty-icon">💻</div>
            <h1 class="error-code">404</h1>
            <h2>Trang không tồn tại!</h2>
            <p>Đường dẫn bạn truy cập không hợp lệ.</p>

            <a href="/" class="btn">Về trang chủ</a>
            <a href="/products" class="btn orange">
                Xem sản phẩm
            </a>
        </section>
    `));
});

// Khởi động server
app.listen(PORT, '0.0.0.0', () => {
    console.log('TECH STORE đang hoạt động!');
    console.log('http://localhost:' + PORT);
});
