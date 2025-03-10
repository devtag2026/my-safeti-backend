import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export async function getUser(id) {
  return await User.findById(id).select("-password");
}

export async function getAllUsers() {
  return await User.find().select("-password");
}

export async function updateUser(userId, updateData) {
  if (updateData.password) {
    const salt = await bcrypt.genSalt(10);
    updateData.password = await bcrypt.hash(updateData.password, salt);
  }

  return await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");
}


