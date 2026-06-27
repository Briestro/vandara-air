const mongoose = require("mongoose");

const aircraftSchema = new mongoose.Schema({
	aircraftCode: {
		type: String,
		unique: true,
		required: [true, "Aircraft code is required"]
	},
	model: {
		type: String,
		required: [true, "Aircraft model is required"]
	},
	totalSeats: {
		type: Number,
		required: [true, "Total seats is required"]
	}
});

module.exports = mongoose.model("Aircraft", aircraftSchema);