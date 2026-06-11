
import express from "express";
import { calculateValue } from "../utils/valueCalculator.js";

const router = express.Router();

router.post("/calculate", (req, res) => {
  res.json({ estimatedValue: calculateValue(req.body) });
});

router.post("/compare", (req, res) => {
  const first = calculateValue(req.body.first);
  const second = calculateValue(req.body.second);
  const difference = Math.abs(first - second);
  let suggestion = "Needs negotiation";
  if (difference <= 200) suggestion = "Excellent fair swap";
  else if (difference <= 600) suggestion = "Good swap with minor difference";
  res.json({ first, second, difference, suggestion });
});

export default router;
