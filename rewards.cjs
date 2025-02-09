const mongoose = require('mongoose');
const { Schema } = mongoose;

const rewardSchema = new Schema(
  {
    report_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Report',
      required: true,
    },
    amount: {
      type: Schema.Types.Decimal128,
      required: true,
    },
    payment_status: {
      type: String,
      enum: ['pending', 'paid'],
      default: 'pending',
      required: true,
    },
    payment_method: {
      type: String,
      enum: ['stripe', 'paypal'],
      required: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reward', rewardSchema);
