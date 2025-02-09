const mongoose = require('mongoose');
const { Schema } = mongoose;

const analyticsDataSchema = new Schema(
  {
    type: {
      type: String,
      enum: ['incident', 'location', 'driver_profile'],
      required: true,
    },
    data: {
      type: Schema.Types.Mixed,
      required: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AnalyticsData', analyticsDataSchema);
