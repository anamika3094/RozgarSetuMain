const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const Consumer = require("../models/Consumer");


/* ================= REGISTER ================= */

router.post("/register", async (req, res) => {

  try {

    const { fullname, email, password, phoneNumber, address, city, pincode } = req.body;

    const existing = await Consumer.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const consumer = new Consumer({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,
      address,
      city,
      pincode
    });

    await consumer.save();

    res.json(consumer);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Server error" });

  }

});


/* ================= LOGIN ================= */

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const consumer = await Consumer.findOne({ email });

    if (!consumer) {
      return res.status(400).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, consumer.password);

    if (!match) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    res.json(consumer);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Server error" });

  }

});


module.exports = router;