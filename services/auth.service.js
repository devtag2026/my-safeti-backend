import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function registerUser(req, res) {
  const { fullName, email, phone, password, role, state } = req.body;

  try {
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      const field = existingUser.email === email ? "email" : "phone";
      return res
        .status(400)
        .json({ msg: `User with this ${field} already exists` });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role,
      state,
    });

    if (role === "user") {
      newUser.approvalStatus = "approved";
    }

    await newUser.save();

    if (!process.env.JWT_SECRET) {
      return res
        .status(500)
        .json({ msg: "Server error: JWT secret not defined" });
    }

    const token = jwt.sign(
      {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        state: newUser.state,
        approvalStatus: newUser.approvalStatus,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ msg: "Error in registering user" });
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
      return res
        .status(500)
        .json({ msg: "Server error: JWT secret not defined" });
    }

    const data = {
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    };
    const token = jwt.sign(data, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      token,
      user: {
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        approvalStatus: user.approvalStatus,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
}
