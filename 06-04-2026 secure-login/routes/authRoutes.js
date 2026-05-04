const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

const SECRET_KEY = "mysecretkey";

// ✅ SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();
    res.status(201).json({ message: "User created" });

  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found");

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send("Invalid credentials");

    // Create JWT
    const token = jwt.sign(
      { id: user._id },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ token });

  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;