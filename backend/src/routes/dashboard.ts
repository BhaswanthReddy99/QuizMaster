import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { Quiz } from "../models/Quiz";
import { QuizAttempt } from "../models/QuizAttempt";

const router = Router();
router.use(requireAuth);

router.get("/stats", async (req, res, next) => {
  try {
    const [availableQuizzes, attempts] = await Promise.all([
      Quiz.countDocuments({ isActive: true }),
      QuizAttempt.find({ userId: req.userId, status: "completed" }).select("percentage score"),
    ]);
    const averageScore = attempts.length
      ? Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / attempts.length)
      : 0;
    const bestScore = attempts.length ? Math.max(...attempts.map((item) => item.percentage)) : 0;
    res.json({ stats: { availableQuizzes, quizzesAttempted: attempts.length, averageScore, bestScore } });
  } catch (error) {
    next(error);
  }
});

router.get("/recent-attempts", async (req, res, next) => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.userId, status: "completed" })
      .sort({ completedAt: -1 })
      .limit(5)
      .populate("quizId", "title category difficulty");
    res.json({ attempts: attempts.map((attempt: any) => ({
      id: attempt.id,
      quiz: attempt.quizId,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      percentage: attempt.percentage,
      completedAt: attempt.completedAt,
    })) });
  } catch (error) {
    next(error);
  }
});

export default router;
