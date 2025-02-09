const mongoose=require('mongoose')
const { Schema } = mongoose;
const reportSchema = new Schema(
    {
      vehicle_registration: {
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
      incident_type: {
        type: String,
        enum: ['accident', 'dangerous driving', 'other'],
        required: true,
      },
      description: {
        type: String,
        required: true,
      },
      media_flag: {
        type: Boolean,
        default: false,
      },
      status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
      },
      user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      created_at: {
        type: Date,
        default: Date.now,
      },
      updated_at: {
        type: Date,
        default: Date.now,
      },
    },
    { timestamps: true }
  );
  

module.exports=mongoose.model('Reports',reportSchema)