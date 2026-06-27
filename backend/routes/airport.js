const express = require("express");
const router = express.Router();

const { verify, verifyAdmin } = require("../auth");
const {
	createAirport,
	updateAirport,
	deleteAirport,
	getAllAirports,
	getAirport,
} = require("../controllers/airport");


router.post("/create-airport", verify, verifyAdmin, createAirport);
router.patch("/update-airport", verify, verifyAdmin, updateAirport);
router.delete("/delete-airport", verify, verifyAdmin, deleteAirport);


router.get("/", getAllAirports);
router.get("/:id", getAirport);

module.exports = router;