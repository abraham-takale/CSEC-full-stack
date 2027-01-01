require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const app = require("./src/app");

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/library";

async function start() {
  await mongoose.connect(MONGO_URI);
  // Make sure the unique indexes exist before accepting requests
  await Promise.all(
    Object.values(mongoose.models).map((model) => model.init()),
  );
  console.log("Connected to MongoDB");
  app.listen(PORT, (error) => {
    if (error) throw error;
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start:", err.message);
  process.exit(1);
});
