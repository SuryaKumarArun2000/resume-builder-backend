require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const DB_URL = process.env.ATLAS_URL;
console.log("DB_URL", DB_URL);
// Middleware
app.use(cors());
app.use(express.json());

// const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// 🔗 MongoDB Connection
mongoose.connect(DB_URL)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("DB Error:", err));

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

// 📥 API - Save Resume
app.post("/saveResume", async (req, res) => {
  try {
    const newResume = new Resume(req.body);
    await newResume.save();
    res.status(200).json({ message: "Saved Successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error saving data" });
  }
});

// 📤 API - Get latest resume
// app.get("/getResume", async (req, res) => {
//   try {
//     const resume = await Resume.findOne().sort({ _id: -1 }); // latest entry
//     res.status(200).json(resume);
//   } catch (error) {
//     res.status(500).json({ error: "Error fetching data" });
//   }
// });

app.get("/getResume/:id", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: "Error fetching resume" });
  }
});

app.get("/getResumes", async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: "Error fetching resumes" });
  }
});
// 🚀 Start Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

