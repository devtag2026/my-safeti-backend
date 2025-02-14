import * as authService from "../services/auth.service.js";

export const registerUser = async (req, res) => {
  try {
    return await authService.registerUser(req, res);
  } catch (error) {
    console.log(error)
    return res.status(500).json({ msg: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    return await authService.loginUser(req, res);
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
};
