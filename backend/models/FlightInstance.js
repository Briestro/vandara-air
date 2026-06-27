const mongoose = require("mongoose");

const flightInstanceSchema = new mongoose.Schema({
		flightId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Flight",
			required: [true, "Flight ID is required"],
		},

		aircraftId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Aircraft",
			required: [true, "Aircraft ID is required"],
		},

		departureDate: {
			type: Date,
			required: [true, "Departure date is required"],
		},

		status: {
			type: String,
			required: true,
			enum: [
				"Scheduled",
				"Delayed",
				"Boarding",
				"Departed",
				"Arrived",
				"Cancelled",
			],
			default: "Scheduled",
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("FlightInstance", flightInstanceSchema);