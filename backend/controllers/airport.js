const Airport = require("../models/Airport");


module.exports.createAirport = async (req, res) => {
	try {
		const { name, city, country, code } = req.body;

		const existing = await Airport.findOne({ code: code.toUpperCase() });
		if (existing) {
			return res.status(409).json({ message: "Airport with this IATA code already exists." });
		}

		const airport = new Airport({ name, city, country, code });
		const saved = await airport.save();

		return res.status(201).json({
			message: "Airport created successfully.",
			airport: saved,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};

module.exports.updateAirport = async (req, res) => {
	try {
		const { id, name, city, country, code } = req.body;

		if (!id) {
			return res.status(400).json({ message: "Airport ID is required in the request body." });
		}

		const updateFields = {};
		if (name) updateFields.name = name;
		if (city) updateFields.city = city;
		if (country) updateFields.country = country;
		if (code) updateFields.code = code.toUpperCase();

		const updated = await Airport.findByIdAndUpdate(
			id,
			{ $set: updateFields },
			{ new: true, runValidators: true }
		);

		if (!updated) {
			return res.status(404).json({ message: "Airport not found." });
		}

		return res.status(200).json({
			message: "Airport updated successfully.",
			airport: updated,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};

module.exports.deleteAirport = async (req, res) => {
	try {
		const { id } = req.body;

		if (!id) {
			return res.status(400).json({ message: "Airport ID is required in the request body." });
		}

		const deleted = await Airport.findByIdAndDelete(id);

		if (!deleted) {
			return res.status(404).json({ message: "Airport not found." });
		}

		return res.status(200).json({ message: "Airport deleted successfully." });
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};


module.exports.getAllAirports = async (req, res) => {
	try {
		const airports = await Airport.find().sort({ country: 1, city: 1 });

		return res.status(200).json({
			count: airports.length,
			airports,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};


module.exports.getAirport = async (req, res) => {
	try {
		const airport = await Airport.findById(req.params.id);

		if (!airport) {
			return res.status(404).json({ message: "Airport not found." });
		}

		return res.status(200).json({ airport });
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};