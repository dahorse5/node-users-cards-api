// src/diagnose.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env reliably from project root
dotenv.config({ path: path.join(__dirname, "../.env") });

(async () => {
try {
    const uri = process.env.MONGO_URI;
    const dbName = process.env.DB_NAME || "node_project";
    if (!uri) throw new Error("MONGO_URI not found in .env");

    console.log("Connecting to MongoDB...");
    await mongoose.connect(uri, { dbName });

    console.log("✅ Connected successfully!");
    console.log("Database name:", dbName);
    console.log("Connection host:", mongoose.connection.host);

    await mongoose.disconnect();
    console.log("Disconnected cleanly.");
    process.exit(0);
} catch (err) {
    console.error("❌ Connection failed:");
    console.error(err.message);
    process.exit(1);
}
})();
