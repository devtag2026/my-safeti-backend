import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export async function getUser(id) {
  try {
    const user = await User.findById(id).select("-password");
    return user;
  } catch (error) {
    return error;
  }
}

export async function updateUser(id, body) {
  const { password } = body;
  try {
    if (password) {
      const salt = await bcrypt.genSalt(10);
      body.password = await bcrypt.hash(password, salt);
    }
    const user = await User.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    }).select("-password");
    return user;
  } catch (error) {
    return error;
  }
}

export const updateClientApprovalStatus = async (userId, status) => {
  console.log(status);
  if (!["approved", "pending", "rejected"].includes(status)) {
    throw new Error("Invalid status value");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { approvalStatus: status },
    { new: true }
  );
  if (!user) throw new Error("User not found");

  return user;
};

export async function getAllUsers() {
  try {
    const user = await User.find();
    return user;
  } catch (error) {
    return error;
  }
}
