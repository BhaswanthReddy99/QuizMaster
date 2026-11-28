import { Schema, model, models } from "mongoose";

const quizSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
    duration: { type: Number, required: true, min: 1 },
    questions: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

quizSchema.index({ category: 1, difficulty: 1, isActive: 1 });

export const Quiz = models.Quiz || model("Quiz", quizSchema);
