import express from "express";
import { submitFeedback, getFeedbacks } from "../controllers/feedbackController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", submitFeedback);
router.get("/", getFeedbacks);
router.get("/", protectAdmin, getFeedbacks);

export default router;
