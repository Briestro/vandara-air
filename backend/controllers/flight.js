const Flight = require("../models/Flight");
const Airport = require("../models/Airport");


module.exports.createFlight = async (req, res) => {
	try {
		const { flightNo, originAirportId, destinationAirportId, departureTime, arrivalTime, price } = req.body;

		// Prevent same origin and destination
		if (originAirportId === destinationAirportId) {
			return res.status(400).json({ message: "Origin and destination airports cannot be the same." });
		}


		const [origin, destination] = await Promise.all([
			Airport.findById(originAirportId),
			Airport.findById(destinationAirportId),
		]);

		if (!origin) return res.status(404).json({ message: "Origin airport not found." });
		if (!destination) return res.status(404).json({ message: "Destination airport not found." });


		const existing = await Flight.findOne({ flightNo: flightNo.toUpperCase() });
		if (existing) {
			return res.status(409).json({ message: "A flight with this flight number already exists." });
		}

		const flight = new Flight({
			flightNo,
			originAirportId,
			destinationAirportId,
			departureTime,
			arrivalTime,
			price,
		});

		const saved = await flight.save();

		const populated = await Flight.findById(saved._id)
			.populate("originAirportId", "name city country code")
			.populate("destinationAirportId", "name city country code");

		return res.status(201).json({
			message: "Flight created successfully.",
			flight: populated,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};

module.exports.updateFlight = async (req, res) => {
	try {
		const { id, flightNo, originAirportId, destinationAirportId, departureTime, arrivalTime, price } = req.body;

		if (!id) {
			return res.status(400).json({ message: "Flight ID is required in the request body." });
		}

		const updateFields = {};
		if (flightNo) updateFields.flightNo = flightNo.toUpperCase();
		if (originAirportId) updateFields.originAirportId = originAirportId;
		if (destinationAirportId) updateFields.destinationAirportId = destinationAirportId;
		if (departureTime) updateFields.departureTime = departureTime;
		if (arrivalTime) updateFields.arrivalTime = arrivalTime;
		if (price !== undefined) updateFields.price = price;

		// If both airports are being updated, ensure they aren't the same
		const finalOrigin = originAirportId;
		const finalDest = destinationAirportId;
		if (finalOrigin && finalDest && finalOrigin === finalDest) {
			return res.status(400).json({ message: "Origin and destination airports cannot be the same." });
		}

		const updated = await Flight.findByIdAndUpdate(
			id,
			{ $set: updateFields },
			{ new: true, runValidators: true }
		)
			.populate("originAirportId", "name city country code")
			.populate("destinationAirportId", "name city country code");

		if (!updated) {
			return res.status(404).json({ message: "Flight not found." });
		}

		return res.status(200).json({
			message: "Flight updated successfully.",
			flight: updated,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};


module.exports.deleteFlight = async (req, res) => {
	try {
		const { id } = req.body;

		if (!id) {
			return res.status(400).json({ message: "Flight ID is required in the request body." });
		}

		const deleted = await Flight.findByIdAndDelete(id);

		if (!deleted) {
			return res.status(404).json({ message: "Flight not found." });
		}

		return res.status(200).json({ message: "Flight deleted successfully." });
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};


module.exports.getAllFlights = async (req, res) => {
	try {
		const flights = await Flight.find()
			.populate("originAirportId", "name city country code")
			.populate("destinationAirportId", "name city country code")
			.sort({ flightNo: 1 });

		return res.status(200).json({
			count: flights.length,
			flights,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};

module.exports.getFlight = async (req, res) => {
	try {
		const flight = await Flight.findById(req.params.id)
			.populate("originAirportId", "name city country code")
			.populate("destinationAirportId", "name city country code");

		if (!flight) {
			return res.status(404).json({ message: "Flight not found." });
		}

		return res.status(200).json({ flight });
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};


module.exports.searchFlights = async (req, res) => {
	try {
		const { originCode, destinationCode, originCity, destinationCity, maxPrice } = req.query;


		const originFilter = {};
		const destFilter = {};

		if (originCode) originFilter.code = originCode.toUpperCase();
		if (originCity) originFilter.city = { $regex: originCity, $options: "i" };

		if (destinationCode) destFilter.code = destinationCode.toUpperCase();
		if (destinationCity) destFilter.city = { $regex: destinationCity, $options: "i" };


		let originIds = null;
		let destIds = null;

		if (Object.keys(originFilter).length > 0) {
			const originAirports = await Airport.find(originFilter).select("_id");
			originIds = originAirports.map((a) => a._id);
			if (originIds.length === 0) {
				return res.status(200).json({ count: 0, flights: [], message: "No origin airports matched the search." });
			}
		}

		if (Object.keys(destFilter).length > 0) {
			const destAirports = await Airport.find(destFilter).select("_id");
			destIds = destAirports.map((a) => a._id);
			if (destIds.length === 0) {
				return res.status(200).json({ count: 0, flights: [], message: "No destination airports matched the search." });
			}
		}


		const flightQuery = {};
		if (originIds) flightQuery.originAirportId = { $in: originIds };
		if (destIds) flightQuery.destinationAirportId = { $in: destIds };
		if (maxPrice) flightQuery.price = { $lte: Number(maxPrice) };

		const flights = await Flight.find(flightQuery)
			.populate("originAirportId", "name city country code")
			.populate("destinationAirportId", "name city country code")
			.sort({ price: 1 });

		return res.status(200).json({
			count: flights.length,
			flights,
		});
	} catch (err) {
		return res.status(500).json({ message: err.message });
	}
};