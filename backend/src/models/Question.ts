import { Schema, model, models } from "mongoose";

const questionSchema = new Schema(
  {
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
    questionText: { type: String, required: true, trim: true },
    options: {
      type: [String],
      required: true,
      validate: { validator: (value: string[]) => value.length === 4, message: "A question must have exactly four options." },
    },
    correctAnswer: { type: Number, required: true, min: 0, max: 3, select: false },
    explanation: { type: String, required: true },
    marks: { type: Number, default: 1, min: 1 },
  },
  { timestamps: true },
);

questionSchema.index({ quizId: 1 });

export const Question = models.Question || model("Question", questionSchema);
