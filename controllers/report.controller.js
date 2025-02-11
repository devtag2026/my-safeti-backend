import * as reportService from "../services/report.service.js";
import jwt from "jsonwebtoken";

export async function createReport(req, res) {
  try {
    const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    const data = { ...req.body, userId: decoded.user.id };
    const report = await reportService.createReport(data);
    return res.status(201).json({ report });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getAllReports(req, res) {
  try {
    const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    const reports = await reportService.getAllReports(decoded.user.id);
    return res.status(200).json({ reports });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getReport(req, res) {
  try {
    const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    const report = await reportService.getReport(
      decoded.user.id,
      req.params.id
    );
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
