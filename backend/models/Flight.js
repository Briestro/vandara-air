const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema(
	{
		flightNo: {
			type: String,
			required: [true, "Flight number is required"],
			uppercase: true,
			trim: true,
			unique: true,
		},
	
		originAirportId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Airport",
			required: [true, "Origin airport is required"],
		},

		destinationAirportId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Airport",
			required: [true, "Destination airport is required"],
		},
		departureTime: {
			type: String,
			required: [true, "Departure time is required"],
		},
		arrivalTime: {
			type: String,
			required: [true, "Arrival time is required"],
		},
		price: {
			type: Number,
			required: [true, "Base price is required"],
			min: [0, "Price cannot be negative"],
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model("Flight", flightSchema);