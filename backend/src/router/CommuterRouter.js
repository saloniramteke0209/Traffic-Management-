import express from 'express';
import { 
    getProfile, 
    updateProfile, 
    changePassword, 
    getAllCommuters, 
    deleteAccount, 
    updateLoginStatus
} from '../controller/CommuterController.js';
import { authenticateToken, commuterOnly } from '../middleware/auth.js';

const router = express.Router();

// All commuter routes require authentication and commuter role
router.use(authenticateToken);
router.use(commuterOnly);

// Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/password', changePassword);
router.put('/login-status', updateLoginStatus);

// Account management
router.delete('/account', deleteAccount);

// Admin routes (if needed in future)
router.get('/all', getAllCommuters);

export default router;
