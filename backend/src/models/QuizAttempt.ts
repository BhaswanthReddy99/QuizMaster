import { Schema, model, models } from "mongoose";

const selectedAnswerSchema = new Schema(
  {
    questionId: { type: Schema.Types.ObjectId, required: true },
    selectedIndex: { type: Number, min: 0, max: 3, default: null },
  },
  { _id: false },
);

const answerReviewSchema = new Schema(
  {
    questionId: { type: Schema.Types.ObjectId, required: true },
    questionText: { type: String, required: true },
    options: { type: [String], required: true },
    selectedIndex: { type: Number, min: 0, max: 3, default: null },
    correctIndex: { type: Number, required: true, min: 0, max: 3 },
    correct: { type: Boolean, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false },
);

const quizAttemptSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
    status: { type: String, enum: ["in-progress", "completed"], default: "in-progress" },
    selectedAnswers: { type: [selectedAnswerSchema], default: [] },
    answerReview: { type: [answerReviewSchema], default: [] },
    score: { type: Number, default: 0 },
    totalQuestions: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    correctAnswers: { type: Number, default: 0 },
    incorrectAnswers: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    timeTaken: { type: Number, default: 0 },
    completedAt: { type: Date },
  },
  { timestamps: true },
);

quizAttemptSchema.index({ userId: 1, createdAt: -1 });
quizAttemptSchema.index({ quizId: 1, userId: 1, status: 1 });

export const QuizAttempt = models.QuizAttempt || model("QuizAttempt", quizAttemptSchema);
