import express from 'express';
import { 
    saveSearch, 
    getRecentSearches, 
    clearSearches 
} from '../controller/SearchController.js';
import { authenticateToken, commuterOnly } from '../middleware/auth.js';

const router = express.Router();

// All search routes require authentication and commuter role
router.use(authenticateToken);
router.use(commuterOnly);

// Route search management
router.post('/save-search', saveSearch);
router.get('/recent-searches', getRecentSearches);
router.delete('/clear-searches', clearSearches);

export default router;
