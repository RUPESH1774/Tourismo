const mongoose = require("mongoose");
const Booking = require("../../Models/User/booking");
const getRazorpayClient = require("./razorpayClient");
const {
  getBookingSelection,
  getMemberIdsDigest,
} = require("./bookingSelection");

exports.createorder = async (req, res) => {
  try {
    if (req.user?.role !== "user") {
      return res.status(403).json({ message: "Only users can create bookings." });
    }

    const { tripId, memberIds } = req.body;
    const selection = await getBookingSelection(
      req.user.id,
      tripId,
      memberIds,
    );
    const { client, keyId } = getRazorpayClient();
    const bookingId = new mongoose.Types.ObjectId();
    const order = await client.orders.create({
      amount: selection.amountInPaise,
      currency: "INR",
      receipt: `booking_${bookingId.toString()}`,
      notes: {
        bookingId: bookingId.toString(),
        userId: req.user.id,
      },
    });

    const description = Array.isArray(selection.trip.details)
      ? selection.trip.details.filter(Boolean).join(" ")
      : "";

    await Booking.create({
      _id: bookingId,
      user: req.user.id,
      trip: selection.trip._id,
      memberIds: selection.memberIds,
      tripName: selection.trip.tripname,
      destination: [selection.trip.location, selection.trip.country]
        .filter(Boolean)
        .join(", "),
      durationDays: selection.trip.days || selection.trip.duration,
      durationNights: selection.trip.nights,
      description: description.slice(0, 2000),
      travelerCount: selection.travelerCount,
      totalPrice: selection.totalPrice,
      currency: "INR",
      razorpayOrderId: order.id,
    });

    return res.status(201).json({
      message: "Payment order created.",
      order,
      keyId,
      bookingId: bookingId.toString(),
    });
  } catch (error) {
    if (error.statusCode && error.statusCode !== 401) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    if (error.statusCode === 401 || error.status === 401) {
      return res.status(502).json({
        message:
          "Payment provider authentication failed. Verify that RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET belong to the same Razorpay account.",
      });
    }

    console.error("Unable to create payment order:", error.message);
    return res.status(500).json({ message: "Unable to create payment order." });
  }
};
