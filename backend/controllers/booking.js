const Booking = require('../models/Bookings');
const { errorHandler } = require('../auth')

module.exports.createBooking = (req, res) => {
    const userId = req.user?.id;
    const { flightId, totalPrice, passengers, status } = req.body;

    if (!userId || !flightId || !totalPrice) {
        return res.status(400).send({ message: 'Missing required booking fields' });
    }

    let newBooking = new Booking({
        userId,
        flightId,
        totalPrice,
        status: status || 'Pending'
    });

    return newBooking.save().then(result => {

        if(!result){
            return res.status(404).send({ message: "Booking not found" });
        } else {
            res.status(201).send({
                message: "Booking created successfully",
                booking: result,
                bookingId: result._id,
                _id: result._id
            });
        }
        
    }).catch(error => errorHandler(error, req, res))
}

module.exports.getAllBookings = (req, res) => {
    const query = req.user?.isAdmin ? {} : { userId: req.user.id };

    return Booking.find(query).then(result => {
        if(!result){
            return res.status(404).send({ message: "Booking not found" });
        } else {
            res.status(200).send(result);
        }
    }).catch(error => errorHandler(error, req, res))
}

module.exports.getBooking = (req, res) => {

    return Booking.findById(req.params.id).then(result => {

        if(!result){
            return res.status(404).send({ message: "Booking not found" });
        } else {
            res.status(200).send({
                message: "Booking found successfully",
                result
            });
        }
    }).catch(error => errorHandler(error, req, res))
}

module.exports.deleteBooking = (req, res) => {
    return Booking.findByIdAndUpdate(req.params.id, {status: "cancelled"}).then(result => {
        if(!result){
            return res.status(404).send({ message: "Booking not found" });
        } else {
            res.status(200).send({
                message: "Booking deleted successfully",
                result
            });
        }
    }).catch(error => errorHandler(error, req, res))
}

module.exports.addPassenger = (req, res) => {
    const bookingId = req.params.id;
    if (!bookingId) {
        return res.status(400).send({ message: 'Booking ID is required in the URL' });
    }

    const newPassenger = {
        passengerId: req.body.passengerId,
        flightId: req.body.flightId
    }

    return Booking.findByIdAndUpdate(bookingId, {$push: {passengers: newPassenger}}).then(result => {

        if(!result){
            return res.status(404).send({ message: "Booking not found" });
        } else {
            res.status(200).send({
                message: "Passenger added successfully",
                result
            });
        }
    }).catch(error => errorHandler(error, req, res))
}
