
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Listing from "./models/Listing.js";
import SwapRequest from "./models/SwapRequest.js";
import Message from "./models/Message.js";
import { calculateValue } from "./utils/valueCalculator.js";

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany();
  await Listing.deleteMany();
  await SwapRequest.deleteMany();
  await Message.deleteMany();

  await User.create({ name: "Admin", email: "admin@swapwear.com", password: "Admin123", city: "Hyderabad", role: "admin" });
  const maya = await User.create({ name: "Maya Sharma", email: "maya@example.com", password: "User123", city: "Hyderabad", phone: "9999999999" });
  const arjun = await User.create({ name: "Arjun Rao", email: "arjun@example.com", password: "User123", city: "Bengaluru", phone: "8888888888" });

  const listings = [
    { owner: maya._id, title: "Zara Denim Jacket", type: "Jacket", category: "Jacket", brand: "Zara", size: "M", condition: "Like New", city: "Hyderabad", imageUrl: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=900", description: "Stylish denim jacket in excellent condition." },
    { owner: maya._id, title: "H&M Floral Dress", type: "Dress", category: "Dress", brand: "H&M", size: "S", condition: "Good", city: "Hyderabad", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900", description: "Comfortable floral dress for casual wear." },
    { owner: arjun._id, title: "Nike Running Shoes", type: "Shoes", category: "Shoes", brand: "Nike", size: "9", condition: "Good", city: "Bengaluru", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", description: "Lightweight running shoes." },
    { owner: arjun._id, title: "Levis Blue Jeans", type: "Jeans", category: "Jeans", brand: "Levis", size: "32", condition: "Like New", city: "Hyderabad", imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900", description: "Classic blue jeans with premium fit." }
  ];

  for (const item of listings) item.estimatedValue = calculateValue(item);
  await Listing.insertMany(listings);

  console.log("Seed completed successfully");
  process.exit();
}

seed().catch(error => {
  console.error(error);
  process.exit(1);
});
