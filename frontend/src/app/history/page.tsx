"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { api } from "@/lib/api";

interface Attempt {
  id: string;
  quiz: { title: string; category: string; difficulty: string };
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
  completedAt: string;
}

function HistoryList() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ attempts: Attempt[] }>("/attempts")
      .then((data) => setAttempts(data.attempts))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load quiz history."))
      .finally(() => setLoading(false));
  }, []);

  return <div className="page-shell">
    <div className="page-heading"><div><span className="welcome-label">Your progress</span><h1>Quiz history</h1><p>Every completed quiz is another step forward.</p></div></div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    {loading ? <div className="page-loading"><span className="spinner" /> Loading your history...</div> : attempts.length ? <div className="table-wrap">
      <table className="history-table"><thead><tr><th>Quiz</th><th>Category</th><th>Difficulty</th><th>Score</th><th>Percentage</th><th>Date</th></tr></thead>
        <tbody>{attempts.map((attempt) => <tr key={attempt.id}>
          <td><Link className="text-link" href={`/results/${attempt.id}`}>{attempt.quiz?.title ?? "Quiz result"}</Link></td>
          <td>{attempt.quiz?.category}</td><td>{attempt.quiz?.difficulty}</td>
          <td>{attempt.correctAnswers}/{attempt.totalQuestions}</td><td className="score-tag">{attempt.percentage}%</td>
          <td>{new Date(attempt.completedAt).toLocaleString()}</td>
        </tr>)}</tbody>
      </table>
    </div> : <div className="empty-state"><h2>Your history starts here</h2><p>Complete a quiz and your score will be saved here.</p><Link className="button" style={{ marginTop: 16 }} href="/quizzes">Explore quizzes</Link></div>}
  </div>;
}

export default function HistoryPage() {
  return <ProtectedPage><HistoryList /></ProtectedPage>;
}
