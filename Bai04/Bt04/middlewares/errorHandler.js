function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;

    const message = status === 500
        ? 'Hệ thống đang gặp lỗi. Vui lòng thử lại!'
        : err.message;

    console.error(`SYSTEM ERROR: ${status}`);
    console.error(err.message);

    res.status(status).render('error', {
        title: 'Lỗi hệ thống',
        status,
        message
    });
}

module.exports = errorHandler;