const Trip = require("../../Models/Admin/createtrip");

const createtripschemas = require("../../Models/Admin/createtrip");

exports.gettrip = async (req, res) => {
  try {
    const { tripType, tripid } = req.query;

    if (tripid) {
      const trip = await createtripschemas.findById(tripid);

      const formattedTrip = {
        ...trip.toObject(),

        mainimg: trip.mainimg?.data
          ? `data:${trip.mainimg.contentType};base64,${trip.mainimg.data.toString(
            "base64",
          )}`
          : null,

        bgimg: trip.bgimg?.data
          ? `data:${trip.bgimg.contentType};base64,${trip.bgimg.data.toString(
            "base64",
          )}`
          : null,

        images: trip.images.map(
          (img) =>
            `data:${img.contentType};base64,${img.data.toString("base64")}`,
        ),
      };

      return res.status(200).json({
        message: "trip found",
        trip: formattedTrip,
      });
    }

    const query = tripType ? { tripType } : {};
    // console.log("tripType:", tripType);
    // console.log("query:", query);
    const [alltrips, totalTrips] = await Promise.all([
      createtripschemas.find(query),
      createtripschemas.countDocuments(query),
    ]);
    // console.log("totalTrips:", totalTrips);
    // console.log("alltrips:", alltrips);
    const formattedTrips = alltrips.map((trip) => ({
      ...trip.toObject(),

      mainimg: trip.mainimg?.data
        ? `data:${trip.mainimg.contentType};base64,${trip.mainimg.data.toString(
          "base64",
        )}`
        : null,

      bgimg: trip.bgimg?.data
        ? `data:${trip.bgimg.contentType};base64,${trip.bgimg.data.toString(
          "base64",
        )}`
        : null,

      images: trip.images.map(
        (img) =>
          `data:${img.contentType};base64,${img.data.toString("base64")}`,
      ),
    }));

    res.status(200).json({
      message: "all trips",
      totalTrips,
      alltrips: formattedTrips,
    });
    console.log("tripType =", tripType);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

exports.addrtrips = async (req, res) => {
  try {
    const adminid = req.body.adminid;
    if (!adminid) {
      return res.status(400).json({
        message: "Admin ID is required",
      });
    }

    const payload = JSON.parse(req.body.payload);

    const createdTrip = await Trip.create({
      ...payload,
      userid: adminid,

      mainimg: {
        data: req.files.mainimg[0].buffer,
        contentType: req.files.mainimg[0].mimetype,
      },

      bgimg: {
        data: req.files.bgimg[0].buffer,
        contentType: req.files.bgimg[0].mimetype,
      },

      images: req.files.gallery.map((file) => ({
        data: file.buffer,
        contentType: file.mimetype,
      })),

      createdAt: Date.now(),
    });
    // console.log("BODY:", req.body);
    // console.log("FILES:", req.files);
    // console.log("PAYLOAD:", payload);
    res.status(201).json({
      message: "Trip created successfully",
      createdTrip,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deletetrips = async (req, res) => {
  try {
    const { tripid } = req.body || {};
    if (!tripid)
      return res.status(400).json({ message: "Trip ID is required." });

    const deletedTrip = await Trip.findByIdAndDelete(tripid);
    if (!deletedTrip) {
      return res.status(404).json({ message: "Trip not found." });
    }

    return res.status(200).json({ message: "Trip deleted successfully." });
  } catch (error) {
    return res.status(error.name === "CastError" ? 400 : 500).json({
      message: error.message,
    });
  }
};

exports.editTrips = async (req, res) => {
  try {
    const { tripid } = req.body;
    if (!tripid)
      return res.status(400).json({ message: "trip id are not Present" });
    const edittrip = await Trip.update({ tripid });
    return res
      .status(200)
      .json({ message: "trip Updated Succesfully", edittrip });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

exports.famoustrips = async (req, res) => {
  try {
    const famoustrips = await Trip.find({}).sort({ popularity: -1 }).limit(5);
    return res.status(200).json({ message: "famoustrips", famoustrips });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
