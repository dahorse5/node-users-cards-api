import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

import mongoose from "mongoose";
import User from "./models/User.js";

async function run() {
  try {
    const uri = process.env.MONGO_URI;
    const dbName = process.env.DB_NAME || "node_project";
    if (!uri) throw new Error("MONGO_URI not set in .env");

    await mongoose.connect(uri, { dbName });
    console.log("Connected to DB:", dbName);

    const email = "admin@mail.com";
    const res = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { $set: { loginAttempts: 0, lockUntil: null } },
      { new: true }
    );

    if (!res) {
      console.log("User not found:", email);
    } else {
      console.log("Unlocked user:", res.email, "loginAttempts:", res.loginAttempts, "lockUntil:", res.lockUntil);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Unlock failed:", err);
    process.exit(1);
  }
}

run();
