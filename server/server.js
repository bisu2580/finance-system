import "dotenv/config";
import express from "express";
import cors from "cors";
import connectToDB from "./config/mongoose.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import recordRoutes from "./routes/recordRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import mongoose from "mongoose";
const app = express();
const defaultPort = 5000;
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(
    `Connection state: ${mongoose.connection.readyState} (0=disc, 1=conn, 2=conn'ing, 3=disc'ing)`,
  );
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("This is backend!!");
});
try {
  await connectToDB();
  app.listen(defaultPort, () => {
    console.log("Port is successfully connected to ", defaultPort);
  });
} catch (error) {
  console.error("Failed to start server due to DB connection error:", error);
}
