
import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  type: { type: String, required: true },
  category: { type: String, required: true },
  brand: { type: String, required: true },
  size: { type: String, required: true },
  condition: { type: String, enum: ["New", "Like New", "Good", "Fair"], required: true },
  imageUrl: String,
  description: String,
  city: { type: String, required: true },
  estimatedValue: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
  flagged: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Listing", listingSchema);
