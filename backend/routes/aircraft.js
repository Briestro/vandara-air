const express = require("express");
const aircraftController = require("../controllers/aircraft");
const auth = require("../auth");
const router = express.Router();
const { verify , verifyAdmin } = auth;


// Create (Admin Only)
router.post("/create-aircraft", verify, verifyAdmin, aircraftController.createAircraft);

// Update (Admin Only)
router.patch("/update-aircraft/:id", verify, verifyAdmin, aircraftController.updateAircraft);

// Delete (Admin Only)
router.delete("/delete-aircraft/:id", verify, verifyAdmin, aircraftController.deleteAircraft);

// Retrieve all aircrafts (All with access)
router.get("/", aircraftController.getAllAircraft);

// Retrieve aircraft (All with access)
router.get("/:id", aircraftController.getAircraftById);


module.exports = router;