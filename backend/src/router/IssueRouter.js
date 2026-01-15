import express from 'express';
import {
  createIssue,
  getAllIssues,
  getActiveIssues,
  updateIssueStatus,
  getIssueStats,
  deleteIssue
} from '../controller/IssueController.js';

const router = express.Router();

// Public routes
router.post('/report', createIssue);
router.get('/active', getActiveIssues);
router.get('/stats', getIssueStats);

// Admin routes (add authentication middleware as needed)
router.get('/all', getAllIssues);
router.patch('/:id/status', updateIssueStatus);
router.delete('/:id', deleteIssue);

export default router;
