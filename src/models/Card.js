import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  { state: String, country: String, city: String, street: String, houseNumber: String, zip: String },
  { _id: false },
);

const cardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    web: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    imageAlt: { type: String, trim: true },
    address: { type: addressSchema, default: {} },
    userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    likes: [{ type: mongoose.Types.ObjectId, ref: "User" }],
    bizNumber: { type: Number, unique: true, sparse: true },
  },
  { timestamps: true },
);

export default mongoose.model("Card", cardSchema);
