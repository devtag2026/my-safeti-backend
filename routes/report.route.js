import { Router} from "express";
const router = Router();
import * as reportController from "../controllers/report.controller";

router.post("/api/report", userController.registerUser);

router.post("/api/report/:id", userController.loginUser);

router.get("/api/users", userController.getAllUsers);

router.put('/api/users/update', userController.updateUser);


// app.get('/api/reports/:id', async (req, res) => {
//     const { id } = req.params;
//     const { token } = req.headers; 
  
//     if (!token) return res.status(401).json({ msg: 'No token provided' });
  
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
  
//       const report = await Report.findOne({ _id: id, user_id: req.user.id });
//       if (!report) return res.status(404).json({ msg: 'Report not found' });
  
//       res.json({ report });
//     } catch (error) {
//       res.status(500).json({ msg: 'Server error' });
//     }
//   });
  

// app.put('/api/reports/:id', async (req, res) => {
//     const { id } = req.params;
//     const { status, media_flag, token } = req.body;
  
//     if (!token) return res.status(401).json({ msg: 'No token provided' });
  
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
  
//       const report = await Report.findOne({ _id: id, user_id: req.user.id });
//       if (!report) return res.status(404).json({ msg: 'Report not found' });
  
//       await report.save();
  
//       res.json({ msg: 'Report updated successfully', report });
//     } catch (error) {
//       res.status(500).json({ msg: 'Server error' });
//     }
//   });
 

// app.delete('/api/reports/:id', async (req, res) => {
//     const { id } = req.params;
//     const { token } = req.body;
  
//     if (!token) return res.status(401).json({ msg: 'No token provided' });
  
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
  
//       const report = await Report.findOne({ _id: id, user_id: req.user.id });
//       if (!report) return res.status(404).json({ msg: 'Report not found' });
  
//       await report.deleteOne();
  
//       res.json({ msg: 'Report deleted successfully' });
//     } catch (error) {
//       res.status(500).json({ msg: 'Server error' });
//     }
//   });
