import Report from "./db/models/report.model.js";

export async function getAllReports(req, res) {
  const {
    vehicle_registration,
    date,
    location,
    incident_type,
    description,
    media_flag,
  } = req.body;
  const { token } = req.body;

  if (!token) return res.status(401).json({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    const newReport = new Report({
      vehicle_registration,
      date,
      location,
      incident_type,
      description,
      media_flag,
      user_id: req.user.id,
    });

    await newReport.save();
    res
      .status(201)
      .json({ msg: "Report submitted successfully", report: newReport });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}

export async function getReport() {
  const { id } = req.params;
  const { token } = req.headers;

  if (!token) return res.status(401).json({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    const report = await Report.findOne({ _id: id, user_id: req.user.id });
    if (!report) return res.status(404).json({ msg: "Report not found" });

    res.json({ report });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}
