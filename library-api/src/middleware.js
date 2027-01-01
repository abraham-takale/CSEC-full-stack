// Turns errors into clear JSON responses, so the server does not crash
function errorHandler(err, req, res, next) {
  // Body is not valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }

  // Schema validation failed
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) =>
      e.name === "CastError" ? `${e.path} has the wrong type` : e.message,
    );
    return res.status(400).json({ error: "Validation failed", details });
  }

  // The id in the URL is not a valid MongoDB id
  if (err.name === "CastError") {
    return res.status(400).json({ error: `Invalid ${err.path}` });
  }

  // Duplicate ISBN or email
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "value";
    return res
      .status(400)
      .json({ error: `A record with this ${field} already exists` });
  }

  // Other client errors from Express (for example, body too large)
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
}

module.exports = { errorHandler };
