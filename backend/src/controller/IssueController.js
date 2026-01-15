import Issue from '../model/IssueModel.js';

// Create a new issue report
export const createIssue = async (req, res) => {
  try {
    const { title, description, location, category, severity, coordinates, images, reportedBy } = req.body;

    if (!title || !description || !location || !category || !reportedBy) {
      return res.status(400).json({
        success: false,
        message: 'Required fields: title, description, location, category, reportedBy'
      });
    }

    const issue = new Issue({
      title,
      description,
      location,
      category,
      severity: severity || 'medium',
      coordinates: coordinates || { lat: 0, lng: 0 },
      images: images || [],
      reportedBy,
      status: 'active'
    });

    await issue.save();

    res.status(201).json({
      success: true,
      message: 'Issue reported successfully',
      data: issue
    });
  } catch (error) {
    console.error('Error creating issue:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all issues (for admin)
export const getAllIssues = async (req, res) => {
  try {
    const { status, category, severity, page = 1, limit = 20 } = req.query;

    // Build filter
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (severity) filter.severity = severity;

    const options = {
      sort: { createdAt: -1 },
      limit: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit)
    };

    const issues = await Issue.find(filter, null, options);
    const total = await Issue.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: issues,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching issues:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get active issues (for public display)
export const getActiveIssues = async (req, res) => {
  try {
    const { category, severity, location } = req.query;

    // Build filter for active issues only
    const filter = { status: 'active' };
    if (category) filter.category = category;
    if (severity) filter.severity = severity;
    if (location) {
      filter.$or = [
        { location: { $regex: location, $options: 'i' } },
        { description: { $regex: location, $options: 'i' } }
      ];
    }

    const issues = await Issue.find(filter)
      .sort({ createdAt: -1 })
      .limit(50); // Limit to recent 50 active issues

    res.status(200).json({
      success: true,
      data: issues,
      count: issues.length
    });
  } catch (error) {
    console.error('Error fetching active issues:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update issue status (for admin)
export const updateIssueStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, resolutionNotes, resolvedBy } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Issue ID is required'
      });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (resolutionNotes) updateData.resolutionNotes = resolutionNotes;
    if (resolvedBy) updateData.resolvedBy = resolvedBy;

    if (status === 'resolved') {
      updateData.resolvedAt = new Date();
    }

    const issue = await Issue.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Issue updated successfully',
      data: issue
    });
  } catch (error) {
    console.error('Error updating issue:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get issue statistics
export const getIssueStats = async (req, res) => {
  try {
    const stats = await Issue.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalIssues = await Issue.countDocuments();
    const activeIssues = await Issue.countDocuments({ status: 'active' });
    const resolvedIssues = await Issue.countDocuments({ status: 'resolved' });

    res.status(200).json({
      success: true,
      data: {
        total: totalIssues,
        active: activeIssues,
        resolved: resolvedIssues,
        byStatus: stats[0],
        byCategory: stats[1],
        bySeverity: stats[2]
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Delete issue (for admin)
export const deleteIssue = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Issue ID is required'
      });
    }

    const issue = await Issue.findByIdAndDelete(id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Issue deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting issue:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};
