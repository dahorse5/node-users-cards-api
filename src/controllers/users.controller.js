import bcrypt from "bcryptjs";

import User from "../models/User.js";
import { signUserToken } from "../utils/jwt.js";

const LOCK_MS = 24 * 60 * 60 * 1000;

export async function register(req, res, next) {
  try {
    const user = await User.create(req.body);
    const token = signUserToken(user);
    res.status(201).json({ success: true, user, token });
  } catch (e) {
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email: String(email).toLowerCase() });
    if (!u) return res.status(401).json({ success: false, message: "Invalid credentials" });

    if (u.lockUntil && u.lockUntil > Date.now()) {
      return res.status(423).json({ success: false, message: "Account locked. Try later." });
    }

    const ok = await u.comparePassword(password);
    if (!ok) {
      u.loginAttempts = (u.loginAttempts || 0) + 1;
      if (u.loginAttempts >= 3) {
        u.lockUntil = new Date(Date.now() + LOCK_MS);
        u.loginAttempts = 0;
      }
      await u.save();
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    u.loginAttempts = 0;
    u.lockUntil = null;
    await u.save();

    const token = signUserToken(u);
    res.json({ success: true, user: u, token });
  } catch (e) {
    next(e);
  }
}

export async function getAll(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (e) {
    next(e);
  }
}

export async function getOne(req, res, next) {
  try {
    const { id } = req.params;
    if (!req.user.isAdmin && String(req.user._id) !== id) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, user });
  } catch (e) {
    next(e);
  }
}

export async function update(req, res, next) {
  try {
    const { id } = req.params;
    if (String(req.user._id) !== id && !req.user.isAdmin) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    if (req.body.password) req.body.password = await bcrypt.hash(req.body.password, 10);
    const user = await User.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, user });
  } catch (e) {
    next(e);
  }
}

export async function toggleBusiness(req, res, next) {
  try {
    const { id } = req.params;
    if (String(req.user._id) !== id) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    user.isBusiness = !user.isBusiness;
    await user.save();
    res.json({ success: true, user });
  } catch (e) {
    next(e);
  }
}

export async function removeUser(req, res, next) {
  try {
    const { id } = req.params;
    if (String(req.user._id) !== id && !req.user.isAdmin) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, user });
  } catch (e) {
    next(e);
  }
}
