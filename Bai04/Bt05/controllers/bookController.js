const Book = require('../models/bookModel');

// Đọc dữ liệu từ biểu mẫu
function readForm(body = {}) {
    return {
        id: String(body.id || '').trim().toUpperCase(),
        title: String(body.title || '').trim(),
        author: String(body.author || '').trim(),
        category: String(body.category || '').trim(),
        year: String(body.year == null ? '' : body.year).trim(),
        quantity: String(body.quantity == null ? '' : body.quantity).trim()
    };
}

// Kiểm tra tính hợp lệ của dữ liệu
function validateBook(book, currentId = null) {
    const errors = [];
    const currentYear = new Date().getFullYear();

    // Kiểm tra mã sách
    if (!book.id) {
        errors.push('Mã sách không được để trống.');
    } else if (!/^[A-Z0-9_-]{1,20}$/.test(book.id)) {
        errors.push(
            'Mã sách chỉ gồm chữ, số, dấu gạch ngang hoặc gạch dưới.'
        );
    }

    // Kiểm tra mã sách trùng
    const existingBook = Book.getById(book.id);

    if (existingBook && book.id !== currentId) {
        errors.push('Mã sách đã tồn tại.');
    }

    // Kiểm tra tên sách
    if (!book.title) {
        errors.push('Tên sách không được để trống.');
    } else if (book.title.length > 150) {
        errors.push('Tên sách không được vượt quá 150 ký tự.');
    }

    // Kiểm tra tác giả
    if (!book.author || book.author.length > 100) {
        errors.push('Tác giả phải có từ 1 đến 100 ký tự.');
    }

    // Kiểm tra thể loại
    if (!book.category || book.category.length > 60) {
        errors.push('Thể loại phải có từ 1 đến 60 ký tự.');
    }

    // Kiểm tra năm xuất bản
    const year = Number(book.year);

    if (!book.year ||
        !Number.isInteger(year) ||
        year < 1 ||
        year > currentYear
    ) {
        errors.push('Năm xuất bản không hợp lệ.');
    }

    // Kiểm tra số lượng sách
    const quantity = Number(book.quantity);

    if (!book.quantity ||
        !Number.isSafeInteger(quantity) ||
        quantity < 0
    ) {
        errors.push('Số lượng phải là số nguyên không âm.');
    }

    return errors;
}

// Chuyển đổi dữ liệu trước khi lưu
function prepareBook(book) {
    return {
        ...book,
        year: Number(book.year),
        quantity: Number(book.quantity)
    };
}

// Xử lý lỗi không tìm thấy sách
function notFound(next) {
    const error = new Error('Không tìm thấy quyển sách.');

    error.status = 404;

    return next(error);
}

// ========================================
// 1. HIỂN THỊ DANH SÁCH VÀ TÌM KIẾM SÁCH
// ========================================

exports.index = (req, res) => {
    const keyword = String(req.query.keyword || '').trim();
    const category = String(req.query.category || '').trim();

    const messages = {
        added: 'Thêm sách thành công!',
        updated: 'Cập nhật sách thành công!',
        deleted: 'Xóa sách thành công!'
    };

    const books = Book.search(keyword, category);
    const categories = Book.getCategories();
    const stats = Book.getStats();

    res.render('index', {
        pageTitle: 'Quản lý sách',
        active: 'books',
        books: books,
        categories: categories,
        stats: stats,
        keyword: keyword,
        category: category,
        message: messages[req.query.success] || ''
    });
};

// ========================================
// 2. XEM CHI TIẾT SÁCH
// ========================================

exports.detail = (req, res, next) => {
    const id = req.params.id;

    const book = Book.getById(id);

    if (!book) {
        return notFound(next);
    }

    res.render('detail', {
        pageTitle: 'Chi tiết sách',
        active: 'books',
        book: book
    });
};

// ========================================
// 3. HIỂN THỊ FORM THÊM SÁCH
// ========================================

exports.showAdd = (req, res) => {
    res.render('add', {
        pageTitle: 'Thêm sách mới',
        active: 'add',
        book: {},
        errors: [],
        categories: Book.getCategories()
    });
};

// ========================================
// 4. XỬ LÝ THÊM SÁCH
// ========================================

exports.add = (req, res) => {
    const book = readForm(req.body);

    const errors = validateBook(book);

    if (errors.length > 0) {
        return res.status(400).render('add', {
            pageTitle: 'Thêm sách mới',
            active: 'add',
            book: book,
            errors: errors,
            categories: Book.getCategories()
        });
    }

    const newBook = prepareBook(book);

    Book.create(newBook);

    console.log('Đã thêm sách: ' + newBook.title);

    res.redirect('/books?success=added');
};

// ========================================
// 5. HIỂN THỊ FORM CHỈNH SỬA SÁCH
// ========================================

exports.showEdit = (req, res, next) => {
    const id = req.params.id;

    const book = Book.getById(id);

    if (!book) {
        return notFound(next);
    }

    res.render('edit', {
        pageTitle: 'Chỉnh sửa sách',
        active: 'books',
        book: book,
        errors: [],
        categories: Book.getCategories()
    });
};

// ========================================
// 6. XỬ LÝ CẬP NHẬT SÁCH
// ========================================

exports.edit = (req, res, next) => {
    const id = req.params.id;

    const oldBook = Book.getById(id);

    if (!oldBook) {
        return notFound(next);
    }

    const book = readForm(req.body);

    // Giữ nguyên mã sách ban đầu
    book.id = oldBook.id;

    const errors = validateBook(book, oldBook.id);

    if (errors.length > 0) {
        return res.status(400).render('edit', {
            pageTitle: 'Chỉnh sửa sách',
            active: 'books',
            book: book,
            errors: errors,
            categories: Book.getCategories()
        });
    }

    const updatedBook = prepareBook(book);

    Book.update(oldBook.id, updatedBook);

    console.log('Đã cập nhật sách: ' + updatedBook.title);

    res.redirect('/books?success=updated');
};

// ========================================
// 7. XỬ LÝ XÓA SÁCH
// ========================================

exports.remove = (req, res, next) => {
    const id = req.params.id;

    const success = Book.remove(id);

    if (!success) {
        return notFound(next);
    }

    console.log('Đã xóa sách có mã: ' + id);

    res.redirect('/books?success=deleted');
};