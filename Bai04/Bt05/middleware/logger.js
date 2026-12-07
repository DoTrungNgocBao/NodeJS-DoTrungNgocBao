function logger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const time = new Date().toLocaleString('vi-VN', {
            timeZone: 'Asia/Ho_Chi_Minh'
        });

        const duration = Date.now() - start;

        console.log(
            `[${time}] ${req.method} ${req.originalUrl}` +
            ` | HTTP ${res.statusCode}` +
            ` | ${duration}ms`
        );
    });

    next();
}

module.exports = logger;