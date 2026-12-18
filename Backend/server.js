
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const donationRoutes = require("./routes/donationRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
connectDB();

// Home Route
app.get("/", (req, res) => {
    res.send("HopeBridge Charity Management System Backend is Running!");
});

// API Routes
app.use("/api/donations", donationRoutes);
app.use("/api/contact", contactRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`HopeBridge Server Running on Port ${PORT}`);
});
