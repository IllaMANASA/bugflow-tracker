import mongoose from 'mongoose';

const statusHistorySchema = new mongoose.Schema({
status: {
  type: String,
  enum: ['Open', 'In Progress', 'Fixed', 'Testing', 'Closed'],
  required: true
},
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  comment: {
    type: String,
    maxlength: [500, 'Comment cannot be more than 500 characters']
  }
});

const bugSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a bug title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a bug description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please provide a bug category'],
    enum: ['UI/UX', 'Backend', 'Database', 'Authentication', 'Performance', 'Security', 'API', 'Other']
  },
  severity: {
    type: String,
    required: [true, 'Please provide bug severity'],
    enum: ['Low', 'Medium', 'High', 'Critical']
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Fixed','Testing', 'Closed'],
    default: 'Open'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  statusHistory: [statusHistorySchema],
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag cannot be more than 20 characters']
  }],
  confidential: {
  type: Boolean,
  default: false
},

  dueDate: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Add initial status to history when creating a bug
bugSchema.pre('save', function(next) {
  if (this.isNew) {
    this.statusHistory.push({
      status: this.status,
      changedBy: this.reportedBy,
      timestamp: new Date(),
      comment: 'Bug reported'
    });
  }
  next();
});

// Add indexes for better performance
bugSchema.index({ status: 1 });
bugSchema.index({ category: 1 });
bugSchema.index({ severity: 1 });
bugSchema.index({ assignedTo: 1 });
bugSchema.index({ reportedBy: 1 });
bugSchema.index({ createdAt: -1 });

export default mongoose.model('Bug', bugSchema);