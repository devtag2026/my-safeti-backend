import * as rewardService from "../services/reward.service.js";


export async function getRewards (req, res) {
    try {
        const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
        const rewards = await rewardService.getRewards(decoded.user.id);
        return res.status(200).json({ rewards });
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function createReward (req, res) {
    try {
        const reward = await rewardService.createReward(req.params.reportId, req.body);
        return res.status(201).json({ reward });
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function getReward (req, res) {
    try {
        const reward = await rewardService.getReward(req.params.id);
        return res.status(200).json({ reward });
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function updateReward (req, res) {
    try {
        const reward = await rewardService.updateReward(id, req.body);
        return res.status(200).json({ reward });
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}