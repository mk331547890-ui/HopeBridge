
const Donation = require("../models/Donation");

// CREATE DONATION
const createDonation = async (req, res) => {
    try {
        const { donorName, email, amount, purpose, message } = req.body;

        if (!donorName || !email || !amount || !purpose) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        const donation = await Donation.create({
            donorName,
            email,
            amount,
            purpose,
            message
        });

        res.status(201).json({
            success: true,
            message: "Thank you for your donation!",
            donation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL DONATIONS
const getDonations = async (req, res) => {
    try {
        const donations = await Donation.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            donations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createDonation,
    getDonations
};
