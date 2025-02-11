import express from 'express';
import connectToDB from './config/db.config.js';
import cors from 'cors';

import dotenv from 'dotenv'
dotenv.config()

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use('api/auth', require('./routes/auth.route.js'));
app.use('api/user', require('./routes/user.route.js'));
app.use('api/advertisement', require('./routes/advertisement.route.js'));
app.use('api/reward', require('./routes/reward.route.js'));
app.use('api/report', require('./routes/report.route.js'));

// Connect to the database
connectToDB()

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
