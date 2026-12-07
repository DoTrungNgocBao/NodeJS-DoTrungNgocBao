const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/books.json');

function getAll() {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
}

function saveAll(books) {
    const tempPath = filePath + '.tmp';

    fs.writeFileSync(
        tempPath,
        JSON.stringify(books, null, 2),
        'utf8'
    );

    fs.renameSync(tempPath, filePath);
}

function getById(id) {
    return getAll().find(book => book.id === id);
}

function normalize(text) {
    return String(text)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd');
}

function search(keyword, category) {
    const books = getAll();
    const key = normalize(keyword || '');

    return books.filter(book => {
        const matchKeyword = [
            book.id,
            book.title,
            book.author,
            book.category
        ].some(value => normalize(value).includes(key));

        const matchCategory = !category || book.category === category;

        return matchKeyword && matchCategory;
    });
}

function create(book) {
    const books = getAll();

    books.push(book);
    saveAll(books);

    return book;
}

function update(id, newData) {
    const books = getAll();

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    books[index] = {
        ...books[index],
        ...newData
    };

    saveAll(books);

    return books[index];
}

function remove(id) {
    const books = getAll();

    const newBooks = books.filter(book => book.id !== id);

    if (books.length === newBooks.length) {
        return false;
    }

    saveAll(newBooks);

    return true;
}

function getCategories() {
    return [...new Set(getAll().map(book => book.category))]
        .sort((a, b) => a.localeCompare(b, 'vi'));
}

function getStats() {
    const books = getAll();

    return {
        totalBooks: books.length,

        totalQuantity: books.reduce(
            (sum, book) => sum + book.quantity,
            0
        ),

        totalCategories: getCategories().length,

        outOfStock: books.filter(
            book => book.quantity === 0
        ).length
    };
}

module.exports = {
    getAll,
    getById,
    search,
    create,
    update,
    remove,
    getCategories,
    getStats
};