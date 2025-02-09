const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dbconnection=require('./databasemodels/dbconnection.cjs')
const User =require('./databasemodels/users.cjs')
const Reports=require('./databasemodels/reports.cjs')
const Reward =require('./databasemodels/rewards.cjs')
const Client=require('./databasemodels/clients.cjs')
const Advertisement =require('./databasemodels/adv.cjs')
const Transaction=require('./databasemodels/transaction.cjs')
const AnalyticsData=require('./databasemodels/analytics.cjs')

const app = express();
app.use(express.json());
// require('dotenv').config();
// const port = process.env.PORT || 3000;

app.post('/api/auth/register', async(req, res) => {
    const { email, password, role } = req.body;
  
    try {
      const userExists = await User.findOne({ email });
      if (userExists) return res.status(400).json({ msg: 'User already exists' });
  
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      const newUser = new User({
        email,
        password: hashedPassword,
        role,
      });
  
      await newUser.save();
  
      const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  
      res.status(201).json({ token, user: { email: newUser.email, role: newUser.role } });
      console.log(req.body)
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
});

app.post('/api/auth/login', async(req, res) => {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  
      res.json({ token, user: { email: user.email, role: user.role } });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
});


app.post('/api/auth/logout', (req, res) => {
    res.status(200).json({ msg: 'User logged out' });
  });
  

app.get('/api/users/me', async (req, res) => {
    try {
      const token = req.body.token; 
      if (!token) return res.status(401).json({ msg: 'No token provided' });
  
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ msg: 'User not found' });
  
      res.json({ email: user.email, role: user.role });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  

app.post('/api/users/update', async (req, res) => {
    const { email, password, token } = req.body;
  
    try {
      if (!token) return res.status(401).json({ msg: 'No token provided' });
  
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ msg: 'User not found' });

      if (email) user.email = email;
      if (password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
      }
  
      await user.save();
  
      res.json({ msg: 'User profile updated', user: { email: user.email, role: user.role } });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });


app.post('/api/reports', async (req, res) => {
    const { vehicle_registration, date, location, incident_type, description, media_flag } = req.body;
    const { token } = req.body;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const newReport = new Reports({
        vehicle_registration,
        date,
        location,
        incident_type,
        description,
        media_flag,
        user_id: req.user.id,
      });
  
      await newReport.save();
      res.status(201).json({ msg: 'Report submitted successfully', report: newReport });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

app.get('/api/reports', async (req, res) => {
    const { token } = req.headers;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const reports = await Reports.find({ user_id: req.user.id });
      if (!reports.length) return res.status(404).json({ msg: 'No reports found' });
  
      res.json({ reports });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  

app.get('/api/reports/:id', async (req, res) => {
    const { id } = req.params;
    const { token } = req.headers; 
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const report = await Reports.findOne({ _id: id, user_id: req.user.id });
      if (!report) return res.status(404).json({ msg: 'Report not found' });
  
      res.json({ report });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  

app.put('/api/reports/:id', async (req, res) => {
    const { id } = req.params;
    const { status, media_flag, token } = req.body;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const report = await Reports.findOne({ _id: id, user_id: req.user.id });
      if (!report) return res.status(404).json({ msg: 'Report not found' });
  
      await report.save();
  
      res.json({ msg: 'Report updated successfully', report });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
 

app.delete('/api/reports/:id', async (req, res) => {
    const { id } = req.params;
    const { token } = req.body;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const report = await Reports.findOne({ _id: id, user_id: req.user.id });
      if (!report) return res.status(404).json({ msg: 'Report not found' });
  
      await report.remove();
  
      res.json({ msg: 'Report deleted successfully' });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });


app.get('/api/rewards', async (req, res) => {
    const { token } = req.headers;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const rewards = await Reward.find({ user_id: req.user.id });
      if (!rewards.length) return res.status(404).json({ msg: 'No rewards found' });
  
      res.json({ rewards });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  
app.post('/api/rewards/:reportId', async (req, res) => {
    const { reportId } = req.params;
    const { amount, payment_method, token } = req.body;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      const report = await Reports.findById(reportId);
      if (!report) return res.status(404).json({ msg: 'Report not found' });
  
      const newReward = new Reward({
        report_id: reportId,
        user_id: report.user_id, 
        amount,
        payment_method,
      });
  
      await newReward.save();
  
      res.status(201).json({ msg: 'Reward created successfully', reward: newReward });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

app.get('/api/rewards/:id', async (req, res) => {
    const { id } = req.params;
    const { token } = req.headers; 
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const reward = await Reward.findOne({ _id: id, user_id: req.user.id });
      if (!reward) return res.status(404).json({ msg: 'Reward not found' });
  
      res.json({ reward });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  

app.put('/api/rewards/:id', async (req, res) => {
    const { id } = req.params;
    const { payment_status, token } = req.body;
  
    if (!token) return res.status(401).json({ msg: 'No token provided' });
  
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
  
      const reward = await Reward.findOne({ _id: id, user_id: req.user.id });
      if (!reward) return res.status(404).json({ msg: 'Reward not found' });
  
      if (payment_status) reward.payment_status = payment_status;
  
      await reward.save();
  
      res.json({ msg: 'Reward updated successfully', reward });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

  app.post('/api/clients/register', async (req, res) => {
    const { name, email, password } = req.body;
  
    try {
      let client = await Client.findOne({ email });
      if (client) return res.status(400).json({ msg: 'Client already exists' });
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      client = new Client({
        name,
        email,
        password: hashedPassword,
      });
  
      await client.save();
      res.status(201).json({ msg: 'Client registered successfully' });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

  app.post('/api/clients/login', async (req, res) => {
    const { email, password } = req.body;
  
    try {
      const client = await Client.findOne({ email });
      if (!client) return res.status(400).json({ msg: 'Invalid credentials' });
  
      const isMatch = await bcrypt.compare(password, client.password);
      if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
  
      const payload = { id: client.id, name: client.name, email: client.email };
  
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
  
      res.json({ token });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

  app.get('/api/clients/me', async (req, res) => {
    try {
      const client = await Client.findById(req.user.id).select('-password');
      if (!client) return res.status(404).json({ msg: 'Client not found' });
  
      res.json(client);
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });

  app.get('/api/clients/reports', async (req, res) => {
    try {
      const reports = await Reports.find({ client_id: req.user.id });
  
      if (!reports.length) return res.status(404).json({ msg: 'No reports found' });

      const analytics = reports.reduce((acc, report) => {
        acc.totalReports = (acc.totalReports || 0) + 1;
        acc.types[report.incident_type] = (acc.types[report.incident_type] || 0) + 1;
        return acc;
      }, { totalReports: 0, types: {} });
  
      res.json({ reports, analytics });
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  
  router.post("/", authMiddleware, async (req, res) => {
    try {
      const { title, description, image_url, status } = req.body;
      const newAd = new Advertisement({
        client_id: req.user.id, // The logged-in client
        title,
        description,
        image_url,
        status
      });
      await newAd.save();
      res.status(201).json({ msg: "Advertisement created successfully", advertisement: newAd });
    } catch (error) {
      res.status(500).json({ msg: "Server Error", error });
    }
  });
  
  app.post("/api/advertisements", async (req, res) => {
    try {
      const { title, description, image_url, status } = req.body;
      const newAd = new Advertisement({
        client_id: req.user.id, 
        title,
        description,
        image_url,
        status
      });
      await newAd.save();
      res.status(201).json({ msg: "Advertisement created successfully", advertisement: newAd });
    } catch (error) {
      res.status(500).json({ msg: "Server Error", error });
    }
  });

  app.get("/api/get/advertisements", async (req, res) => {
    try {
      const ads = await Advertisement.find({ client_id: req.user.id });
      res.json(ads);
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });

  app.get("/api/advertisements/:id", async (req, res) => {
    try {
      const ad = await Advertisement.findById(req.params.id);
      if (!ad) return res.status(404).json({ msg: "Advertisement not found" });
  
      res.json(ad);
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });

  app.put("/api/advertisements/:id", async (req, res) => {
    try {
      const { title, description, image_url, status } = req.body;
      let ad = await Advertisement.findById(req.params.id);
      if (!ad) return res.status(404).json({ msg: "Advertisement not found" });
  
      ad.title = title || ad.title;
      ad.description = description || ad.description;
      ad.image_url = image_url || ad.image_url;
      ad.status = status || ad.status;
      ad.updated_at = Date.now();
  
      await ad.save();
      res.json({ msg: "Advertisement updated successfully", advertisement: ad });
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });

  router.delete("/api/advertisements/:id", async (req, res) => {
    try {
      const ad = await Advertisement.findById(req.params.id);
      if (!ad) return res.status(404).json({ msg: "Advertisement not found" });
  
      await ad.deleteOne();
      res.json({ msg: "Advertisement deleted successfully" });
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });

  app.post("/api/transactions/media-access", async (req, res) => {
    try {
      const { report_id, amount, payment_method } = req.body;
  
      const validMethods = ["credit_card", "paypal", "bank_transfer"];
      if (!validMethods.includes(payment_method)) {
        return res.status(400).json({ msg: "Invalid payment method" });
      }
  
      const transaction = new Transaction({
        user_id: req.user.id,
        report_id,
        amount,
        payment_method,
        status: "pending"
      });
  
      await transaction.save();
      res.status(201).json({ msg: "Transaction initiated successfully", transaction });
    } catch (error) {
      res.status(500).json({ msg: "Server Error", error });
    }
  });

  app.get("/api/transactions", async (req, res) => {
    try {
      const transactions = await Transaction.find({ user_id: req.user.id });
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });

  app.get("/api/transactions/:id", async (req, res) => {
    try {
      const transaction = await Transaction.findById(req.params.id);
      if (!transaction) return res.status(404).json({ msg: "Transaction not found" });
  
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ msg: "Server Error" });
    }
  });
dbconnection()
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    // console.log(port)
});
