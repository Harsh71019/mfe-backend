const mongoose = require('mongoose');


const MFESchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  exposes: {
    type: Object,
    default: {}
  },
  routes: [String],
  version: {
    type: String,
    required: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  metadata: {
    description: String,
    owner: String,
    tags: [String]
  }
}, {
  timestamps: true
});

MFESchema.index({ name: 1 });
MFESchema.index({ isActive: 1 });

module.exports = mongoose.model('MFE', MFESchema);