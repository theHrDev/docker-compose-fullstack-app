require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const connectDB = require("./config/db");





const app = express();

app.use(cors({
    origin: 'http://54.221.96.115:8080'
}));

app.use(express.json());
connectDB();

const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
