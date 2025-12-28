require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const postRoute = require("./routes/post.route.js");

const app = express();
const port = process.env.PORT || 3030;

// 🔹 Middleware
app.use(cors({
  origin: "http://localhost:4000", // frontend portingiz (React / Vite)
}));
app.use(express.json());

// 🔹 Router
app.use("/api", postRoute);

// 🔹 MongoDB ulanish va server start
const starter = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected ✅");

    app.listen(port, () => {
      console.log("Server is running on port " + port);
    });
  } catch (error) {
    console.error("MongoDB ERROR:", error.message);
  }
};

starter();
