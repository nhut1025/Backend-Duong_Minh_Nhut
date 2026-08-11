class BookService {
    constructor() {
        this.books = [
            { id: 1, title: "Lập trình NodeJS", author: "Nguyễn Văn A", category: "Công nghệ" },
            { id: 2, title: "Cơ sở dữ liệu", author: "Nguyễn Văn C", category: "Công nghệ" },
            { id: 3, title: "Toán cao cấp", author: "Trần Thị B", category: "Khoa học" },
            { id: 4, title: "Tiếng Anh cơ bản", author: "Lê Văn D", category: "Ngoại ngữ" },
        ];
    }

    findAll() {
        return this.books;
    }

    findByTitle(title) {
        return this.books.find((book) => book.title === title);
    }
}

module.exports = BookService;
