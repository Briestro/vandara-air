const mongoose = require("mongoose");

const airportSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "Airport name is required"],
			trim: true,
		},
		city: {
			type: String,
			required: [true, "City is required"],
			trim: true,
		},
		country: {
			type: String,
			required: [true, "Country is required"],
			trim: true,
		},
		code: {
			type: String,
			required: [true, "Airport IATA code is required"],
			uppercase: true,
			trim: true,
			unique: true,
			minlength: [3, "IATA code must be 3 characters"],
			maxlength: [3, "IATA code must be 3 characters"],
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model("Airport", airportSchema);