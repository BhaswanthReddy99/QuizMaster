import { Router } from "express";
import mongoose from "mongoose";
import { requireAuth } from "../middleware/auth";
import { AppError } from "../middleware/errors";
import { QuizAttempt } from "../models/QuizAttempt";
import { Quiz } from "../models/Quiz";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.userId, status: "completed" })
      .sort({ completedAt: -1 })
      .populate("quizId", "title category difficulty");
    res.json({ attempts: attempts.map((attempt: any) => ({
      id: attempt.id,
      quiz: attempt.quizId,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      correctAnswers: attempt.correctAnswers,
      incorrectAnswers: attempt.incorrectAnswers,
      percentage: attempt.percentage,
      completedAt: attempt.completedAt,
    })) });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError(400, "Invalid attempt id.");
    const attempt: any = await QuizAttempt.findOne({ _id: req.params.id, userId: req.userId, status: "completed" })
      .populate("quizId", "title category difficulty");
    if (!attempt) throw new AppError(404, "Quiz attempt not found.");
    const quiz: any = attempt.quizId;
    res.json({
      result: {
        attemptId: attempt.id,
        quizId: quiz.id,
        quizTitle: quiz.title,
        category: quiz.category,
        difficulty: quiz.difficulty,
        totalQuestions: attempt.totalQuestions,
        correctAnswers: attempt.correctAnswers,
        incorrectAnswers: attempt.incorrectAnswers,
        unanswered: attempt.totalQuestions - attempt.correctAnswers - attempt.incorrectAnswers,
        score: attempt.score,
        totalMarks: attempt.totalMarks,
        percentage: attempt.percentage,
        timeTaken: attempt.timeTaken,
        completedAt: attempt.completedAt,
        review: attempt.answerReview,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
