
import express from "express";
import Message from "../models/Message.js";
import SwapRequest from "../models/SwapRequest.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/:swapId", protect, async (req, res) => {
  const swap = await SwapRequest.findById(req.params.swapId);
  if (!swap) return res.status(404).json({ message: "Swap not found" });

  const allowed = [swap.fromUser.toString(), swap.toUser.toString()].includes(req.user._id.toString()) || req.user.role === "admin";
  if (!allowed) return res.status(403).json({ message: "Permission denied" });

  const messages = await Message.find({ swapRequest: req.params.swapId }).populate("sender", "name").sort("createdAt");
  res.json(messages);
});

router.post("/:swapId", protect, async (req, res) => {
  const swap = await SwapRequest.findById(req.params.swapId);
  if (!swap) return res.status(404).json({ message: "Swap not found" });

  const allowed = [swap.fromUser.toString(), swap.toUser.toString()].includes(req.user._id.toString()) || req.user.role === "admin";
  if (!allowed) return res.status(403).json({ message: "Permission denied" });

  const message = await Message.create({ swapRequest: req.params.swapId, sender: req.user._id, text: req.body.text });
  res.status(201).json(await message.populate("sender", "name"));
});

export default router;
