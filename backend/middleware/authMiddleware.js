// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;

    const user = await User.findById(req.userId).select("-password").lean();
    if (!user) return res.status(401).json({ message: "User not found" });
    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid or expired", error: err.message });
  }
};

export const onlyManager = (req, res, next) => {
  if (req.userRole !== "manager") return res.status(403).json({ message: "Manager access required" });
  next();
};
