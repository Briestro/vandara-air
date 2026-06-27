const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: [true, "User ID is Required"],
    },
    bookingDate: {
        type: Date,
        default: Date.now,
    },
    totalPrice: {
        type: Number,
        required: [true, "Price is Required"],
    },
    flightId: {
        type: String,
        required: [true, "Flight ID is Required"],
    },
    status: {
        type: String,
        enum: ["Pending", "Confirmed", "Cancelled"],
        default: "Pending",
    },
});

module.exports = mongoose.model("Booking", bookingSchema);
