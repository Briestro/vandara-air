const express = require("express");
const flightInstanceController = require("../controllers/flightinstance");
const auth = require("../auth");
const router = express.Router();
const { verify , verifyAdmin } = auth;


// Create (Admin Only)
router.post("/create-flight-instance", verify, verifyAdmin, flightInstanceController.createFlightInstance);

// Update (Admin Only)
router.patch("/update-flight-instance/:id", verify, verifyAdmin, flightInstanceController.updateFlightInstance);

// Delete (Admin Only)
router.delete("/delete-flight-instance/:id", verify, verifyAdmin, flightInstanceController.deleteFlightInstance);

// Retrieve all flight instances (All with access)
router.get("/", flightInstanceController.getAllFlightInstances);

// Retrieve single flight instance (All with access)
router.get("/:id", flightInstanceController.getFlightInstanceById);


module.exports = router;