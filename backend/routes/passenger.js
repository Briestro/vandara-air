const express = require("express");

const passengerController = require("../controllers/passenger.js");

const { verify } = require("../auth.js");

const router = express.Router();

router.patch("/:id/update-passenger", verify, passengerController.updatePassenger);
router.delete("/:id/delete-passenger", verify, passengerController.deletePassenger);

module.exports = router;
