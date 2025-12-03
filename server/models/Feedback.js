import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    feedback: { type: String, required: true },
    sentiment: { type: String, default: "neutral" }
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);
