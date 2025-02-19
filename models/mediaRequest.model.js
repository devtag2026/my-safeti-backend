import mongoose, { Schema } from "mongoose";

const MediaRequestSchema = new Schema(
  {
    report: { type: Schema.Types.ObjectId, ref: "Report", required: true },
    requestedBy: { type: Schema.Types.ObjectId, ref: "User", required: true }, // Client who requested
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User" }, // User who uploaded media
    mediaUrl: { type: String }, // Stores the uploaded file URL
    status: {
      type: String,
      enum: ["pending", "uploaded", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const MediaRequest = mongoose.model("MediaRequest", MediaRequestSchema);
export default MediaRequest;
