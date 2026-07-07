exports.getBooks = (req, res) => {
    res.json({ message: "Books retrieved successfully." });
};

exports.addBook = (req, res) => {
    res.json({ message: "Book added successfully." });
};

exports.updateBook = (req, res) => {
    res.json({ message: "Book updated successfully." });
};

exports.deleteBook = (req, res) => {
    res.json({ message: "Book deleted successfully." });
};