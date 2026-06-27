const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: [true, "User ID is Required"],
    },
    firstName: {
        type: String,
        required: [true, "First Name is Required"],
    },
    lastName: {
        type: String,
        required: [true, "Last Name is Required"],
    },
    passportNo: {
        type: String,
        required: [true, "Passport Number is Required"],
    },

});

module.exports = mongoose.model("Passenger", passengerSchema);
