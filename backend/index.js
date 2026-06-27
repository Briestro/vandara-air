// Loads MONGODB_STRING, PORT, JWT_SECRET_KEY, etc. from .env before other modules read process.env.
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const cors = require("cors");

const passport = require("passport");
require("./passport");

const userRoutes = require("./routes/user.js");
const airportRoutes = require("./routes/airport");
const flightRoutes = require("./routes/flight");
const aircraftRoutes = require("./routes/aircraft");
const flightInstanceRoutes = require("./routes/flightinstance");
const bookingRoutes = require("./routes/booking");


const app = express();

// Parses JSON bodies on incoming requests (req.body).
app.use(express.json());

// Allows browser clients on the listed origins to call this API with credentials (e.g. cookies) if needed later.
const corsOptions = {
	origin: "*",
	credentials: true,
	optionsSuccessStatus: 200,
};

// Setup session middleware
app.use(session({
	secret: process.env.clientSecret,
	resave: false,
	saveUnitialize: false
}));

// Initialize the passport(starts authentication system)
app.use(passport.initialize());
// Creates the passport session
app.use(passport.session());

app.use(cors(corsOptions));

// User auth and profile routes live under /users (see routes/user.js).
app.use("/users", userRoutes);
app.use("/airports", airportRoutes);
app.use("/flights", flightRoutes);
app.use("/aircraft", aircraftRoutes);
app.use("/flight-instance", flightInstanceRoutes);
app.use("/bookings", bookingRoutes);


mongoose.connect(process.env.MONGODB_STRING);

mongoose.connection.once("open", () => {
	console.log("Now connected to MongoDB Atlas.");
});

// Starts the HTTP server only when this file is run directly (node index.js), not when required by tests.
if (require.main === module) {
	app.listen(process.env.PORT || 3000, () => {
		console.log(`API is now online on port ${process.env.PORT || 3000}`);
	});
}

module.exports = { app, mongoose };
