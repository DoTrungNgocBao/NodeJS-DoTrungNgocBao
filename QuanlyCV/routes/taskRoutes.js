
const express = require('express');

const router = express.Router();

const taskController =
    require('../controllers/taskController');

// GET: Danh sách và lọc công việc
router.get('/', taskController.getTasks);

// GET: Chi tiết công việc
router.get('/:id', taskController.getTask);

// POST: Thêm công việc
router.post('/', taskController.createTask);

// PUT: Cập nhật công việc
router.put('/:id', taskController.updateTask);

// DELETE: Xóa công việc
router.delete('/:id', taskController.deleteTask);

module.exports = router;
