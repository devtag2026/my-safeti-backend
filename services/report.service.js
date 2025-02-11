import Report from "../db/models/report.model.js";

export async function createReport(data) {
  try {
    const newReport = new Report(data);
    await newReport.save();
    return newReport;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function getAllReports(userId) {
  try {
    const reports = await Report.find({ userId });
    if (!reports) return [];

    return reports;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function getReport(userId, id) {
  try {
    const report = await Report.findOne({ userId, _id: id });
    if (!report) return null;

    return report;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function updateReport(id, data) {
  try {
    const report = await Report.findByIdAndUpdate(id, data, { new: true });
    if (!report) return res.status(404).json({ msg: "Report not found" });

    return report;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function deleteReport(id) {
  try {
    const report = await Report.findByIdAndDelete(id);
    if (!report) return null;
    return report;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}
