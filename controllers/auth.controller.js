import * as authService from "../services/auth.service.js";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const registerUser = async (req, res) => {
  try {
    return await authService.registerUser(req, res);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    // console.log(req)
    const result = await authService.loginUser(req, res);
    // authService handles the response; keep compatibility
  } catch (error) {
    return res.status(500).json({ msg: "Server error" });
  }
};

export const sendEmail = async (req, res) => {
  try {
    const { subject, message, email } = req.body;

    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"SafeStreet AU" <${process.env.SMTP_USER}>`,
      to: email,
      subject: subject,
      html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <p>${message}</p>
            </div>
          `,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return res.status(500).json({
          message: "Error sending email",
          success: false,
        });
      } else {
        console.log("Email sent: " + info.response);
        res.status(200).json({
          message: "Email sent successfully",
          success: true,
        });
      }
    });
  } catch (error) {
    console.error("Error in emailSender:", error);
    res.status(500).json({
      message: "Internal Server Error...",
      success: false,
    });
  }
};
