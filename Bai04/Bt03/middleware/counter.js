const stats = {
    total: 0,
    completed: 0,
    success: 0,
    forbidden: 0,
    notFound: 0,
    other: 0,
    paths: {},
    logs: [],
    startedAt: new Date()
};

function counter(req, res, next) {
    // Đếm số yêu cầu
    stats.total++;

    const path = req.path;
    const method = req.method;

    stats.paths[path] = (stats.paths[path] || 0) + 1;

    res.on('finish', () => {
        const status = res.statusCode;

        stats.completed++;

        if (status === 200) {
            stats.success++;
        } else if (status === 403) {
            stats.forbidden++;
        } else if (status === 404) {
            stats.notFound++;
        } else {
            stats.other++;
        }

        stats.logs.unshift({
            time: new Date().toLocaleString('vi-VN', {
                timeZone: 'Asia/Ho_Chi_Minh'
            }),
            method: method,
            path: path,
            status: status
        });

        // Chỉ giữ lại 50 nhật ký gần nhất
        if (stats.logs.length > 50) {
            stats.logs.pop();
        }
    });

    next();
}

module.exports = { counter, stats };