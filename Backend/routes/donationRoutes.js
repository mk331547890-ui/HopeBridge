
const express = require("express");
const router = express.Router();

const {
    createDonation,
    getDonations
} = require("../controllers/donationController");

// Create Donation
router.post("/", createDonation);

// Get All Donations
router.get("/", getDonations);

module.exports = router;
