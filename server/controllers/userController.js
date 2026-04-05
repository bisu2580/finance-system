import User from "../models/UserModel.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ success: true, count: users.length, users });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { role, name } = req.body;
    const updateData = {};
    if (role) {
      if (!["admin", "analyst", "viewer"].includes(role)) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid role specified" });
      }
      updateData.role = role;
    }
    if (name) {
      if (!["admin", "analyst", "viewer"].includes(role)) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid role specified" });
      }
      updateData.name = name;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true },
    ).select("-password");

    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res.status(200).json({
      success: true,
      user: updatedUser,
      message: "User updated successfully",
    });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const toggleUserStates = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    user.status = user.status === "active" ? "inactive" : "active";
    await user.save();

    res.status(200).json({
      success: true,
      user: { _id: user._id, name: user.name, status: user.status },
      message: `User status changed to ${user.status}`,
    });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
