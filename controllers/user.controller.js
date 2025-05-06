import * as userService from "../services/user.service.js";

export async function getUser(req, res) {
  try {
    // console.log("User from req:", req.user);

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized - No user data found" });
    }

    const user = await userService.getUser(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getUser:", error.message);
    res.status(500).json({ message: error.message });
  }
}

export async function getAllUsers(req, res) {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateUser(req, res) {
  try {
    const userId = req.params.id || req.user.id;

    const updatedUser = await userService.updateUser(userId, req.body);

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


export async function getNewSignups(req, res) {
  try {
    const stats = await userService.getNewSignupsStats();
    res.status(200).json(stats);
  } catch (error) {
    console.error("Error fetching new signups:", error);
    res.status(500).json({ message: error.message });
  }
}

