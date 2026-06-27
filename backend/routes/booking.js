const express = require("express");

const bookingController = require("../controllers/booking.js");

const { verify } = require("../auth.js");

const router = express.Router();

router.post("/create-booking", verify, bookingController.createBooking);
router.get("/", verify, bookingController.getAllBookings);
router.get("/:id", verify, bookingController.getBooking);
router.delete("/:id", verify, bookingController.deleteBooking);
router.post("/:id/passengers", verify, bookingController.addPassenger);

module.exports = router;
