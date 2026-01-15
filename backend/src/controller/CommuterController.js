import { Commuter } from '../model/Commutermodel.js';
import bcrypt from 'bcrypt';

// Get commuter profile
export const getProfile = async (req, res) => {
    try {
        const commuter = await Commuter.findById(req.user._id).select('-password');
        if (!commuter) {
            return res.status(404).json({ error: 'Commuter not found' });
        }
        res.json({ commuter });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Update commuter profile
export const updateProfile = async (req, res) => {
    try {
        const { phone } = req.body;
        const commuter = await Commuter.findByIdAndUpdate(
            req.user._id,
            { phone },
            { new: true, runValidators: true }
        ).select('-password');
        
        res.json({ message: 'Profile updated successfully', commuter });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Change password
export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Current password and new password are required' });
        }

        const commuter = await Commuter.findById(req.user._id);
        const isMatch = await bcrypt.compare(currentPassword, commuter.password);
        
        if (!isMatch) {
            return res.status(400).json({ error: 'Current password is incorrect' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        commuter.password = hashedPassword;
        await commuter.save();

        res.json({ message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Get all commuters (admin only)
export const getAllCommuters = async (req, res) => {
    try {
        const commuters = await Commuter.find().select('-password');
        res.json({ commuters });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Delete commuter account
export const deleteAccount = async (req, res) => {
    try {
        await Commuter.findByIdAndDelete(req.user._id);
        res.json({ message: 'Account deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

// Update login status
export const updateLoginStatus = async (req, res) => {
    try {
        const { isLoggedIn } = req.body;
        const commuter = await Commuter.findByIdAndUpdate(
            req.user._id,
            { isLoggedIn },
            { new: true }
        ).select('-password');
        
        res.json({ message: 'Login status updated', commuter });
    } catch (error) {
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};
