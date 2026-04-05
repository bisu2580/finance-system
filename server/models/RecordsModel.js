import mongoose from "mongoose";
const recordSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
  },
  recordType: {
    type: String,
    enum: ["income", "expenditure"],
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  description: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});
export default mongoose.model("Record", recordSchema);
