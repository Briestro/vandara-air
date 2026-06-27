const Passenger = require('../models/Passenger');
const { errorHandler } = require('../auth')

module.exports.updatePassenger = (req, res) => {

    let updatePassenger = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        passportNo: req.body.passportNo
    }

    return Passenger.findByIdAndUpdate(req.params.id, updatePassenger).then(result => {

        if (!result){
            return res.status(404).send({ message: "Passenger not found" });
        } else {
            res.status(200).send({
                message: "Passenger updated successfully",
                result
            });
        }
    }).catch(error => errorHandler(error, req, res))
}

module.exports.deletePassenger = (req, res) => {
    return Passenger.findByIdAndUpdate(req.params.id, {status: "cancelled"}).then(result => {
        if (!result){
            return res.status(404).send({ message: "Passenger not found" });
        } else {
            res.status(200).send({
                message: "Passenger deleted successfully",
                result
            });
        }
    }).catch(error => errorHandler(error, req, res))
}

