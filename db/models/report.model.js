import mongoose, { Schema, Document, Model } from 'mongoose';

const ReportSchema = new Schema(
  {
    vehicleRegistration: {
      type: String,
      required: true,
      unique: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    location: {
      type: String,
      required: true,
    },
    incidentType: {
      type: String,
      enum: ['accident', 'dangerous driving', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    mediaFlag: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

const Report = mongoose.model('Report', ReportSchema);
export default Report;
