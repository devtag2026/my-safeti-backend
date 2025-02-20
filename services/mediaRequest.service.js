import MediaRequest from "../models/mediaRequest.model.js";

export async function createMediaRequest(reportId, clientId) {
  return await MediaRequest.create({ report: reportId, requestedBy: clientId });
}

export async function getMediaRequestsForUser(userId) {
  return await MediaRequest.find()
    .populate({
      path: "report",
      match: { userId: userId },
    })
    .then((requests) => requests.filter((request) => request.report !== null));
}

export async function getClientMediaRequests(userId) {
  return await MediaRequest.find({ requestedBy: userId }).populate("report");
}

export async function getMediaRequestsForUploader(userId) {
  return await MediaRequest.find({ status: "pending" }).populate("report");
}

export const uploadMedia = async (requestId, fileUrls) => {
  const mediaRequest = await MediaRequest.findByIdAndUpdate(
    requestId,
    { $push: { mediaUrls: { $each: fileUrls } }, status: "uploaded" },
    { new: true }
  );
  return mediaRequest;
};

export async function updateMediaStatus(requestId, status) {
  return await MediaRequest.findByIdAndUpdate(
    requestId,
    { status },
    { new: true }
  );
}

export const getAllUploadedMedia = async () => {
  const mediaRequests = await MediaRequest.find({ status: "uploaded" })
    .populate("report")
    .populate("requestedBy")
    .populate("uploadedBy");
  return mediaRequests;
};
