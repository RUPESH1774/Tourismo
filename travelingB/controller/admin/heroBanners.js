const mongoose = require("mongoose");
const HeroBanner = require("../../Models/Admin/herobanner");

const formatBanner = (banner) => ({
  _id: banner._id,
  image: `data:${banner.contentType};base64,${banner.image.toString("base64")}`,
  altText: banner.altText,
  order: banner.order,
});

const getOrderedBanners = async () =>
  (await HeroBanner.find().sort({ order: 1, createdAt: 1 })).map(formatBanner);

exports.getHeroBanners = async (req, res) => {
  try {
    const banners = await getOrderedBanners();
    return res.status(200).json({ banners });
  } catch (error) {
    console.error("Unable to load home hero banners:", error);
    return res.status(500).json({ message: "Unable to load home banners." });
  }
};

exports.createHeroBanner = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "A banner image is required." });
    }

    const altText =
      typeof req.body.altText === "string" && req.body.altText.trim()
        ? req.body.altText.trim()
        : "Tourismo travel destination";

    if (altText.length > 140) {
      return res.status(400).json({
        message: "Alternative text must be 140 characters or fewer.",
      });
    }

    const lastBanner = await HeroBanner.findOne().sort({ order: -1 });
    const banner = await HeroBanner.create({
      image: req.file.buffer,
      contentType: req.file.mimetype,
      altText,
      order: lastBanner ? lastBanner.order + 1 : 0,
    });

    return res.status(201).json({
      message: "Home banner added successfully.",
      banners: await getOrderedBanners(),
      banner: formatBanner(banner),
    });
  } catch (error) {
    console.error("Unable to create home hero banner:", error);
    return res.status(500).json({ message: "Unable to create home banner." });
  }
};

exports.reorderHeroBanners = async (req, res) => {
  try {
    const { bannerIds } = req.body;

    if (
      !Array.isArray(bannerIds) ||
      bannerIds.some(
        (id) =>
          typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id),
      )
    ) {
      return res.status(400).json({ message: "A valid ordered banner list is required." });
    }

    const orderedIds = bannerIds.map((id) =>
      new mongoose.Types.ObjectId(id).toString(),
    );

    if (new Set(orderedIds).size !== orderedIds.length) {
      return res.status(400).json({ message: "Banner IDs must be unique." });
    }

    const existingBanners = await HeroBanner.find().select("_id");
    const existingIds = existingBanners.map((banner) => banner._id.toString());

    if (
      existingIds.length !== orderedIds.length ||
      existingIds.some((id) => !orderedIds.includes(id))
    ) {
      return res.status(409).json({
        message: "The banner list has changed. Reload the page and try again.",
      });
    }

    if (orderedIds.length > 0) {
      await HeroBanner.bulkWrite(
        orderedIds.map((id, order) => ({
          updateOne: {
            filter: { _id: id },
            update: { $set: { order } },
          },
        })),
      );
    }

    return res.status(200).json({
      message: "Banner order updated.",
      banners: await getOrderedBanners(),
    });
  } catch (error) {
    console.error("Unable to reorder home hero banners:", error);
    return res.status(500).json({ message: "Unable to reorder home banners." });
  }
};

exports.deleteHeroBanner = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid banner ID." });
    }

    const deletedBanner = await HeroBanner.findByIdAndDelete(id);
    if (!deletedBanner) {
      return res.status(404).json({ message: "Banner not found." });
    }

    const remainingBanners = await HeroBanner.find().sort({
      order: 1,
      createdAt: 1,
    });
    if (remainingBanners.length > 0) {
      await HeroBanner.bulkWrite(
        remainingBanners.map((banner, order) => ({
          updateOne: {
            filter: { _id: banner._id },
            update: { $set: { order } },
          },
        })),
      );
    }

    return res.status(200).json({
      message: "Banner deleted.",
      banners: await getOrderedBanners(),
    });
  } catch (error) {
    console.error("Unable to delete home hero banner:", error);
    return res.status(500).json({ message: "Unable to delete home banner." });
  }
};
