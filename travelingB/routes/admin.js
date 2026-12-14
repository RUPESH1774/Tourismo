const express = require("express");
const router = express.Router();
const Trip = require("../Models/Admin/createtrip")
const { alltrips, getallusers,} = require("../controller/admin/user");
const {
  addrtrips,
  deletetrips,
  editTrips,
  famoustrips,
  gettrip,
} = require("../controller/admin/Addtrip");
const { login } = require("../Auth/user");
const { getReviews } = require("../controller/user/review");
const {
  getAllBookings,
  reviewBookingRequest,
} = require("../controller/admin/bookings");
const upload = require("../Auth/upload");
const adminAuth = require("../Auth/adminMiddleware");
const heroBannerUpload = require("../Auth/heroBannerUpload");
const {
  getHeroBanners,
  createHeroBanner,
  reorderHeroBanners,
  deleteHeroBanner,
} = require("../controller/admin/heroBanners");

router.post("/login", login);
router.get("/hero-banners", getHeroBanners);
router.post(
  "/hero-banners",
  adminAuth,
  heroBannerUpload,
  createHeroBanner,
);
router.put("/hero-banners/order", adminAuth, reorderHeroBanners);
router.delete("/hero-banners/:id", adminAuth, deleteHeroBanner);
// trip
router.get("/gettrips", gettrip);
router.post(
  "/addtrips",
  upload.fields([
    {
      name: "mainimg",
      maxCount: 1,
    },
    { name: "bgimg", maxCount: 1 },
    { name: "gallery", maxCount: 5 },
  ]),
  addrtrips,
);

router.get("/mainimg/:id", async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  res.contentType(trip.mainimg.contentType);
  res.send(trip.mainimg.data);
});
router.get("/bgimg/:id", async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  res.contentType(trip.bgimg.contentType);
  res.send(trip.bgimg.data);
});

router.get("/gallery/:id/:index", async (req, res) => {
  const trip = await Trip.findById(req.params.id);

  const image = trip.images[req.params.index];

  res.contentType(image.contentType);
  res.send(image.data);
});
router.post("/famous", famoustrips);
router.put("/edittrips", editTrips);
router.delete("/deletetrips", deletetrips);
// user

router.get("/allusers", getallusers);
router.get("/bookings", adminAuth, getAllBookings);
router.patch("/bookings/:id/requests", adminAuth, reviewBookingRequest);
router.get("/reviews", adminAuth, getReviews);


module.exports = router;
