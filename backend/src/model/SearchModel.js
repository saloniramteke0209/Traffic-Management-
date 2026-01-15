import mongoose from "mongoose";

const SearchSchema = new mongoose.Schema({
    commuterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Commuter',
        required: true
    },
    origin: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        enum: ['2-wheeler', '4-wheeler'],
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

export const Search = mongoose.model('Search', SearchSchema);
