const ACCESS_CODE = process.env.ADMIN_CODE || 'admin123';

function auth(req, res, next) {
    const code = req.body.code;

    if (code === ACCESS_CODE) {
        return next();
    }

    return res.status(403).send(
        res.locals.layout('Truy cập bị từ chối', `
            <div class="error-page">
                <div class="error-icon warning">🔒</div>
                <div class="error-number warning">403</div>

                <h1>TRUY CẬP BỊ TỪ CHỐI</h1>

                <p>Mã truy cập quản trị không chính xác.</p>
                <p>Vui lòng kiểm tra và thử lại.</p>

                <a href="/admin" class="btn">
                    Nhập lại mã
                </a>

                <a href="/" class="btn secondary">
                    Về trang chủ
                </a>
            </div>
        `, 'admin')
    );
}

module.exports = auth;