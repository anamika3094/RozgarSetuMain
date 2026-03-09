const mongoose = require("mongoose");

const workerSchema = new mongoose.Schema(
  {
    fullname: String,
    phoneNumber: Number,
    password: String,
    skills: String,
    address: String,
    city: String,
    pincode: Number,
    avaliability: String, // ⚠ keep same spelling as DB
    experienceYears: Number,
    profilePhoto: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Worker", workerSchema);
