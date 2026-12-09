
const Task = require('../models/Task');

const PRIORITIES = [
    'low',
    'medium',
    'high'
];

const STATUSES = [
    'pending',
    'in_progress',
    'completed'
];

// Tạo lỗi HTTP 400
function badRequest(message) {
    const error = new Error(message);
    error.status = 400;
    throw error;
}

// Kiểm tra ID MongoDB
function validateId(id) {
    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
        badRequest('ID công việc không hợp lệ.');
    }
}

// Kiểm tra thời hạn
function validDate(value) {
    if (
        typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const date = new Date(value + 'T00:00:00Z');

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

// Kiểm tra dữ liệu công việc
function validateTask(body) {
    if (
        !body ||
        typeof body !== 'object' ||
        Array.isArray(body)
    ) {
        badRequest('Dữ liệu phải có định dạng JSON object.');
    }

    const {
        title,
        description,
        deadline,
        priority,
        status
    } = body;

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        title.trim().length > 120
    ) {
        badRequest(
            'Tiêu đề không được để trống và tối đa 120 ký tự.'
        );
    }

    if (
        typeof description !== 'string' ||
        description.trim().length > 2000
    ) {
        badRequest('Mô tả không hợp lệ.');
    }

    if (!validDate(deadline)) {
        badRequest(
            'Thời hạn phải là ngày hợp lệ YYYY-MM-DD.'
        );
    }

    if (!PRIORITIES.includes(priority)) {
        badRequest(
            'Mức độ ưu tiên phải là low, medium hoặc high.'
        );
    }

    if (!STATUSES.includes(status)) {
        badRequest(
            'Trạng thái phải là pending, in_progress hoặc completed.'
        );
    }

    return {
        title: title.trim(),
        description: description.trim(),
        deadline,
        priority,
        status
    };
}

// =====================================
// GET: Danh sách và lọc công việc
// =====================================

exports.getTasks = async (req, res) => {
    const filter = {};

    const {
        status,
        priority
    } = req.query;

    if (status !== undefined) {
        if (!STATUSES.includes(status)) {
            badRequest('Bộ lọc trạng thái không hợp lệ.');
        }

        filter.status = status;
    }

    if (priority !== undefined) {
        if (!PRIORITIES.includes(priority)) {
            badRequest('Bộ lọc ưu tiên không hợp lệ.');
        }

        filter.priority = priority;
    }

    const tasks = await Task.findAll(filter);

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
};

// =====================================
// GET: Xem chi tiết công việc
// =====================================

exports.getTask = async (req, res) => {
    validateId(req.params.id);

    const task = await Task.findById(
        req.params.id
    );

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy công việc.'
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
};

// =====================================
// POST: Thêm công việc
// =====================================

exports.createTask = async (req, res) => {
    const data = validateTask(req.body);

    const task = await Task.create(data);

    res.location(`/api/tasks/${task._id}`);

    res.status(201).json({
        success: true,
        message: 'Thêm công việc thành công.',
        data: task
    });
};

// =====================================
// PUT: Cập nhật công việc
// =====================================

exports.updateTask = async (req, res) => {
    validateId(req.params.id);

    const data = validateTask(req.body);

    const task = await Task.update(
        req.params.id,
        data
    );

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy công việc.'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Cập nhật công việc thành công.',
        data: task
    });
};

// =====================================
// DELETE: Xóa công việc
// =====================================

exports.deleteTask = async (req, res) => {
    validateId(req.params.id);

    const deleted = await Task.delete(
        req.params.id
    );

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy công việc.'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Xóa công việc thành công.'
    });
};
