import * as mediaRequestService from "../services/mediaRequest.service.js";

export async function requestMedia(req, res) {
  try {
    const mediaRequest = await mediaRequestService.createMediaRequest(
      req.body.reportId,
      req.user.id
    );
    res.status(201).json(mediaRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getUserMediaRequests(req, res) {
  try {
    const mediaRequests = await mediaRequestService.getMediaRequestsForUser(
      req.user.id
    );
    res.status(200).json(mediaRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getClientMediaRequests(req, res) {
  try {
    const mediaRequests = await mediaRequestService.getClientMediaRequests(
      req.user.id
    );
    res.status(200).json(mediaRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getPendingUploads(req, res) {
  try {
    const requests = await mediaRequestService.getMediaRequestsForUploader(
      req.user.id
    );
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function uploadMedia(req, res) {
  try {
    // console.log(req);
    const mediaUrl = `/uploads/${req.file.filename}`;
    const mediaRequest = await mediaRequestService.uploadMedia(
      req.params.id,
      mediaUrl,
      req.user.id
    );
    res.status(200).json(mediaRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function changeMediaStatus(req, res) {
  try {
    const mediaRequest = await mediaRequestService.updateMediaStatus(
      req.params.id,
      req.body.status
    );
    res.status(200).json(mediaRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
