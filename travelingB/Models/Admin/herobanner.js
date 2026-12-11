const mongoose = require("mongoose");

const heroBannerSchema = new mongoose.Schema({
  image: {
    type: Buffer,
    required: true,
  },
  contentType: {
    type: String,
    required: true,
  },
  altText: {
    type: String,
    trim: true,
    maxlength: 140,
    default: "Tourismo travel destination",
  },
  order: {
    type: Number,
    required: true,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("heroBanner", heroBannerSchema);
