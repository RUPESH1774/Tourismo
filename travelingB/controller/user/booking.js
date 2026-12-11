const crypto = require("crypto");
const mongoose = require("mongoose");
const Booking = require("../../Models/User/booking");
const getRazorpayClient = require("../Payment/razorpayClient");

const isValidSignature = (orderId, paymentId, signature, keySecret) => {
  if (typeof signature !== "string" || !/^[a-f\d]{64}$/i.test(signature)) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest();
  const received = Buffer.from(signature, "hex");

  return (
    expected.length === received.length &&
    crypto.timingSafeEqual(expected, received)
  );
};

const serializeBooking = (booking) => {
  const trip = booking.trip;
  const tripImage = trip?.mainimg?.data
    ? `data:${trip.mainimg.contentType};base64,${trip.mainimg.data.toString("base64")}`
    : null;

  return {
    _id: booking._id,
    status: booking.status,
    paymentStatus: booking.paymentStatus,
    totalPrice: booking.totalPrice,
    currency: booking.currency,
    travelerCount: booking.travelerCount,
    createdAt: booking.createdAt,
    travelDate: booking.travelDate,
    dateChangeRequest: booking.dateChangeRequest?.status
      ? {
          status: booking.dateChangeRequest.status,
          requestedDate: booking.dateChangeRequest.requestedDate,
          requestedAt: booking.dateChangeRequest.requestedAt,
          reviewedAt: booking.dateChangeRequest.reviewedAt,
        }
      : null,
    cancellationRequest: booking.cancellationRequest?.status
      ? {
          status: booking.cancellationRequest.status,
          requestedAt: booking.cancellationRequest.requestedAt,
          reviewedAt: booking.cancellationRequest.reviewedAt,
        }
      : null,
    paymentId: booking.razorpayPaymentId,
    travelers: (booking.memberIds || []).filter(Boolean).map((member) => ({
      _id: member._id,
      name: member.name,
      email: member.email,
      phonenumber: member.phonenumber,
      age: member.Age,
      identity: member.identity,
    })),
    trip: {
      _id: trip?._id || null,
      tripname: trip?.tripname || booking.tripName,
      location: trip?.location || booking.destination,
      country: trip?.country || "",
      duration: trip?.duration || booking.durationDays,
      days: trip?.days || booking.durationDays,
      nights: trip?.nights ?? booking.durationNights,
      details: Array.isArray(trip?.details)
        ? trip.details.filter(Boolean).join(" ")
        : booking.description,
      mainimg: tripImage,
    },
  };
};

exports.createBooking = async (req, res) => {
  try {
    if (req.user?.role !== "user") {
      return res.status(403).json({ message: "Only users can create bookings." });
    }

    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
    } = req.body;

    if (
      typeof orderId !== "string" ||
      !/^order_[a-z\d]+$/i.test(orderId) ||
      typeof paymentId !== "string" ||
      !/^pay_[a-z\d]+$/i.test(paymentId) ||
      typeof signature !== "string"
    ) {
      return res.status(400).json({ message: "Payment verification data is required." });
    }

    const { client, keySecret } = getRazorpayClient();
    if (!isValidSignature(orderId, paymentId, signature, keySecret)) {
      return res.status(400).json({ message: "Payment signature is invalid." });
    }

    const booking = await Booking.findOne({
      razorpayOrderId: orderId,
      user: req.user.id,
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking order was not found." });
    }

    if (booking.razorpayPaymentId) {
      if (booking.razorpayPaymentId !== paymentId) {
        return res.status(409).json({ message: "This order has already been paid." });
      }

      return res.status(200).json({
        message: "Booking payment was already verified.",
        booking: serializeBooking(
          await booking.populate([
            {
              path: "trip",
              select: "tripname location country duration days nights details mainimg",
            },
            {
              path: "memberIds",
              select: "name email phonenumber Age identity",
            },
          ]),
        ),
      });
    }

    const [order, payment] = await Promise.all([
      client.orders.fetch(orderId),
      client.payments.fetch(paymentId),
    ]);

    if (
      order.id !== orderId ||
      order.notes?.bookingId !== booking._id.toString() ||
      order.notes?.userId !== req.user.id ||
      order.amount !== Math.round(booking.totalPrice * 100) ||
      order.currency !== booking.currency ||
      payment.order_id !== orderId ||
      payment.amount !== order.amount ||
      payment.currency !== order.currency ||
      !["authorized", "captured"].includes(payment.status)
    ) {
      return res.status(400).json({ message: "Payment details could not be verified." });
    }

    booking.razorpayPaymentId = paymentId;
    booking.paymentStatus = payment.status;
    booking.status = payment.status === "captured" ? "confirmed" : "pending";
    await booking.save();
    await booking.populate([
      {
        path: "trip",
        select: "tripname location country duration days nights details mainimg",
      },
      {
        path: "memberIds",
        select: "name email phonenumber Age identity",
      },
    ]);

    return res.status(201).json({
      message: "Payment verified and booking saved.",
      booking: serializeBooking(booking),
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    console.error("Unable to verify booking payment:", error.message);
    return res.status(500).json({ message: "Unable to verify booking payment." });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    if (req.user?.role !== "user") {
      return res.status(403).json({ message: "Only users can view bookings." });
    }

    const bookings = await Booking.find({
      user: req.user.id,
      paymentStatus: { $in: ["authorized", "captured"] },
    })
      .sort({ createdAt: -1 })
      .populate(
        "trip",
        "tripname location country duration days nights details mainimg",
      )
      .populate("memberIds", "name email phonenumber Age identity");

    return res.status(200).json({
      count: bookings.length,
      bookings: bookings.map(serializeBooking),
    });
  } catch (error) {
    console.error("Unable to load user bookings:", error.message);
    return res.status(500).json({ message: "Unable to load bookings." });
  }
};

const loadChangeableBooking = async (req, res) => {
  if (req.user?.role !== "user") {
    res.status(403).json({ message: "Only users can update their bookings." });
    return null;
  }

  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid booking ID." });
    return null;
  }

  const booking = await Booking.findOne({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!booking) {
    res.status(404).json({ message: "Booking not found." });
    return null;
  }

  if (
    booking.status === "cancelled" ||
    !["authorized", "captured"].includes(booking.paymentStatus)
  ) {
    res.status(409).json({
      message: "Only active, paid bookings can be changed or cancelled.",
    });
    return null;
  }

  return booking;
};

const isFutureDateOnly = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return false;
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return date > today;
};

exports.requestBookingDateChange = async (req, res) => {
  try {
    if (!isFutureDateOnly(req.body?.requestedDate)) {
      return res.status(400).json({
        message: "Choose a valid future date for the date-change request.",
      });
    }

    const booking = await loadChangeableBooking(req, res);
    if (!booking) {
      return;
    }

    if (
      booking.dateChangeRequest?.status === "pending" ||
      booking.cancellationRequest?.status === "pending"
    ) {
      return res.status(409).json({
        message: "Resolve the existing booking request before submitting another.",
      });
    }

    booking.dateChangeRequest = {
      status: "pending",
      requestedDate: new Date(`${req.body.requestedDate}T00:00:00.000Z`),
      requestedAt: new Date(),
    };
    await booking.save();

    return res.status(200).json({
      message: "Date-change request sent to the admin for review.",
    });
  } catch (error) {
    console.error("Unable to submit booking date-change request:", error.message);
    return res.status(500).json({
      message: "Unable to submit the date-change request.",
    });
  }
};

exports.requestBookingCancellation = async (req, res) => {
  try {
    const booking = await loadChangeableBooking(req, res);
    if (!booking) {
      return;
    }

    if (
      booking.cancellationRequest?.status === "pending" ||
      booking.dateChangeRequest?.status === "pending"
    ) {
      return res.status(409).json({
        message: "Resolve the existing booking request before submitting another.",
      });
    }

    booking.cancellationRequest = {
      status: "pending",
      requestedAt: new Date(),
    };
    await booking.save();

    return res.status(200).json({
      message:
        "Cancellation request sent to the admin. Refund eligibility will be reviewed separately.",
    });
  } catch (error) {
    console.error("Unable to submit booking cancellation request:", error.message);
    return res.status(500).json({
      message: "Unable to submit the cancellation request.",
    });
  }
};
