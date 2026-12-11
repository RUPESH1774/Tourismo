const mongoose = require("mongoose");

const members = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  identity: {
    type: String,
    enum: ["adhar", "pan", "passport", "driving"],
    required: true,
  },
  identityNumber: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phonenumber: {
    type: String,
    required: true,
  },
  Age: {
    type: Number,
    required: true,
  },
  userid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },

  tripid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "createtrip",

  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("addmembers", members);
