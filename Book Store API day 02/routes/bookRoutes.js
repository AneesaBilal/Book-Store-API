const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

// GET
router.get("/", bookController.getBooks);

// POST
router.post("/", bookController.addBook);

// PUT
router.put("/:id", bookController.updateBook);

// DELETE
router.delete("/:id", bookController.deleteBook);

module.exports = router;