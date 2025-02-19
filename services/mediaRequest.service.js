import MediaRequest from "../models/mediaRequest.model.js"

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

export async function uploadMedia(requestId, mediaUrl, userId) {
  return await MediaRequest.findByIdAndUpdate(
    requestId,
    { mediaUrl, uploadedBy: userId, status: "uploaded" },
    { new: true }
  );
}

export async function updateMediaStatus(requestId, status) {
  return await MediaRequest.findByIdAndUpdate(
    requestId,
    { status },
    { new: true }
  );
}
