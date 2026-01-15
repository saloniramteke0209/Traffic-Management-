import Notification from '../model/NotificationModel.js';

// Create a new notification (Admin only)
export const createNotification = async (req, res) => {
  try {
    const { title, fine, description, createdBy } = req.body;

    if (!title || fine === undefined || !description || !createdBy) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: title, fine, description, createdBy'
      });
    }

    const notification = new Notification({
      title,
      fine,
      description,
      createdBy,
      status: 'unseen'
    });

    await notification.save();

    res.status(201).json({
      success: true,
      message: 'Notification created successfully',
      data: notification
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all notifications for users
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(50); // Limit to last 50 notifications

    const unseenCount = notifications.filter(n => n.status === 'unseen').length;

    res.status(200).json({
      success: true,
      data: notifications,
      unseenCount
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get unseen notifications count
export const getUnseenCount = async (req, res) => {
  try {
    const unseenCount = await Notification.countDocuments({ status: 'unseen' });

    res.status(200).json({
      success: true,
      unseenCount
    });
  } catch (error) {
    console.error('Error fetching unseen count:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Mark notification as seen
export const markAsSeen = async (req, res) => {
  try {
    const { id } = req.params;

    const notification = await Notification.findByIdAndUpdate(
      id,
      { status: 'seen' },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Notification marked as seen',
      data: notification
    });
  } catch (error) {
    console.error('Error marking notification as seen:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Mark all notifications as seen
export const markAllAsSeen = async (req, res) => {
  try {
    const result = await Notification.updateMany(
      { status: 'unseen' },
      { status: 'seen' }
    );

    res.status(200).json({
      success: true,
      message: 'All notifications marked as seen',
      data: {
        modifiedCount: result.modifiedCount
      }
    });
  } catch (error) {
    console.error('Error marking all notifications as seen:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};
