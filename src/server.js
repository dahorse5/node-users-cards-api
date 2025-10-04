import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

import app from "./app.js";

const PORT = process.env.PORT || 4000;

mongoose.set("strictQuery", true);
await mongoose.connect(process.env.MONGO_URI, { dbName: process.env.DB_NAME || "test" });

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
