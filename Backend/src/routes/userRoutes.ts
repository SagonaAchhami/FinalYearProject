
import express, { Response } from "express";
import User from "../models/User";
import authMiddleware, {
  AuthRequest,
} from "../middleware/authMiddleware";

const router = express.Router();

// Get logged-in student's profile
router.get(
  "/me",
  authMiddleware,
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const user = await User.findById(req.userId);

      if (!user) {
        res.status(404).json({
          message: "Student not found.",
        });
        return;
      }

      res.status(200).json({
        message: "Profile retrieved successfully!",
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
      });
    } catch (error) {
      console.error("Profile error:", error);

      res.status(500).json({
        message: "Unable to retrieve profile.",
      });
    }
  }
);

// Update logged-in student's profile
router.put(
  "/me",
  authMiddleware,
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { fullName } = req.body;

      if (!fullName || !fullName.trim()) {
        res.status(400).json({
          message: "Full name is required.",
        });
        return;
      }

      const user = await User.findByIdAndUpdate(
        req.userId,
        { fullName: fullName.trim() },
        { new: true, runValidators: true }
      );

      if (!user) {
        res.status(404).json({
          message: "Student not found.",
        });
        return;
      }

      res.status(200).json({
        message: "Profile updated successfully!",
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
      });
    } catch (error) {
      console.error("Profile update error:", error);
      res.status(500).json({
        message: "Unable to update profile.",
      });
    }
  }
);

export default router;
