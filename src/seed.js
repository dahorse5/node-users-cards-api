import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

import mongoose from "mongoose";

import Card from "./models/Card.js";
import User from "./models/User.js";

async function run() {
  try {
    const uri = process.env.MONGO_URI;
    const dbName = process.env.DB_NAME || "test";
    if (!uri) throw new Error("MONGO_URI not set in .env");
    await mongoose.connect(uri, { dbName });
    console.log("Connected to MongoDB:", dbName);

    await User.deleteMany({});
    await Card.deleteMany({});

    const [regular, business] = await User.create([
      { name: "Regular User", email: "user@mail.com", password: "123456", isBusiness: false, isAdmin: false },
      { name: "Business User", email: "biz@mail.com", password: "123456", isBusiness: true, isAdmin: false },
    ]);
    const admin = await User.create({ name: "Admin User", email: "admin@mail.com", password: "123456", isBusiness: false, isAdmin: true });

    await Card.create([
      { title: "Card A", description: "A", userId: business._id, bizNumber: 100001 },
      { title: "Card B", description: "B", userId: business._id, bizNumber: 100002 },
      { title: "Card C", description: "C", userId: business._id, bizNumber: 100003 }
    ]);

    console.log("✅ Seeded 3 users and 3 cards");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  }
}

run();
