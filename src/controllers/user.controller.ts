import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { UserModel } from "../models/User.js";

// Helper to generate JWT
const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: "7d", // Token valid for 7 days
  });
};

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password, timezone } = req.body;
    const existingUser = await UserModel.findOne({ email });

    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const user = await UserModel.create({
      email,
      password,
      timezone: timezone || "UTC",
    });

    res.status(201).json({
      message: "User created successfully",
      token: generateToken(user._id.toString()), // Return token on signup
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(user._id.toString()), // Return token on login
      userId: user._id,
      timezone: user.timezone,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
