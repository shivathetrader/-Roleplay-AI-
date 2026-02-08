const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  role: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  personality: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  speakingStyle: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300
  },
  backstory: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  isNSFW: {
    type: Boolean,
    default: false
  },
  avatar: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Indexes
characterSchema.index({ userId: 1 });
characterSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Character', characterSchema);
