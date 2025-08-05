const mongoose = require('mongoose');

const FeatureSchema = new mongoose.Schema({
  mfe: {
    type: String,
    required: true,
    trim: true
  },
  features: {
    type: Object,
    default: {}
  }
}, {
  timestamps: true
});

FeatureSchema.index({ mfe: 1 }, { unique: true });

module.exports = mongoose.model('Feature', FeatureSchema);