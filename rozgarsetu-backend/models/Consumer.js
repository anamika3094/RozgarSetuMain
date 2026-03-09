const mongoose = require("mongoose");

const consumerSchema = new mongoose.Schema(
{
  fullname: String,
  email: String,
  password: String,
  phoneNumber: Number,
  address: String,
  city: String,
  pincode: Number
},
{ timestamps:true }
);

module.exports = mongoose.model("Consumer", consumerSchema);