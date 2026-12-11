const Booking = require("../../Models/User/booking");
const mongoose = require("mongoose");

const maskIdentityNumber = (identityNumber) => {
  if (!identityNumber) {
    return "";
  }

  const value = String(identityNumber);
  return `${"*".repeat(Math.max(0, value.length - 4))}${value.slice(-4)}`;
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .sort({ createdAt: -1 })
      .populate("user", "name email phonenumber gender")
      .populate("trip", "tripname location country days nights duration")
      .populate(
        "memberIds",
        "name email phonenumber Age identity identityNumber",
      );

    return res.status(200).json({
      count: bookings.length,
      bookings: bookings.map((booking) => ({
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
            }
          : null,
        cancellationRequest: booking.cancellationRequest?.status
          ? {
              status: booking.cancellationRequest.status,
              requestedAt: booking.cancellationRequest.requestedAt,
            }
          : null,
        razorpayOrderId: booking.razorpayOrderId,
        paymentId: booking.razorpayPaymentId,
        user: booking.user
          ? {
              _id: booking.user._id,
              name: booking.user.name,
              email: booking.user.email,
              phonenumber: booking.user.phonenumber,
              gender: booking.user.gender,
            }
          : null,
        trip: {
          _id: booking.trip?._id || null,
          tripname: booking.trip?.tripname || booking.tripName,
          location: booking.trip?.location || booking.destination,
          country: booking.trip?.country || "",
          days: booking.trip?.days || booking.durationDays,
          nights: booking.trip?.nights ?? booking.durationNights,
          duration: booking.trip?.duration || booking.durationDays,
        },
        travelers: (booking.memberIds || []).filter(Boolean).map((traveler) => ({
          _id: traveler._id,
          name: traveler.name,
          email: traveler.email,
          phonenumber: traveler.phonenumber,
          age: traveler.Age,
          identity: traveler.identity,
          maskedIdentityNumber: maskIdentityNumber(traveler.identityNumber),
        })),
      })),
    });
  } catch (error) {
    console.error("Unable to load admin bookings:", error.message);
    return res.status(500).json({ message: "Unable to load bookings." });
  }
};

exports.reviewBookingRequest = async (req, res) => {
  try {
    const { requestType, decision } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid booking ID." });
    }
    if (!["date-change", "cancellation"].includes(requestType)) {
      return res.status(400).json({ message: "Invalid booking request type." });
    }
    if (!["approve", "reject"].includes(decision)) {
      return res.status(400).json({ message: "Decision must be approve or reject." });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }

    const request =
      requestType === "date-change"
        ? booking.dateChangeRequest
        : booking.cancellationRequest;
    if (!request || request.status !== "pending") {
      return res.status(409).json({ message: "No pending request to review." });
    }
    if (booking.status === "cancelled") {
      return res.status(409).json({ message: "This booking is already cancelled." });
    }
    if (
      decision === "approve" &&
      requestType === "date-change" &&
      booking.cancellationRequest?.status === "pending"
    ) {
      return res.status(409).json({
        message: "Review the pending cancellation request before changing the date.",
      });
    }
    if (
      decision === "approve" &&
      requestType === "cancellation" &&
      booking.dateChangeRequest?.status === "pending"
    ) {
      return res.status(409).json({
        message: "Review the pending date-change request before cancelling.",
      });
    }

    if (decision === "approve" && requestType === "date-change") {
      const requestedDate = request.requestedDate;
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      if (!requestedDate || requestedDate <= today) {
        return res.status(409).json({
          message: "The requested travel date has passed; reject the request instead.",
        });
      }
      booking.travelDate = requestedDate;
    }

    if (decision === "approve" && requestType === "cancellation") {
      booking.status = "cancelled";
    }

    request.status = decision === "approve" ? "approved" : "rejected";
    request.reviewedAt = new Date();
    request.reviewedBy = req.user.id;
    await booking.save();

    const decisionLabel = decision === "approve" ? "approved" : "rejected";
    return res.status(200).json({
      message:
        requestType === "cancellation" && decision === "approve"
          ? "Booking cancelled. Process any eligible refund separately."
          : `Booking ${requestType} request ${decisionLabel}.`,
    });
  } catch (error) {
    console.error("Unable to review booking request:", error.message);
    return res.status(500).json({ message: "Unable to review booking request." });
  }
};
