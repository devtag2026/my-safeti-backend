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
  if (!reports) return [];
  return reports;
}

export async function getReport(userId, id) {
  const report = await Report.findOne({ userId, _id: id });
  if (!report) return null;

  return report;
}

export async function updateReport(id, data) {
  const report = await Report.findByIdAndUpdate(id, data, { new: true });
  if (!report) return res.status(404).json({ msg: "Report not found" });

  return report;
}

export async function deleteReport(id) {
  const report = await Report.findByIdAndDelete(id);
  if (!report) return null;
  return report;
}
