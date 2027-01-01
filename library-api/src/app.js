const express = require("express");
const Book = require("./models/Book");
const Member = require("./models/Member");
const crudRouter = require("./routes/crud");
const { errorHandler } = require("./middleware");

const app = express();
app.use(express.json());

app.get("/", (req, res) =>
  res.json({ message: "Library Management System API" }),
);
app.use("/api/books", crudRouter(Book, "Book"));
app.use("/api/members", crudRouter(Member, "Member"));

app.use((req, res) => res.status(404).json({ error: "Route not found" }));
app.use(errorHandler);

module.exports = app;
