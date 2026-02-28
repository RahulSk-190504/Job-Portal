const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const jobrouter = require("./routes/jobRoutes");

dotenv.config();
const app = express();

// Connect Database
connectdb();

// Middleware
app.use(cors());
app.use(express.json());

// Static folder
app.use("/uploads", express.static("upload"));

// Routes
app.use("/api/jobs", jobrouter);

// Root route (FIXED)
app.get("/", (req, res) => {
  res.send("API is working");
});

const port = process.env.PORT || 5800;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});