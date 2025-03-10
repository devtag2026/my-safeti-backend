import Report from "../models/report.model.js";

export async function createReport(data) {
  const newReport = new Report(data);
  await newReport.save();
  return newReport;
}

export async function getUserReports(userId) {
  const reports = await Report.find({ userId });
  if (!reports) return [];
  return reports;
}

export async function getAllReports(userId) {
  const reports = await Report.find();
  // if (!reports) return [];
  return reports;
}

export async function getReport(userId, id) {
  const report = await Report.findOne({ userId, _id: id });
  if (!report) return null;

  return report;
}

export async function updateReport(id, data) {
  const report = await Report.findById(id);

  if (!report) {
    throw new Error("Report not found");
  }

  if (report.status !== "pending") {
    throw new Error("Only pending reports can be updated");
  }

  const updatedReport = await Report.findByIdAndUpdate(id, data, { new: true });

  return updatedReport;
}

export async function deleteReport(id) {
  const report = await Report.findById(id);

  if (!report) {
    throw new Error("Report not found");
  }

  if (report.status !== "pending") {
    throw new Error("Only pending reports can be deleted");
  }

  await Report.findByIdAndDelete(id);
  return { message: "Report deleted successfully" };
}


export async function getUserReportStats(userId) {
  try {
    const totalReports = await Report.countDocuments({ userId });
    const pendingReports = await Report.countDocuments({ userId, status: "pending" });
    const approvedReports = await Report.countDocuments({ userId, status: "approved" });

    const latestReport = await Report.findOne({ userId })
      .sort({ createdAt: -1 })
      .select("-userId");

    return { totalReports, pendingReports, approvedReports, latestReport };
  } catch (error) {
    console.error(`Error getting report stats: ${error.message}`);
    throw error;
  }
}


export async function filterUserReports(userId, filters) {
  try {
    let query = { userId };

    if (filters.vehicleRegistration) {
      query.vehicleRegistration = { $regex: filters.vehicleRegistration, $options: "i" };
    }
    if (filters.date) {
      query.date = { $gte: new Date(filters.date).setHours(0, 0, 0, 0) };
    }
    if (filters.location) {
      query.location = { $regex: filters.location, $options: "i" };
    }
    if (filters.incidentType) {
      query.incidentType = filters.incidentType;
    }
    if (filters.description) {
      query.description = { $regex: filters.description, $options: "i" };
    }
    if (filters.mediaFlag !== undefined) {
      query.mediaFlag = filters.mediaFlag;
    }
    if (filters.status) {
      query.status = filters.status;
    }

    const reports = await Report.find(query).sort({ createdAt: -1 });
    return reports;
  } catch (error) {
    console.error(`Error filtering reports: ${error.message}`);
    throw error;
  }
}
