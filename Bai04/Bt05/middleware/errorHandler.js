function notFound(req, res, next) {
    const error = new Error('Trang bạn yêu cầu không tồn tại.');
    error.status = 404;

    next(error);
}

function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;

    console.error(`[ERROR ${status}] ${err.message}`);

    res.status(status).render('error', {
        pageTitle: 'Thông báo lỗi',
        active: '',
        status,
        message: status === 500 ?
            'Máy chủ xảy ra lỗi. Vui lòng thử lại.' :
            err.message
    });
}

module.exports = {
    notFound,
    errorHandler
};