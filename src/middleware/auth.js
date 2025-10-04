import jwt from "jsonwebtoken";

export default function auth(required = true) {
  return (req, res, next) => {
    const h = req.headers.authorization || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : null;

    if (!token) {
      return required
        ? res.status(401).json({ success: false, message: "No token" })
        : next();
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = {
        _id: payload._id,
        isBusiness: payload.isBusiness,
        isAdmin: payload.isAdmin,
      };
      next();
    } catch {
      res.status(401).json({ success: false, message: "Invalid token" });
    }
  };
}

export function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) return res.status(403).json({ success: false, message: "Admin only" });
  next();
}
