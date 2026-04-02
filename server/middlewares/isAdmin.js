const express = require("express");

function isAdmin(req, res, next) {
  const token = req.headers.authorization.split(" ")[1]; // Assuming token is sent in the Authorization header
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  if (decoded.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
}

module.exports = {
  isAdmin,
};
