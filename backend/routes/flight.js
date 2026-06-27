const express = require("express");
const router = express.Router();

const { verify, verifyAdmin } = require("../auth");
const {
	createFlight,
	updateFlight,
	deleteFlight,
	getAllFlights,
	getFlight,
	searchFlights,
} = require("../controllers/flight");


router.get("/search", searchFlights);
router.get("/", getAllFlights);
router.get("/:id", getFlight);


router.post("/create-flight", verify, verifyAdmin, createFlight);
router.patch("/update-flight", verify, verifyAdmin, updateFlight);
router.delete("/delete-flight", verify, verifyAdmin, deleteFlight);

module.exports = router;