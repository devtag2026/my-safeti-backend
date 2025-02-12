import * as userService from "../services/user.service.js";

export async function getUser(req, res) {
  try {
    const user = await userService.getUser(req.user.id);
    if (!user) return user;
    res.status(200).json(user);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateUser(req, res) {
  try {
    const user = await userService.updateUser(req.user.id, req.body);
    if (!user) return user;   
    res.status(200).json(user);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
} 