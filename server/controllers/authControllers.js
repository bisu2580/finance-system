import User from "../models/UserModel.js";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../services/generateTokens.js";
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "viewer",
    });
    const accessToken = generateAccessToken(newUser);
    const refreshToken = generateRefreshToken(newUser);
    newUser.refreshToken = refreshToken;
    // newUser.accessToken = accessToken;
    await newUser.save();
    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
    });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ message: "Internal server error" });
  }
  res.status(200).json({ message: "Haha" });
};
export const loginUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "name and password are required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found");
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log("Invalid password");
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }
    if (user.name !== name) {
      console.log("Invalid name");
      return res.status(401).json({ success: false, message: "Invalid name" });
    }
    const refreshToken = generateRefreshToken(user);
    const accessToken = generateAccessToken(user);
    user.refreshToken = refreshToken;
    user.accessToken = accessToken;
    await user.save();
    res.json({
      success: true,
      data: {
        user,
      },
      message: "User logged in successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: error.message });
  }
};
export const logoutUser = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res
      .status(400)
      .json({ success: false, message: "Refresh token is required" });
  }
  try {
    const user = await User.findOne({ refreshToken });
    if (!user) {
      console.log("User not found");
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    user.refreshToken = "";
    await user.save();
    res.json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: error.message });
  }
  res.status(200).json({ message: "Logout placeholder" });
};
export const getUser = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid user data in token" });
    }
    const userData = await User.findById(req.user.id);
    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res.status(200).json({
      success: true,
      user: userData,
      message: "User fetched successfully",
    });
  } catch (err) {
    console.error("Error in getUser:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error: " + err.message,
    });
  }
};
