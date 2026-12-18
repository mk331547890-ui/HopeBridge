
const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donorName: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        amount: {
            type: Number,
            required: true,
            min: 1
        },

        purpose: {
            type: String,
            required: true,
            enum: ["Education", "Food", "Medical", "Emergency"]
        },

        message: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Donation", donationSchema);
