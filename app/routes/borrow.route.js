const express = require("express");
const borrow = require("../controllers/borrow.controller");

const router = express.Router();

router.route("/")
    .get(borrow.findAll)
    .post(borrow.create);

router.route("/:id")
    .get(borrow.findOne)
    .patch(borrow.updateStatus);

module.exports = router;
