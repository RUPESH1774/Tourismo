const mongoose = require("mongoose");

const bookingRequestSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
    },
    requestedDate: Date,
    requestedAt: Date,
    reviewedAt: Date,
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
  },
  { _id: false },
);

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "createtrip",
      required: true,
    },
    memberIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "addmembers",
      },
    ],
    tripName: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    durationDays: {
      type: Number,
      required: true,
    },
    durationNights: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    travelerCount: {
      type: Number,
      required: true,
      min: 1,
    },
    travelDate: {
      type: Date,
      default: null,
    },
    dateChangeRequest: {
      type: bookingRequestSchema,
      default: undefined,
    },
    cancellationRequest: {
      type: bookingRequestSchema,
      default: undefined,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      enum: ["INR"],
      default: "INR",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["created", "authorized", "captured", "failed"],
      default: "created",
    },
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
    },
    razorpayPaymentId: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  { timestamps: true },
);

bookingSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("booking", bookingSchema);
