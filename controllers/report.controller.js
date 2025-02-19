import * as reportService from "../services/report.service.js";

export async function createReport(req, res) {
  try {
    const data = { ...req.body, userId: req.user.id };
    const report = await reportService.createReport(data);

    return res.status(201).json({ report });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function getUserReports(req, res) {
  try {
    console.log(req.user);
    const reports = await reportService.getUserReports(req.user.id);
    return res.status(200).json({ reports });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function getAllReports(req, res) {
  try {
    const reports = await reportService.getAllReports();
    return res.status(200).json({ reports });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function getReport(req, res) {
  try {
    const report = await reportService.getReport(req.user.id, req.params.id);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    return res.status(200).json({ report });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function updateReport(req, res) {
  try {
    const report = await reportService.updateReport(req.params.id, req.body);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    return res.status(200).json({ report });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

export async function deleteReport(req, res) {
  try {
    const report = await reportService.deleteReport(req.params.id);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    return res.status(204).json();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
