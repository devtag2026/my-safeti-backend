import * as rewardService from "../services/reward.service.js";

export async function createReward(req, res) {
  try {
    const data = {...req.body, userId: req.user.id};
    const reward = await rewardService.createReward(data);
    if (!reward) return res.status(400).json({ msg: "Invalid data" });
    return res.status(201).json({ reward });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getRewards(req, res) {
  try {
    const rewards = await rewardService.getRewards(req.user.id);
    return res.status(200).json({ rewards });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getReward(req, res) {
  try {
    const reward = await rewardService.getReward(req.params.id);
    if (!reward) return res.status(404).json({ msg: "Reward not found" });
    return res.status(200).json({ reward });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateReward(req, res) {
  try {
    const reward = await rewardService.updateReward(id, req.body);
    return res.status(200).json({ reward });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
