const FlightInstance = require("../models/FlightInstance");
const { errorHandler } = require("../auth");


// Create (Admin only)
module.exports.createFlightInstance = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	const newFlightInstance = new FlightInstance(req.body);

	return newFlightInstance.save()
		.then(result => {
			res.status(201).send({
				success: true,
				message: "Flight instance created successfully",
				data: result
			});
		})
		.catch(error => errorHandler(error, req, res));
};


// Update (Admin only)
module.exports.updateFlightInstance = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	return FlightInstance.findByIdAndUpdate(
		req.params.id,
		req.body,
		{
			new: true,
			runValidators: true
		}
	)
	.then(result => {

		if (!result) {
			return res.status(404).send({
				success: false,
				message: "Flight instance not found"
			});
		}

		// safer populate after update
		return FlightInstance.findById(result._id)
			.populate("flightId")
			.populate("aircraftId");
	})
	.then(populatedResult => {

		res.status(200).send({
			success: true,
			message: "Flight instance updated successfully",
			data: populatedResult
		});

	})
	.catch(error => errorHandler(error, req, res));
};


// Delete (Admin only)
module.exports.deleteFlightInstance = (req, res) => {

	if (!req.user.isAdmin) {
		return res.status(403).send({
			message: "Action Forbidden"
		});
	}

	return FlightInstance.findByIdAndDelete(req.params.id)
		.then(result => {

			if (!result) {
				return res.status(404).send({
					success: false,
					message: "Flight instance not found"
				});
			}

			res.status(200).send({
				success: true,
				message: "Flight instance deleted successfully"
			});

		})
		.catch(error => errorHandler(error, req, res));
};


// Retrieve all flight instances (Access for all)
module.exports.getAllFlightInstances = (req, res) => {

	return FlightInstance.find()
		.populate("flightId")
		.populate("aircraftId")
		.sort({ departureDate: 1 })
		.then(result => {

			res.status(200).send({
				success: true,
				count: result.length,
				data: result
			});

		})
		.catch(error => errorHandler(error, req, res));
};


// Retrieve single flight instances (Access for all)
module.exports.getFlightInstanceById = (req, res) => {

	return FlightInstance.findById(req.params.id)
		.populate("flightId")
		.populate("aircraftId")
		.then(result => {

			if (!result) {
				return res.status(404).send({
					success: false,
					message: "Flight instance not found"
				});
			}

			res.status(200).send({
				success: true,
				data: result
			});

		})
		.catch(error => errorHandler(error, req, res));
};