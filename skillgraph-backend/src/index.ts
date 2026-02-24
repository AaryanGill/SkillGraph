import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import User from "./models/User";
import analyzeRoute from "./routes/analyze";
import { compareRoles } from "./utils/compareEngine";

const app = express();
app.use(cors());
app.use(express.json());

// Replace with your actual MongoDB connection string (e.g., from MongoDB Atlas)
const MONGO_URI = "mongodb://localhost:27017/skillgraph";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Neural Database Connected"))
  .catch(err => console.error("Database Connection Error:", err));

// --- AUTHENTICATION ROUTES ---

// 1. Registration: Create a new neural identity
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Identifier already exists." });
    }

    const user = new User({ email, password });
    await user.save();
    res.status(201).json({ message: "Neural identity created successfully." });
  } catch (err) {
    res.status(500).json({ error: "System failure during registration." });
  }
});

// 2. Login: Authenticate system access
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    
    if (user) {
      res.json({ success: true, message: "Neural sync complete." });
    } else {
      res.status(401).json({ error: "Neural sync failed. Invalid credentials." });
    }
  } catch (err) {
    res.status(500).json({ error: "System failure during login." });
  }
});

// --- CORE LOGIC ROUTES ---

app.use("/analyze", analyzeRoute);

app.post("/compare", (req, res) => {
  const { roleA, roleB, skills } = req.body;
  try {
    const comparisonResult = compareRoles(roleA, roleB, skills);
    res.json(comparisonResult);
  } catch (error) {
    console.error("Comparison Error:", error);
    res.status(400).json({ error: "Could not compare roles" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`SkillGraph AI backend running on port ${PORT}`);
});