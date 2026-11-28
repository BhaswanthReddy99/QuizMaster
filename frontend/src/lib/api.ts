const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
const API_URL = configuredApiUrl || (process.env.NODE_ENV === "development" ? "http://localhost:5000/api" : "");

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured. Set it to the backend's public URL ending in /api.");
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
      headers: {
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Unable to reach the QuizMaster API. Check NEXT_PUBLIC_API_URL and confirm the backend is running.");
    }
    throw error;
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof data.message === "string" ? data.message : "Something went wrong. Please try again.");
  }
  return data as T;
}

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface QuizSummary {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: number;
  questionCount: number;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: string[];
}

export interface Quiz extends QuizSummary {
  questions: QuizQuestion[];
}

export interface QuizResult {
  attemptId: string;
  quizId: string;
  quizTitle: string;
  category: string;
  difficulty: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  score: number;
  totalMarks: number;
  percentage: number;
  timeTaken: number;
  completedAt: string;
  review: {
    questionId: string;
    questionText: string;
    options: string[];
    selectedIndex: number | null;
    correctIndex: number;
    correct: boolean;
    explanation: string;
  }[];
}
