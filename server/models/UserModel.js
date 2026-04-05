import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
  role: {
    type: String,
    enum: ["admin", "analyst", "viewer"],
    default: "viewer",
  },
  refreshToken: {
    type: String,
    default: "",
  },
  accessToken: {
    type: String,
    default: "",
  },
});
export default mongoose.model("User", userSchema);
