"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { api, type Quiz, type QuizResult } from "@/lib/api";

function QuizRunner({ quizId }: { quizId: string }) {
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submittingRef = useRef(false);
  const timeoutSubmittedRef = useRef(false);

  useEffect(() => {
    api<{ quiz: Quiz }>(`/quizzes/${quizId}`)
      .then((data) => setQuiz(data.quiz))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load this quiz."))
      .finally(() => setLoading(false));
  }, [quizId]);

  async function beginQuiz() {
    setError("");
    setLoading(true);
    try {
      const data = await api<{ attemptId: string; quiz: Quiz }>(`/quizzes/${quizId}/start`, { method: "POST" });
      setQuiz(data.quiz);
      setAttemptId(data.attemptId);
      setSecondsLeft(data.quiz.duration * 60);
      setStarted(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not start this quiz.");
    } finally {
      setLoading(false);
    }
  }

  const submitQuiz = useCallback(async (automatic = false) => {
    if (!quiz || !attemptId || submittingRef.current) return;
    if (!automatic && !window.confirm("Submit your quiz now? You won't be able to change your answers afterward.")) return;
    submittingRef.current = true;
    setSubmitting(true);
    setError("");
    try {
      const result = await api<{ result: QuizResult }>(`/quizzes/${quizId}/submit`, {
        method: "POST",
        body: JSON.stringify({
          attemptId,
          answers: quiz.questions.map((question) => ({ questionId: question.id, selectedIndex: answers[question.id] ?? null })),
          timeTaken: Math.max(0, quiz.duration * 60 - secondsLeft),
        }),
      });
      router.push(`/results/${result.result.attemptId}`);
    } catch (reason) {
      submittingRef.current = false;
      setSubmitting(false);
      setError(reason instanceof Error ? reason.message : "Could not submit your quiz.");
    }
  }, [answers, attemptId, quiz, quizId, router, secondsLeft]);

  useEffect(() => {
    if (!started || submitting) return;
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [started, submitting]);

  useEffect(() => {
    if (started && secondsLeft === 0 && !submittingRef.current && !timeoutSubmittedRef.current) {
      timeoutSubmittedRef.current = true;
      void submitQuiz(true);
    }
  }, [secondsLeft, started, submitQuiz]);

  if (loading && !quiz) return <div className="page-loading"><span className="spinner" /> Loading quiz...</div>;
  if (!quiz) return <div className="page-shell"><div className="error-banner">{error || "Quiz not found."}</div><Link href="/quizzes" className="text-link">Back to quizzes</Link></div>;

  if (!started) return <div className="quiz-shell">
    <div className="quiz-topline"><Link href="/quizzes"><ArrowLeft size={15} /> &nbsp;All quizzes</Link><span className={`difficulty difficulty-${quiz.difficulty.toLowerCase()}`}>{quiz.difficulty}</span></div>
    <section className="quiz-panel">
      <span className="welcome-label">{quiz.category}</span>
      <h1 style={{ marginTop: 10 }}>{quiz.title}</h1>
      <p className="muted">{quiz.description}</p>
      <div className="quiz-meta" style={{ borderTop: "1px solid var(--line)", paddingTop: 17, marginTop: 22 }}><span><Clock3 size={15} /> {quiz.duration} minutes</span><span>{quiz.questionCount} questions</span></div>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <div style={{ marginTop: 24 }}><button className="button" onClick={beginQuiz} disabled={loading}>{loading ? "Starting..." : "Start quiz"} <ArrowRight size={16} /></button></div>
    </section>
  </div>;

  const question = quiz.questions[questionIndex];
  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");
  const selected = answers[question.id] ?? null;

  return <div className="quiz-shell">
    <div className="quiz-topline"><span>{quiz.title}</span><span className={`timer ${secondsLeft < 60 ? "urgent" : ""}`}><Clock3 size={15} /> {minutes}:{seconds}</span></div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    <section className="quiz-panel">
      <div className="quiz-progress-label"><span>Question {questionIndex + 1} of {quiz.questions.length}</span><span>{Math.round(((questionIndex + 1) / quiz.questions.length) * 100)}% complete</span></div>
      <div className="progress-track"><span style={{ width: `${((questionIndex + 1) / quiz.questions.length) * 100}%` }} /></div>
      <h1>{question.questionText}</h1>
      <div role="radiogroup" aria-label="Answer options">{question.options.map((option, index) => <button type="button" key={option} role="radio" aria-checked={selected === index} className={`answer-option ${selected === index ? "selected" : ""}`} onClick={() => setAnswers((current) => ({ ...current, [question.id]: index }))}><span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>
      <div className="quiz-controls">
        <button className="button button-outline" onClick={() => setQuestionIndex((current) => Math.max(0, current - 1))} disabled={questionIndex === 0}><ArrowLeft size={15} /> Previous</button>
        {questionIndex < quiz.questions.length - 1
          ? <button className="button" onClick={() => setQuestionIndex((current) => Math.min(quiz.questions.length - 1, current + 1))}>Next <ArrowRight size={15} /></button>
          : <button className="button" onClick={() => void submitQuiz()} disabled={submitting}>{submitting ? "Submitting..." : "Submit quiz"}</button>}
      </div>
      {questionIndex < quiz.questions.length - 1 && <button className="text-link" style={{ display: "block", margin: "15px auto 0", border: 0, background: "none" }} onClick={() => void submitQuiz()} disabled={submitting}>Submit quiz</button>}
    </section>
  </div>;
}

export default function QuizPage() {
  const params = useParams<{ id: string }>();
  return <ProtectedPage><QuizRunner quizId={params.id} /></ProtectedPage>;
}
