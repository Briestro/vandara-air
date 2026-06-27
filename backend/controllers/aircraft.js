const Aircraft = require("../models/Aircraft");
const { errorHandler } = require("../auth");


// Create Aircraft (Admin Only)
module.exports.createAircraft = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	const { aircraftCode, model, totalSeats } = req.body;

	const newAircraft = new Aircraft({
		aircraftCode,
		model,
		totalSeats
	});

	return newAircraft.save()
		.then(result => {
			res.status(201).json({
				success: true,
				message: "Aircraft created successfully",
				data: result
			});
		})
		.catch(error => errorHandler(error, req, res));
};


// Update Aircraft (Admin Only)
module.exports.updateAircraft = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	return Aircraft.findByIdAndUpdate(
		req.params.id,
		req.body,
		{
			new: true,
			runValidators: true
		}
	)
	.then(result => {

		if (!result) {
			return res.status(404).json({
				success: false,
				message: "Aircraft not found"
			});
		}

		res.status(200).json({
			success: true,
			message: "Aircraft updated successfully",
			data: result
		});

	})
	.catch(error => errorHandler(error, req, res));
};


// Delete Aircraft (Admin Only)
module.exports.deleteAircraft = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	return Aircraft.findByIdAndDelete(req.params.id)
		.then(result => {

			if (!result) {
				return res.status(404).json({
					success: false,
					message: "Aircraft not found"
				});
			}

			res.status(200).json({
				success: true,
				message: "Aircraft deleted successfully"
			});

		})
		.catch(error => errorHandler(error, req, res));
};


// Retrieve all aircrafts (Access for all)
module.exports.getAllAircraft = (req, res) => {

	return Aircraft.find()
		.sort({ aircraftCode: 1 })
		.then(result => {

			res.status(200).json({
				success: true,
				count: result.length,
				data: result
			});

		})
		.catch(error => errorHandler(error, req, res));
};


// Retrieve specific aircraft (Access for all)
module.exports.getAircraftById = (req, res) => {

	return Aircraft.findById(req.params.id)
		.then(result => {

			if (!result) {
				return res.status(404).json({
					success: false,
					message: "Aircraft not found"
				});
			}

			res.status(200).json({
				success: true,
				data: result
			});

		})
		.catch(error => errorHandler(error, req, res));
};