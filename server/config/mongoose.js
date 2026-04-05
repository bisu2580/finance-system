import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Congrats!!! MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err; // Re-throw to inform caller that connection failed
  }
};
export default connectToDB;
