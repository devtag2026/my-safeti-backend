import * as reportService from "../services/report.service.js";

export async function createReport(req, res) {
  try {
    const data = { ...req.body, userId: req.user.id };
    const report = await reportService.createReport(data);
    return res.status(201).json({ report });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getAllReports(req, res) {
  try {
    const reports = await reportService.getAllReports(req.user.id);
    return res.status(200).json({ reports });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getReport(req, res) {
  try {
    const report = await reportService.getReport(req.user.id, req.params.id);
    return res.status(200).json({ report });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateReport(req, res) {
  try {
    const report = await reportService.updateReport(req.params.id, req.body);
    return res.status(200).json({ report });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function deleteReport(req, res) {
  try {
    const report = await reportService.deleteReport(req.params.id);
    return res.status(204).json({ report });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
