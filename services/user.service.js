import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export async function getUser(id) {
  return await User.findById(id).select("-password");
}

export async function getAllUsers() {
  return await User.find().select("-password");
}

export async function updateUser(userId, updateData) {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  // If user wants to update password, validate old password first
  if (updateData.oldPassword && updateData.password) {
    const isMatch = await bcrypt.compare(updateData.oldPassword, user.password);
    if (!isMatch) {
      throw new Error("Incorrect old password.");
    }

    // Hash new password before updating
    const salt = await bcrypt.genSalt(10);
    updateData.password = await bcrypt.hash(updateData.password, salt);
  }

  return await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");
}

