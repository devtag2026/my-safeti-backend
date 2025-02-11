import Reward from "../db/models/reward.model.js";
import Report from "../db/models/report.model.js";

export async function getRewards(userId) {
  try {
    const rewards = await Reward.find({ userId });
    return rewards;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function createReward(reportId, body) {
  try {
    const { amount, payment_method } = body;

    const report = await Report.findById(reportId);
    if (!report) return null;

    const newReward = new Reward({
      report_id: reportId,
      user_id: report.userId,
      amount,
      payment_method,
    });

    await newReward.save();

    return newReward;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function getReward(id) {
  try {
    const reward = await Reward.findOne({ _id: id });
    if (!reward) return null;
    return reward;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function updateReward(id, body) {
  try {
    const reward = await Reward.findByIdAndUpdate(id, body, { new: true });
    return reward;
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
}
