function logger(req, res, next) {
    const time = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh'
    });

    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        console.log(
            `[${time}] ${req.method} ${req.path} ` +
            `- HTTP ${res.statusCode} - ${duration}ms`
        );
    });

    next();
}

module.exports = logger;