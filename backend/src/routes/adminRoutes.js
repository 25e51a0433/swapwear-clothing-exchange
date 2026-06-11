
import express from "express";
import User from "../models/User.js";
import Listing from "../models/Listing.js";
import SwapRequest from "../models/SwapRequest.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();
router.use(protect, adminOnly);

router.get("/analytics", async (req, res) => {
  const users = await User.countDocuments();
  const listings = await Listing.countDocuments();
  const swaps = await SwapRequest.countDocuments();
  const successfulSwaps = await SwapRequest.countDocuments({ status: "Completed" });
  const pendingSwaps = await SwapRequest.countDocuments({ status: "Pending" });
  const activeListings = await Listing.countDocuments({ available: true });

  res.json({
    publisher: "Mohammed Abdul Subur",
    users,
    listings,
    activeListings,
    swaps,
    successfulSwaps,
    pendingSwaps,
    conversionRate: swaps ? Math.round((successfulSwaps / swaps) * 100) : 0
  });
});

router.get("/users", async (req, res) => {
  res.json(await User.find().select("-password").sort("-createdAt"));
});

router.get("/listings", async (req, res) => {
  res.json(await Listing.find().populate("owner", "name email").sort("-createdAt"));
});

router.get("/swaps", async (req, res) => {
  res.json(await SwapRequest.find().populate("fromUser toUser", "name").populate("requestedItem offeredItem").sort("-createdAt"));
});

router.patch("/users/:id/block", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isBlocked: req.body.isBlocked }, { new: true }).select("-password");
  res.json(user);
});

router.patch("/listings/:id/flag", async (req, res) => {
  const listing = await Listing.findByIdAndUpdate(req.params.id, { flagged: req.body.flagged }, { new: true });
  res.json(listing);
});

export default router;
