const BookService = require("../services/book.service");

exports.findAll = async (_req, res, next) => {
    try {
        const bookService = new BookService();
        return res.send(bookService.findAll());
    } catch (error) {
        return next(error);
    }
};
