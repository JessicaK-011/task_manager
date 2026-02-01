const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// middleware
app.use(cors());              // allow frontend requests
app.use(express.json());      // parse JSON bodies

// test route (keep this)
app.get("/ping", (req, res) => {
  res.send("pong");
});

// routes
app.use("/api/tasks", taskRoutes);

// database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Mongo error:", err));

// server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
