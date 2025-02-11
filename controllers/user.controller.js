import * as userService from "../services/user.service.js";
import jwt from "jsonwebtoken";

export async function getUser(req, res) {
  try {
    const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    const users = await userService.getUser(decoded.user.id);
    res.status(200).json(users);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateUser(req, res) {
  try {
    const decoded = jwt.verify(req.headers.authorization, process.env.JWT_SECRET);
    const user = await userService.updateUser(decoded.user.id, req.body);
    res.status(200).json(user);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}