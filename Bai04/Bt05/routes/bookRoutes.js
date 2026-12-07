const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm sách
router.get('/', bookController.index);

// Thêm sách
router.get('/add', bookController.showAdd);
router.post('/add', bookController.add);

// Chỉnh sửa sách
router.get('/:id/edit', bookController.showEdit);
router.post('/:id/edit', bookController.edit);

// Xóa sách
router.post('/:id/delete', bookController.remove);

// Chi tiết sách
router.get('/:id', bookController.detail);

module.exports = router;