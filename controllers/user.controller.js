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

export const changeClientStatus = async (req, res) => {
  try {
    const { status } = req.body; // "approved" | "pending" | "rejected"
    const updatedUser = await userService.updateClientApprovalStatus(
      req.params.id,
      status
    );

    res
      .status(200)
      .json({ message: `Client ${status} successfully`, user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export async function getAllUsers(req, res) {
  try {
    const user = await userService.getAllUsers();
    if (!user) return user;
    res.status(200).json(user);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
