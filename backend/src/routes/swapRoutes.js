
import express from "express";
import SwapRequest from "../models/SwapRequest.js";
import Listing from "../models/Listing.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const { requestedItem, offeredItem, message, exchangeMode, courierNote } = req.body;

  const requested = await Listing.findById(requestedItem);
  const offered = await Listing.findById(offeredItem);

  if (!requested || !offered) return res.status(404).json({ message: "Item not found" });

  const swap = await SwapRequest.create({
    fromUser: req.user._id,
    toUser: requested.owner,
    requestedItem,
    offeredItem,
    message,
    exchangeMode,
    courierNote
  });

  res.status(201).json(swap);
});

router.get("/", protect, async (req, res) => {
  const swaps = await SwapRequest.find({ $or: [{ fromUser: req.user._id }, { toUser: req.user._id }] })
    .populate("fromUser toUser", "name email city")
    .populate("requestedItem offeredItem")
    .sort("-createdAt");

  res.json(swaps);
});

router.patch("/:id/status", protect, async (req, res) => {
  const swap = await SwapRequest.findById(req.params.id);
  if (!swap) return res.status(404).json({ message: "Swap request not found" });

  const allowed = [swap.fromUser.toString(), swap.toUser.toString()].includes(req.user._id.toString()) || req.user.role === "admin";
  if (!allowed) return res.status(403).json({ message: "Permission denied" });

  swap.status = req.body.status;
  await swap.save();

  if (swap.status === "Completed") {
    await Listing.findByIdAndUpdate(swap.requestedItem, { available: false });
    await Listing.findByIdAndUpdate(swap.offeredItem, { available: false });
  }

  res.json(swap);
});

export default router;
