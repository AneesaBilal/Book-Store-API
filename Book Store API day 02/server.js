console.log("Server file started");
const express = require("express");
const app = express();

const bookRoutes = require("./routes/bookRoutes");

app.use(express.json());

// Routes
app.use("/books", bookRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});