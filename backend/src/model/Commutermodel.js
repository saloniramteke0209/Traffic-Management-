import mongoose from "mongoose";

const CommuterSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'commuter',
        enum: ['commuter']
    },
    isLoggedIn: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true })

export const Commuter= mongoose.model('Commuter', CommuterSchema)