import express from "express";
import Gig from "../models/Gig.js";
import { auth, optionalAuth } from "../middleware/auth.js";

const router = express.Router();

// GET /api/gigs?search=&mine=true
router.get("/", optionalAuth, async (req, res) => {
  try {
    const { search, mine } = req.query;
    let query = {};

    if (String(mine) === "true") {
      // require authentication for mine=true
      if (!req.user) return res.status(401).json({ message: "Not authenticated" });
      query.ownerId = req.user.id;
    } else {
      // default: only open gigs
      query.status = "open";
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const gigs = await Gig.find(query).sort({ createdAt: -1 });
    res.json(gigs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/gigs
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, budget } = req.body;
    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.user.id
    });
    res.status(201).json(gig);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// helper: get single gig
router.get("/:id", async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    res.json(gig);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
