const mongoose = require("mongoose");
const allmem = require("../../Models/User/addmembers");
const create = require("../../Models/Admin/createtrip");
const User = require("../../Models/User/register");

exports.alldetails = async (req, res) => {
  try {
    const { tripid } = req.query;
    const userid = req.user.id;

    if (!mongoose.isValidObjectId(tripid)) {
      return res.status(400).json({ message: "A valid trip is required." });
    }

    const [trip, user] = await Promise.all([
      create.findById(tripid),
      User.findById(userid).select("-password"),
    ]);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found." });
    }
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const formattedTrip = {
      ...trip.toObject(),
      mainimg: trip.mainimg?.data
        ? `data:${trip.mainimg.contentType};base64,${trip.mainimg.data.toString("base64")}`
        : null,
      bgimg: trip.bgimg?.data
        ? `data:${trip.bgimg.contentType};base64,${trip.bgimg.data.toString("base64")}`
        : null,
      images:
        trip.images?.map((img) =>
          img.data
            ? `data:${img.contentType};base64,${img.data.toString("base64")}`
            : null,
        ) || [],
    };

    const members = await allmem.find({ tripid, userid });
    const totalTravelers = members.length + 1;
    const totalPrice = trip.price * totalTravelers;

    return res.status(200).json({
      message: "Booking details retrieved successfully.",
      trip: formattedTrip,
      user,
      members,
      totalTravelers,
      totalPrice,
    });
  } catch (error) {
    console.error("Unable to retrieve booking details:", error.message);
    return res.status(500).json({ message: "Unable to retrieve booking details." });
  }
};
