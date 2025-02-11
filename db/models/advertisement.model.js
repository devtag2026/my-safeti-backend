import mongoose, { Schema, Document, Model } from 'mongoose';

const AdvertisementSchema = new Schema(
  {
    client_id: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image_url: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      required: true,
    },
  },
  { timestamps: true }
);

const Advertisement = mongoose.model('Advertisement', AdvertisementSchema);
export default Advertisement;
