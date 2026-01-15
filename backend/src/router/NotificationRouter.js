import express from 'express';
import {
  createNotification,
  getNotifications,
  getUnseenCount,
  markAsSeen,
  markAllAsSeen
} from '../controller/NotificationController.js';

const router = express.Router();

// POST /api/notifications - Create new notification (Admin)
router.post('/', createNotification);

// GET /api/notifications - Get all notifications
router.get('/', getNotifications);

// GET /api/notifications/unseen/count - Get unseen notifications count
router.get('/unseen/count', getUnseenCount);

// PATCH /api/notifications/:id/seen - Mark notification as seen
router.patch('/:id/seen', markAsSeen);

// PATCH /api/notifications/mark-all-seen - Mark all notifications as seen
router.patch('/mark-all-seen', markAllAsSeen);

export default router;
