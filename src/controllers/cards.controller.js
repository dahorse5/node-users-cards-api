import Card from "../models/Card.js";

export async function list(req, res, next) {
  try {
    const cards = await Card.find().sort({ createdAt: -1 });
    res.json({ success: true, cards });
  } catch (e) {
    next(e);
  }
}

export async function myCards(req, res, next) {
  try {
    const cards = await Card.find({ userId: req.user._id });
    res.json({ success: true, cards });
  } catch (e) {
    next(e);
  }
}

export async function getOne(req, res, next) {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, card });
  } catch (e) {
    next(e);
  }
}

export async function create(req, res, next) {
  try {
    if (!req.user.isBusiness) {
      return res.status(403).json({ success: false, message: "Business only" });
    }
    const card = await Card.create({ ...req.body, userId: req.user._id });
    res.status(201).json({ success: true, card });
  } catch (e) {
    next(e);
  }
}

export async function update(req, res, next) {
  try {
    const card = await Card.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true },
    );
    if (!card) return res.status(404).json({ success: false, message: "Not found or forbidden" });
    res.json({ success: true, card });
  } catch (e) {
    next(e);
  }
}

export async function like(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const card = await Card.findById(id);
    if (!card) return res.status(404).json({ success: false, message: "Not found" });
    const idx = card.likes.findIndex((u) => String(u) === String(userId));
    if (idx >= 0) card.likes.splice(idx, 1);
    else card.likes.push(userId);
    await card.save();
    res.json({ success: true, likes: card.likes.length });
  } catch (e) {
    next(e);
  }
}

export async function remove(req, res, next) {
  try {
    const q = req.user.isAdmin
      ? { _id: req.params.id }
      : { _id: req.params.id, userId: req.user._id };
    const card = await Card.findOneAndDelete(q);
    if (!card) return res.status(404).json({ success: false, message: "Not found or forbidden" });
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
}
