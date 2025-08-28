import express from "express";
import connectToDB from "./config/db.config.js";
import cors from "cors";
import cron from "node-cron";
import { scrapeStatsAndSave } from "./utils/deathStatsScrapper.js";

import dotenv from "dotenv";
dotenv.config();

// importing routes
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import advertisementRoutes from "./routes/advertisement.route.js";
import rewardRoutes from "./routes/reward.route.js";
import reportRoutes from "./routes/report.route.js";
import transactionRoutes from "./routes/transaction.route.js";
import mediaRequestRouter from "./routes/mediaRequest.route.js";
import homeRoutes from "./routes/home.route.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/advertisements", advertisementRoutes);
app.use("/api/reward", rewardRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/transaction", transactionRoutes);
app.use("/api/media-requests", mediaRequestRouter);
app.use("/api/home", homeRoutes);

// 404 and error handler
app.use(notFound);
app.use(errorHandler);

// Connect to the database
connectToDB();

cron.schedule("0 2 * * *", () => {
  scrapeStatsAndSave();
});

// Start the server
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
export default app;
