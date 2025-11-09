// backend/src/routes/auth.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "Email & password required" });

    const user = await User.findOne({ email });
if (!user) return res.status(401).json({ error: "Invalid credentials" });

const hashed = user.passwordHash;
const ok = await bcrypt.compare(password, hashed);
if (!ok) return res.status(401).json({ error: "Invalid credentials" });


    // const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "devsecret", { expiresIn: "8h" });
    const token = jwt.sign(
  { id: user._id, role: user.role || 'admin' },
  process.env.JWT_SECRET || 'devsecret',
  { expiresIn: '8h' }
);
    res.json({ token });
  } catch (err) {
    console.error("auth/login error", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
