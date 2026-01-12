import express from "express";
import Bid from "../models/Bid.js";
import Gig from "../models/Gig.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// POST /api/bids
router.post("/", auth, async (req, res) => {
  try {
    const { gigId, message, price } = req.body;
    const gig = await Gig.findById(gigId);
    if (!gig || gig.status !== "open")
      return res.status(400).json({ message: "Gig not open" });

    const bid = await Bid.create({
      gigId,
      freelancerId: req.user.id,
      message,
      price
    });
    res.status(201).json(bid);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/bids/:gigId  (owner only)

// GET /api/bids/me  (freelancer's own bids)
router.get("/me", auth, async (req, res) => {
  try {
    const bids = await Bid.find({ freelancerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate("gigId", "title");

    // return bids with populated gig under `gig` for convenience
    const out = bids.map((b) => {
      const obj = b.toObject();
      return { ...obj, gig: obj.gigId ? { _id: obj.gigId._id, title: obj.gigId.title } : null };
    });
    res.json(out);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/bids/:gigId  (owner only)
router.get("/:gigId", auth, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    if (String(gig.ownerId) !== String(req.user.id))
      return res.status(403).json({ message: "Not owner" });

    const bids = await Bid.find({ gigId: gig._id }).sort({ createdAt: -1 });
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/bids/me  (freelancer's own bids)
router.get("/me", auth, async (req, res) => {
  try {
    const bids = await Bid.find({ freelancerId: req.user.id }).sort({ createdAt: -1 });
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/bids/:bidId/hire
router.patch("/:bidId/hire", auth, async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    const gig = await Gig.findById(bid.gigId);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    if (String(gig.ownerId) !== String(req.user.id))
      return res.status(403).json({ message: "Not owner" });

    if (gig.status === "assigned")
      return res.status(400).json({ message: "Gig already assigned" });

    // simple atomic-ish logic (no transaction yet)
    await Gig.findByIdAndUpdate(gig._id, { status: "assigned" });
    await Bid.updateMany({ gigId: gig._id }, { status: "rejected" });
    const hired = await Bid.findByIdAndUpdate(
      bid._id,
      { status: "hired" },
      { new: true }
    );

    res.json({ message: "Freelancer hired", bid: hired });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
