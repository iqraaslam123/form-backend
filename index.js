const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const Student = require("./models/Student");

const app = express();
const PORT = process.env.PORT || 5000; // ✅ Pehle define karo

// Middleware
app.use(express.json());
app.use(cors({
  origin: "https://form-frontend-two.vercel.app",  // ← yahan
  methods: ["GET", "POST", "DELETE"],
  credentials: false
}));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.log(err));

// API Routes
app.post("/api/admission", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({ message: "Admission Form Submitted Successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});

// Root route
app.get("/", (req, res) => res.send("Backend is running..."));

// ✅ Sirf ek baar listen
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;