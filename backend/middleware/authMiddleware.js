const jwt = require("jsonwebtoken");
const Admin = require("../models/admin");
const Teacher = require("../models/teacher");
const Student = require("../models/student");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.role = decoded.role;

    if (decoded.role === "admin") {
      req.user = await Admin.findById(decoded.id).select("-password");
    } else if (decoded.role === "teacher") {
      req.user = await Teacher.findById(decoded.id).select("-password");
    } else if (decoded.role === "student") {
      req.user = await Student.findById(decoded.id).select("-password");
    } else {
      return res.status(403).json({ message: "Invalid role" });
    }

    if (!req.user) return res.status(401).json({ message: "User not found" });

    next();
  } catch (error) {
    res.status(401).json({ message: "Token verification failed" });
  }
};

// Restrict to Admin Only
const onlyAdmin = (req, res, next) => {
  if (req.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

module.exports = { protect, onlyAdmin };
