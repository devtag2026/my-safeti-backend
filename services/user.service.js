import User from "../db/models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function getAllUsers() {
  try {
    const users = await User.find();
    return users;
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function registerUser(req, res) {
  const { email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ msg: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ msg: "Server error: JWT secret not defined" });
    }
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res
      .status(201)
      .json({ token, user: { email: newUser.email, role: newUser.role } });
    console.log(req.body);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}

export async function loginUser(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ msg: "Server error: JWT secret not defined" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, user: { email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}

export async function updateUser(req, res) {
  const { email, password, token } = req.body;

  try {
    if (!token) return res.status(401).json({ msg: "No token provided" });

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ msg: "Server error: JWT secret not defined" });
    }
    const decodedUser = jwt.verify(token, process.env.JWT_SECRET);
    if (!decodedUser) return res.status(401).json({ msg: "Invalid token" });

    const user = await User.findById(decodedUser.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    if (email) user.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.json({
      msg: "User profile updated",
      user: { email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}
