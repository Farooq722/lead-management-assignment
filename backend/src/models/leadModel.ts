import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    jobTitle: {
        type: String,
        required: true,
    },
    organization: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    interestedService: {
        type: String,
        required: true,
    },

}, {
    timestamps: true
});

export const leadModel = mongoose.model("Lead", leadSchema);