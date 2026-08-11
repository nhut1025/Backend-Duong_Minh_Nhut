const { ObjectId } = require("mongodb");

class BorrowService {
    constructor(client) {
        this.BorrowRegistration = client.db().collection("borrow_registrations");
    }

    extractBorrowData(payload) {
        const registration = {
            fullName: payload.fullName,
            studentId: payload.studentId,
            bookTitle: payload.bookTitle,
            borrowDate: payload.borrowDate,
            returnDate: payload.returnDate,
            status: payload.status || "pending",
        };

        Object.keys(registration).forEach(
            (key) => registration[key] === undefined && delete registration[key]
        );

        return registration;
    }

    async create(payload) {
        const registration = this.extractBorrowData(payload);
        const result = await this.BorrowRegistration.insertOne(registration);
        return {
            ...registration,
            _id: result.insertedId,
        };
    }

    async find(filter = {}) {
        const cursor = await this.BorrowRegistration.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        return await this.BorrowRegistration.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async updateStatus(id, status) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };

        const result = await this.BorrowRegistration.findOneAndUpdate(
            filter,
            { $set: { status } },
            { returnDocument: "after" }
        );

        if (!result) {
            return null;
        }

        return result.value || result;
    }
}

module.exports = BorrowService;
