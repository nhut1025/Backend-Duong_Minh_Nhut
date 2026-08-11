const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route");
const borrowRouter = require("./app/routes/borrow.route");
const bookRouter = require("./app/routes/book.route");
const ApiError = require("./app/api-error");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/contacts", contactsRouter);
app.use("/api/borrow", borrowRouter);
app.use("/api/books", bookRouter);
app.get("/", (req, res) => {
    res.json({ message: "Welcome to contact book application." });
});

// handle 404 response
app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

// define error-handling middleware last
app.use((err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;