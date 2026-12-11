const express = require("express");
const router = express.Router();

const { alldetails } = require("../controller/user/createtrips");
const {
  createBooking,
  getUserBookings,
  requestBookingDateChange,
  requestBookingCancellation,
} = require("../controller/user/booking");
const { addmembers, deletemember, getallmember } = require("../controller/user/addmember");
const { register, login, forgot, getProfile } = require("../Auth/user");
const { contact } = require("../controller/user/contact")
const { reviewbooking, getPublicReviews } = require("../controller/user/review");
const { createorder } = require('../controller/Payment/Create')
const auth = require('../Auth/middleware')
const {
  getFavorites,
  addFavorite,
  removeFavorite,
} = require("../controller/user/favorites");

router.post("/register", register);
router.post("/login", login);
router.post("/forgot", forgot);

router.get("/profile", auth, getProfile);
router.get("/favorites", auth, getFavorites);
router.post("/favorites/:tripId", auth, addFavorite);
router.delete("/favorites/:tripId", auth, removeFavorite);
router.post('/help', contact)
router.post("/review", reviewbooking);
router.post("/reviews", reviewbooking);
router.get("/reviews", getPublicReviews);

router.get("/bookings", auth, getUserBookings);
router.post("/bookings", auth, createBooking);
router.post(
  "/bookings/:id/date-change-request",
  auth,
  requestBookingDateChange,
);
router.post(
  "/bookings/:id/cancellation-request",
  auth,
  requestBookingCancellation,
);
router.post("/addmember", auth, addmembers);
router.delete("/deletemember/:id", auth, deletemember);
router.get('/getallmeber', auth, getallmember)
router.post("/create-order", auth, createorder);

router.get("/getalldata", auth, alldetails);
module.exports = router;
