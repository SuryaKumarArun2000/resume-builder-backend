require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const DB_URL = process.env.ATLAS_URL;

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// 🧾 Schema
const resumeSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  linkedin: String,
  objective: String,
  experience: Array,
  education: Array,
  skills: Array,
  interests: Array,
  image: String
});

const Resume = mongoose.model("Resume", resumeSchema);

app.get("/", (req, res) => {
  res.send("🚀 Resume Builder Backend is Running");
});

// 📥 Save Resume
app.post("/saveResume", async (req, res) => {
  try {
    const newResume = new Resume(req.body);
    await newResume.save();
    res.status(200).json({ message: "Saved Successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error saving data" });
  }
});

// 📤 Get one resume
app.get("/getResume/:id", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: "Error fetching resume" });
  }
});

// 📤 Get all resumes
app.get("/getResumes", async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: "Error fetching resumes" });
  }
});

// 🚀 Connect DB and Start Server
const PORT = process.env.PORT || 3000;

mongoose.connect(DB_URL)
  .then(() => {
    console.log("MongoDB Connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.log("DB Error:", err);
  });