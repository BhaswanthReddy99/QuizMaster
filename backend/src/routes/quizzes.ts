import { Router } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { AppError } from "../middleware/errors";
import { Quiz } from "../models/Quiz";
import { QuizAttempt } from "../models/QuizAttempt";
import "../models/Question";

const router = Router();
const answerSchema = z.object({
  questionId: z.string().refine(mongoose.isValidObjectId, "Invalid question."),
  selectedIndex: z.number().int().min(0).max(3).nullable(),
});

function publicQuiz(quiz: any) {
  return {
    id: quiz.id,
    title: quiz.title,
    description: quiz.description,
    category: quiz.category,
    difficulty: quiz.difficulty,
    duration: quiz.duration,
    questionCount: quiz.questions.length,
    questions: quiz.questions.map((question: any) => ({
      id: question.id,
      questionText: question.questionText,
      options: question.options,
    })),
  };
}

router.get("/", async (_req, res, next) => {
  try {
    const quizzes = await Quiz.find({ isActive: true }).sort({ category: 1, difficulty: 1, title: 1 });
    res.json({
      quizzes: quizzes.map((quiz) => ({
        id: quiz.id,
        title: quiz.title,
        description: quiz.description,
        category: quiz.category,
        difficulty: quiz.difficulty,
        duration: quiz.duration,
        questionCount: quiz.questions.length,
      })),
    });
  } catch (error) {
    next(error);
  }
});

router.get("/category/:category", async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ category: req.params.category, isActive: true }).sort({ difficulty: 1, title: 1 });
    res.json({ quizzes: quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      category: quiz.category,
      difficulty: quiz.difficulty,
      duration: quiz.duration,
      questionCount: quiz.questions.length,
    })) });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError(400, "Invalid quiz id.");
    const quiz = await Quiz.findOne({ _id: req.params.id, isActive: true })
      .populate({ path: "questions", select: "questionText options" });
    if (!quiz) throw new AppError(404, "Quiz not found.");
    res.json({ quiz: publicQuiz(quiz) });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/start", requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError(400, "Invalid quiz id.");
    const quiz = await Quiz.findOne({ _id: req.params.id, isActive: true })
      .populate({ path: "questions", select: "questionText options explanation marks" });
    if (!quiz) throw new AppError(404, "Quiz not found.");
    const attempt = await QuizAttempt.create({
      userId: req.userId,
      quizId: quiz.id,
      totalQuestions: quiz.questions.length,
      totalMarks: quiz.questions.reduce((total: number, question: any) => total + question.marks, 0),
    });
    res.status(201).json({ attemptId: attempt.id, quiz: publicQuiz(quiz) });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/submit", requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError(400, "Invalid quiz id.");
    const submission = z.object({
      attemptId: z.string().refine(mongoose.isValidObjectId, "Invalid quiz attempt."),
      answers: z.array(answerSchema),
      timeTaken: z.number().int().min(0).max(24 * 60 * 60),
    }).parse(req.body);
    if (new Set(submission.answers.map((answer) => answer.questionId)).size !== submission.answers.length) {
      throw new AppError(400, "Submission contains duplicate answers.");
    }

    const attempt = await QuizAttempt.findOne({
      _id: submission.attemptId,
      quizId: req.params.id,
      userId: req.userId,
      status: "in-progress",
    });
    if (!attempt) throw new AppError(409, "This quiz attempt has already been submitted or is no longer available.");

    const quiz = await Quiz.findById(req.params.id)
      .populate({ path: "questions", select: "questionText options explanation marks +correctAnswer" });
    if (!quiz || !quiz.isActive) throw new AppError(404, "Quiz not found.");
    const answerById = new Map(submission.answers.map((answer) => [answer.questionId, answer.selectedIndex]));
    const questionIds = new Set(quiz.questions.map((question: any) => question.id));
    if (submission.answers.some((answer) => !questionIds.has(answer.questionId))) {
      throw new AppError(400, "Submission contains an answer for an unknown question.");
    }

    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let score = 0;
    const review = quiz.questions.map((question: any) => {
      const selectedIndex = answerById.get(question.id) ?? null;
      const correct = selectedIndex !== null && selectedIndex === question.correctAnswer;
      if (correct) {
        correctAnswers += 1;
        score += question.marks;
      } else if (selectedIndex !== null) {
        incorrectAnswers += 1;
      }
      return {
        questionId: question.id,
        questionText: question.questionText,
        options: question.options,
        selectedIndex,
        correctIndex: question.correctAnswer,
        correct,
        explanation: question.explanation,
      };
    });
    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    const selectedAnswers = quiz.questions.map((question: any) => ({
      questionId: question.id,
      selectedIndex: answerById.get(question.id) ?? null,
    }));

    const completed = await QuizAttempt.findOneAndUpdate(
      { _id: attempt.id, status: "in-progress" },
      {
        $set: {
          status: "completed",
          selectedAnswers,
          answerReview: review,
          score,
          correctAnswers,
          incorrectAnswers,
          percentage,
          timeTaken: submission.timeTaken,
          completedAt: new Date(),
        },
      },
      { new: true },
    );
    if (!completed) throw new AppError(409, "This quiz attempt has already been submitted.");
    res.json({
      result: {
        attemptId: completed.id,
        quizId: quiz.id,
        quizTitle: quiz.title,
        category: quiz.category,
        difficulty: quiz.difficulty,
        totalQuestions: quiz.questions.length,
        correctAnswers,
        incorrectAnswers,
        unanswered: quiz.questions.length - correctAnswers - incorrectAnswers,
        score,
        totalMarks: quiz.questions.reduce((total: number, question: any) => total + question.marks, 0),
        percentage,
        timeTaken: submission.timeTaken,
        completedAt: completed.completedAt,
        review,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
