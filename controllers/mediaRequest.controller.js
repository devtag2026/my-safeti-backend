import * as mediaRequestService from "../services/mediaRequest.service.js";
import { sendEmail } from "../utils/sendEmail.js";

export async function requestMedia(req, res) {
  try {
    const mediaRequest = await mediaRequestService.createMediaRequest(
      req.body.reportId,
      req.body.inquiryText,
      req.user.id
    );
    res.status(201).json(mediaRequest);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
}

export async function sendEmailAndRequestMediaByAdmin(req, res) {
  try {
    const { reportId, subject, message, email } = req.body;
    const inquiryText = "";

    const emailResult = await sendEmail({
      to: email,
      subject,
      html: message,
    });

    if (!emailResult.success) {
      return res
        .status(500)
        .json({ message: "Email failed to send", error: emailResult.error });
    }

    const mediaRequest = await mediaRequestService.createMediaRequest(
      reportId,
      inquiryText,
      req.user.id
    );

    res.status(201).json({ mediaRequest, emailSent: true });
  } catch (error) {
    console.error("sendEmailAndRequestMediaByAdmin error:", error);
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

export async function getAllMediaRequests(req, res) {
  try {
    const requests = await mediaRequestService.getAllMediaRequests();
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function uploadMedia(req, res) {
  try {
    const { id } = req.params;
    const mediaFiles = req.files;
    const fileUrls = mediaFiles.map((file) => file.path);

    const updatedMediaRequest = await mediaRequestService.uploadMedia(
      id,
      fileUrls
    );
    res.status(200).json(updatedMediaRequest);
  } catch (error) {
    console.error("Error uploading media:", error.message);
    res.status(500).json({ message: error.message });
  }
}

export const getUploadedMediaRequests = async (req, res) => {
  try {
    const mediaRequests = await mediaRequestService.getAllUploadedMedia();
    return res.status(200).json(mediaRequests);
  } catch (error) {
    console.error("Error in controller:", error.message);
    return res.status(500).json({ message: error.message });
  }
};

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

// Fetch media request stats (daily, weekly, monthly, last month, and change)

export async function getMediaRequests(req, res) {
  try {
    const stats = await mediaRequestService.getMediaRequestsStats();
    return res.status(200).json(stats);
  } catch (error) {
    console.error("Error fetching media requests:", error);
    return res.status(500).json({ message: error.message });
  }
}
