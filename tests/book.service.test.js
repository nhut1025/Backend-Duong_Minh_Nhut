const test = require("node:test");
const assert = require("node:assert/strict");

const BookService = require("../app/services/book.service");

test("findAll returns a predefined list of books", () => {
    const service = new BookService();
    const books = service.findAll();

    assert.ok(Array.isArray(books));
    assert.ok(books.length > 0);
    assert.equal(books[0].title, "Lập trình NodeJS");
});

test("findByTitle returns the matching book by title", () => {
    const service = new BookService();
    const book = service.findByTitle("Cơ sở dữ liệu");

    assert.ok(book);
    assert.equal(book.author, "Nguyễn Văn C");
});
