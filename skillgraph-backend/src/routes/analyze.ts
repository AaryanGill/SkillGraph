import express from "express";
import { analyzeSkills } from "../utils/skillEngine";

const router = express.Router();

router.post("/", (req, res) => {
  const { role, skills } = req.body;

  try {
    const result = analyzeSkills(role, skills);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;