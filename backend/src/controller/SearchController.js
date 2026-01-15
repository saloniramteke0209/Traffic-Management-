import { Commuter } from '../model/Commutermodel.js';
import { Search } from '../model/SearchModel.js';

// Save route search
export const saveSearch = async (req, res) => {
    try {
        const { origin, destination, vehicleType, timestamp } = req.body;
        
        const commuter = await Commuter.findById(req.user._id);
        if (!commuter) {
            return res.status(404).json({ error: 'Commuter not found' });
        }

        // Create and save new search in separate collection
        const search = new Search({
            commuterId: req.user._id,
            origin,
            destination,
            vehicleType,
            timestamp: new Date(timestamp)
        });

        await search.save();
        res.json({ message: 'Search saved successfully', search });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Get recent searches
export const getRecentSearches = async (req, res) => {
    try {
        const searches = await Search.find({ commuterId: req.user._id })
            .sort({ timestamp: -1 })
            .limit(10);

        res.json({ searches });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Clear all searches
export const clearSearches = async (req, res) => {
    try {
        await Search.deleteMany({ commuterId: req.user._id });
        res.json({ message: 'Search history cleared successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};
