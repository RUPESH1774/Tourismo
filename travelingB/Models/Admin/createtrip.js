const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  userid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },

  tripType: {
    type: String,
    required: true,
    enum: ["international", "national"],
    default: "national",
  },

  triptypes: [{
    type: String,
    enum: ["Family", "Solo", "Friends", "Honeymoon", "Nature", "Trekking"],
    required: true
  }],

  tripride: [{
    type: String,
    enum: ["Car",
      "Bike",
      "Plane",
      "Boat",
      "Train",
      "Bus",
      "Scooter",
      "Campervan",
      "Ferry",
      "Helicopter",
      "Rideshare",
      "Walking",],
    required: true
  }],

  tripname: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  state: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },

  days: {
    type: Number,
    required: true,
  },

  nights: {
    type: Number,
    required: true,
  },

  details: [
    {
      type: String,
      required: true,
    },
  ],

  include: [
    {
      type: String,
      required: true,
    },
  ],

  information: [
    {
      type: String,
      required: true,
    },
  ],

  highlights: [
    {
      type: String,
      required: true,
    },
  ],
  
  itinerary: [
    {
      type: String,
      required: true,
    },
  ],
  facilities: [
    {
      type: String,
      required: true,
    },
  ],
  price: {
    type: Number,
    required: true,
  },
  mainimg: {
    data: Buffer,
    contentType: String,
  },

  bgimg: {
    data: Buffer,
    contentType: String,
  },

  images: [
    {
      data: Buffer,
      contentType: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("createtrip", tripSchema);
