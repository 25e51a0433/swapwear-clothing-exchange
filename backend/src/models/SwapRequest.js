
import mongoose from "mongoose";

const swapRequestSchema = new mongoose.Schema({
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  toUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  requestedItem: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
  offeredItem: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
  message: String,
  exchangeMode: { type: String, enum: ["Local Meetup", "Courier"], default: "Local Meetup" },
  courierNote: String,
  status: { type: String, enum: ["Pending", "Accepted", "Rejected", "Completed", "Disputed"], default: "Pending" }
}, { timestamps: true });

export default mongoose.model("SwapRequest", swapRequestSchema);
