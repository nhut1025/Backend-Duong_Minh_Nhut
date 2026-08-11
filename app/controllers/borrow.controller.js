const BorrowService = require("../services/borrow.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

const allowedStatuses = ["pending", "approved", "rejected", "returned"];

exports.create = async (req, res, next) => {
    if (!req.body?.fullName || !req.body?.bookTitle) {
        return next(new ApiError(400, "Full name and book title are required"));
    }

    try {
        const borrowService = new BorrowService(MongoDB.client);
        const document = await borrowService.create(req.body);
        return res.status(201).send(document);
    } catch (error) {
        return next(
            new ApiError(500, "An error occurred while creating the borrow registration")
        );
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const borrowService = new BorrowService(MongoDB.client);
        const { status } = req.query;
        const documents = status
            ? await borrowService.find({ status })
            : await borrowService.find({});
        return res.send(documents);
    } catch (error) {
        return next(
            new ApiError(500, "An error occurred while retrieving borrow registrations")
        );
    }
};

exports.findOne = async (req, res, next) => {
    try {
        const borrowService = new BorrowService(MongoDB.client);
        const document = await borrowService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Borrow registration not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(
            new ApiError(
                500,
                `Error retrieving borrow registration with id=${req.params.id}`
            )
        );
    }
};

exports.updateStatus = async (req, res, next) => {
    const { status } = req.body;

    if (!status || !allowedStatuses.includes(status)) {
        return next(
            new ApiError(400, "Status must be one of: pending, approved, rejected, returned")
        );
    }

    try {
        const borrowService = new BorrowService(MongoDB.client);
        const document = await borrowService.updateStatus(req.params.id, status);
        if (!document) {
            return next(new ApiError(404, "Borrow registration not found"));
        }
        return res.send({ message: "Borrow registration status was updated successfully" });
    } catch (error) {
        return next(
            new ApiError(
                500,
                `Error updating borrow registration with id=${req.params.id}`
            )
        );
    }
};
