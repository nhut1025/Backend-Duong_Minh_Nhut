const test = require("node:test");
const assert = require("node:assert/strict");

const BorrowService = require("../app/services/borrow.service");

test("extractBorrowData adds a default pending status", () => {
    const service = new BorrowService({
        db: () => ({ collection: () => ({}) }),
    });

    const data = service.extractBorrowData({
        fullName: "Nguyễn Văn A",
        bookTitle: "Lập trình NodeJS",
    });

    assert.equal(data.status, "pending");
    assert.equal(data.fullName, "Nguyễn Văn A");
    assert.equal(data.bookTitle, "Lập trình NodeJS");
});

test("extractBorrowData keeps provided fields and removes undefined values", () => {
    const service = new BorrowService({
        db: () => ({ collection: () => ({}) }),
    });

    const data = service.extractBorrowData({
        fullName: "Trần Thị B",
        studentId: "SV001",
        bookTitle: "Cơ sở dữ liệu",
        status: "approved",
        returnDate: undefined,
    });

    assert.deepEqual(data, {
        fullName: "Trần Thị B",
        studentId: "SV001",
        bookTitle: "Cơ sở dữ liệu",
        status: "approved",
    });
});

test("updateStatus returns the updated document when the driver returns it directly", async () => {
    const updatedDocument = {
        _id: "507f1f77bcf86cd799439011",
        status: "approved",
    };

    const service = new BorrowService({
        db: () => ({
            collection: () => ({
                findOneAndUpdate: async () => updatedDocument,
            }),
        }),
    });

    const result = await service.updateStatus("507f1f77bcf86cd799439011", "approved");

    assert.deepEqual(result, updatedDocument);
});
