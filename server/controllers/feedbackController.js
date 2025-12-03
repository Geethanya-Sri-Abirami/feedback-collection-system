import Feedback from "../models/Feedback.js";

export const submitFeedback = async (req, res) => {
  try {
    const { name, feedback } = req.body;

    const newFeedback = await Feedback.create({ name, feedback });

    res.status(201).json(newFeedback);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getFeedbacks = async (req, res) => {
  try {
    const data = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
