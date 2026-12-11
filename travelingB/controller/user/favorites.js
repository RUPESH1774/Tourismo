const mongoose = require("mongoose");
const User = require("../../Models/User/register");
const Trip = require("../../Models/Admin/createtrip");

const imageToDataUrl = (image) => {
  if (!image?.data || !image.contentType) {
    return null;
  }

  return `data:${image.contentType};base64,${image.data.toString("base64")}`;
};

const formatTrip = (trip) => {
  const document = trip.toObject();

  return {
    ...document,
    mainimg: imageToDataUrl(trip.mainimg),
    bgimg: imageToDataUrl(trip.bgimg),
    images: (trip.images || [])
      .map(imageToDataUrl)
      .filter(Boolean),
  };
};

exports.getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favorites");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const trips = user.favorites.filter(Boolean).map(formatTrip);

    return res.status(200).json({
      favorites: trips,
      favoriteIds: trips.map((trip) => trip._id.toString()),
    });
  } catch (error) {
    console.error("Unable to load favorite trips:", error);
    return res.status(500).json({ message: "Unable to load favorite trips." });
  }
};

exports.addFavorite = async (req, res) => {
  try {
    const { tripId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(tripId)) {
      return res.status(400).json({ message: "Invalid trip ID." });
    }

    const [user, trip] = await Promise.all([
      User.findById(req.user.id),
      Trip.findById(tripId),
    ]);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (!trip) {
      return res.status(404).json({ message: "Trip not found." });
    }

    await User.updateOne(
      { _id: user._id },
      { $addToSet: { favorites: trip._id } },
    );

    return res.status(200).json({
      message: "Trip added to favorites.",
      trip: formatTrip(trip),
    });
  } catch (error) {
    console.error("Unable to add favorite trip:", error);
    return res.status(500).json({ message: "Unable to add favorite trip." });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { tripId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(tripId)) {
      return res.status(400).json({ message: "Invalid trip ID." });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { favorites: tripId } },
      { new: true },
    ).select("_id");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({ message: "Trip removed from favorites." });
  } catch (error) {
    console.error("Unable to remove favorite trip:", error);
    return res.status(500).json({ message: "Unable to remove favorite trip." });
  }
};
