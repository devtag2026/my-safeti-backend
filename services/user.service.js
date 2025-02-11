import User from "../db/models/user.model.js";
import bcrypt from "bcryptjs";

export async function getUser(id) {
  try {
    const user = await User.findById(id).select("-password");
    return user;
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateUser(body) {
  const { password } = body;
  try {
    if (password) {
      const salt = await bcrypt.genSalt(10);
      body.password = await bcrypt.hash(password, salt);
    }
    const user = await User.findByIdAndUpdate(id, body, { new: true });
    return user;
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}
