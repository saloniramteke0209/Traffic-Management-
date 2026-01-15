import express from 'express';
import { Log, Register, DebugUsers } from '../controller/Authcontroller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', Register);
router.post('/login', Log);

// Debug users (safe to remove later)
router.get('/debug/users', DebugUsers);

// Protected routes - require authentication
router.get('/profile', authenticateToken, (req, res) => {
    res.json({ user: req.user, role: req.role });
});

// Commuter dashboard
router.get('/dashboard', authenticateToken, (req, res) => {
    res.json({ message: 'Welcome to commuter dashboard', user: req.user });
});

// Shared resource
router.get('/shared', authenticateToken, (req, res) => {
    res.json({ message: 'Shared resource', user: req.user, role: req.role });
});

export default router;
