const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
{
  worker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Worker",
    required: true,
  },

  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    default: null,
  },

  consumer:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Consumer"
},

  description: {
    type: String
  },

  location: {
    type: String
  },

  date: {
    type: Date
  },

  status: {
    type: String,
    default: "Pending",
  },

  bookingDate: {
    type: Date,
    default: Date.now,
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);