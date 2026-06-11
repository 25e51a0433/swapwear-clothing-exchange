
import express from "express";
import Listing from "../models/Listing.js";
import { protect } from "../middleware/auth.js";
import { calculateValue } from "../utils/valueCalculator.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { city, category, search } = req.query;
  const filter = {};

  if (city) filter.city = new RegExp(city, "i");
  if (category) filter.category = new RegExp(category, "i");
  if (search) {
    filter.$or = [
      { title: new RegExp(search, "i") },
      { brand: new RegExp(search, "i") },
      { type: new RegExp(search, "i") }
    ];
  }

  const listings = await Listing.find(filter).populate("owner", "name city").sort("-createdAt");
  res.json(listings);
});

router.get("/mine", protect, async (req, res) => {
  const listings = await Listing.find({ owner: req.user._id }).sort("-createdAt");
  res.json(listings);
});

router.get("/:id", async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate("owner", "name city email phone");
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  res.json(listing);
});

router.post("/", protect, async (req, res) => {
  const listing = await Listing.create({ ...req.body, estimatedValue: calculateValue(req.body), owner: req.user._id });
  res.status(201).json(listing);
});

router.put("/:id", protect, async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: "Listing not found" });

  if (listing.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ message: "Permission denied" });

  Object.assign(listing, req.body);
  listing.estimatedValue = calculateValue(listing);
  await listing.save();
  res.json(listing);
});

router.delete("/:id", protect, async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: "Listing not found" });

  if (listing.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ message: "Permission denied" });

  await listing.deleteOne();
  res.json({ message: "Listing deleted" });
});

export default router;
