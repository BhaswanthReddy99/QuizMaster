import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { AppError } from "../middleware/errors";
import { QuizAttempt } from "../models/QuizAttempt";
import { User } from "../models/User";

const router = Router();
router.use(requireAuth);

router.get("/profile", async (req, res, next) => {
  try {
    const [user, attempts] = await Promise.all([
      User.findById(req.userId).select("username email createdAt"),
      QuizAttempt.find({ userId: req.userId, status: "completed" }).select("percentage"),
    ]);
    if (!user) throw new AppError(404, "Profile not found.");
    res.json({ profile: {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      quizzesAttempted: attempts.length,
      averageScore: attempts.length ? Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / attempts.length) : 0,
      bestScore: attempts.length ? Math.max(...attempts.map((item) => item.percentage)) : 0,
    } });
  } catch (error) {
    next(error);
  }
});

router.put("/profile", async (req, res, next) => {
  try {
    const input = z.object({
      username: z.string().trim().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers, and underscores for your username."),
    }).parse(req.body);
    const user = await User.findByIdAndUpdate(req.userId, { username: input.username }, { new: true, runValidators: true })
      .select("username email createdAt");
    if (!user) throw new AppError(404, "Profile not found.");
    res.json({ user: { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt } });
  } catch (error) {
    next(error);
  }
});

export default router;
