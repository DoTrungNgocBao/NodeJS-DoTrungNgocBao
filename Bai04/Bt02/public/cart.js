
let cart;

try {
    cart = JSON.parse(localStorage.getItem('techCart')) || {};
} catch {
    cart = {};
}

let productList = [];

function formatMoney(price) {
    return price.toLocaleString('vi-VN') + ' đ';
}

function saveCart() {
    localStorage.setItem('techCart', JSON.stringify(cart));
    updateBadge();
}

function updateBadge() {
    const badge = document.getElementById('cart-count');

    if (badge) {
        badge.textContent = Object.values(cart)
            .reduce((sum, quantity) => sum + quantity, 0);
    }
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    alert('Đã thêm sản phẩm vào giỏ hàng!');
}

function changeQuantity(id, change) {
    cart[id] = (cart[id] || 0) + change;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
    renderCart();
}

function removeProduct(id) {
    delete cart[id];
    saveCart();
    renderCart();
}

function checkout() {
    if (Object.keys(cart).length === 0) {
        return;
    }

    alert('Đặt hàng giả lập thành công! Không phát sinh thanh toán.');

    cart = {};
    saveCart();
    renderCart();
}

function renderCart() {
    const content = document.getElementById('cart-content');

    if (!content) return;

    const items = productList.filter(p => cart[p.id] > 0);

    if (items.length === 0) {
        content.innerHTML = `
            <div class="empty">
                <div class="empty-icon">🛒</div>
                <h2>Giỏ hàng đang trống</h2>
                <a href="/products" class="btn">
                    Tiếp tục mua sắm
                </a>
            </div>
        `;
        return;
    }

    let total = 0;
    let quantity = 0;

    const html = items.map(p => {

        const qty = cart[p.id];

        total += p.price * qty;
        quantity += qty;

        return `
            <div class="cart-item">

                <div style="font-size:45px">${p.icon}</div>

                <div class="cart-info">
                    <h3>${p.name}</h3>
                    <p>${formatMoney(p.price)}</p>
                </div>

                <div class="cart-quantity">
                    <button class="btn outline"
                        onclick="changeQuantity('${p.id}', -1)">
                        -
                    </button>

                    <b>${qty}</b>

                    <button class="btn"
                        onclick="changeQuantity('${p.id}', 1)">
                        +
                    </button>
                </div>

                <b>${formatMoney(p.price * qty)}</b>

                <button class="btn orange"
                    onclick="removeProduct('${p.id}')">
                    Xóa
                </button>

            </div>
        `;
    }).join('');

    content.innerHTML = html + `
        <div class="cart-summary">
            <h3>Tổng số lượng: ${quantity}</h3>
            <h2 class="price">${formatMoney(total)}</h2>

            <a class="btn outline" href="/products">
                Tiếp tục mua sắm
            </a>

            <button class="btn orange" onclick="checkout()">
                Thanh toán giả lập
            </button>
        </div>
    `;
}

document.querySelectorAll('[data-add]').forEach(button => {

    button.addEventListener('click', () => {
        addToCart(button.dataset.add);
    });

});

updateBadge();

if (document.getElementById('cart-content')) {
    fetch('/api/products')
        .then(response => {
            if (!response.ok) throw new Error('API error');
            return response.json();
        })
        .then(data => {
            productList = data;
            renderCart();
        })
        .catch(() => {
            document.getElementById('cart-content').textContent =
                'Không thể tải dữ liệu sản phẩm.';
        });
}
