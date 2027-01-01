const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      // Remove hyphens and spaces so the same ISBN cannot be saved twice
      set: (v) =>
        typeof v === "string" ? v.replace(/[-\s]/g, "").toUpperCase() : v,
      match: [/^(\d{9}[\dX]|\d{13})$/, "ISBN must have 10 or 13 digits"],
    },
    publishedYear: {
      type: Number,
      required: [true, "Published year is required"],
      min: [1000, "Published year must be 1000 or later"],
      validate: {
        validator: (v) => Number.isInteger(v) && v <= new Date().getFullYear(),
        message: "Published year must be a whole number, not in the future",
      },
    },
    available: { type: Boolean, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Book", bookSchema);
