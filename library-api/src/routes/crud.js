const express = require("express");

// Builds the five CRUD routes for a model, so Books and Members share one copy
module.exports = function crudRouter(Model, name) {
  const router = express.Router();

  const notFound = (res) =>
    res.status(404).json({ error: `${name} not found` });

  // The body must be a JSON object such as { "title": "..." }
  const requireBody = (req, res, next) => {
    const body = req.body;
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      Object.keys(body).length === 0
    ) {
      return res
        .status(400)
        .json({ error: "Send a JSON object in the request body" });
    }
    next();
  };

  // Keep only the fields defined in the schema (ignore _id, createdAt, etc.)
  const pickFields = (body) => {
    const blocked = ["_id", "__v", "createdAt", "updatedAt"];
    return Object.fromEntries(
      Object.entries(body).filter(
        ([key]) => Model.schema.paths[key] && !blocked.includes(key),
      ),
    );
  };

  // Create
  router.post("/", requireBody, async (req, res) => {
    const doc = await Model.create(pickFields(req.body));
    res.status(201).json(doc);
  });

  // Read all
  router.get("/", async (req, res) => {
    res.json(await Model.find().sort({ createdAt: -1 }));
  });

  // Read one
  router.get("/:id", async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return notFound(res);
    res.json(doc);
  });

  // Update
  router.put("/:id", requireBody, async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return notFound(res);

    const changes = pickFields(req.body);
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: "No valid fields to update" });
    }

    doc.set(changes);
    await doc.save(); // runs all schema validation
    res.json(doc);
  });

  // Delete
  router.delete("/:id", async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return notFound(res);
    res.json({ message: `${name} deleted` });
  });

  return router;
};
