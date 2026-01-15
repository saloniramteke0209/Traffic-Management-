import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  category: {
    type: String,
    enum: ['accident', 'construction', 'traffic', 'weather', 'roadblock', 'potholes', 'other'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'monitoring'],
    default: 'active'
  },
  reportedBy: {
    type: String,
    required: true,
    trim: true
  },
  coordinates: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  estimatedResolutionTime: {
    type: String,
    trim: true
  },
  affectedRoutes: [{
    type: String,
    trim: true
  }],
  images: [{
    type: String,
    trim: true
  }],
  resolvedAt: {
    type: Date
  },
  resolvedBy: {
    type: String,
    trim: true
  },
  resolutionNotes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for better query performance
issueSchema.index({ status: 1, createdAt: -1 });
issueSchema.index({ category: 1, severity: 1 });
issueSchema.index({ location: 1 });

const Issue = mongoose.model('Issue', issueSchema);

export default Issue;
