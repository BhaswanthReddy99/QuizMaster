"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, BookOpen, Layers3, Trophy } from "lucide-react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { QuizCard } from "@/components/QuizCard";
import { api, type QuizSummary } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface Stats { availableQuizzes: number; quizzesAttempted: number; averageScore: number; bestScore: number }
interface Recent { id: string; quiz: { title: string; category: string; difficulty: string }; score: number; totalQuestions: number; percentage: number; completedAt: string }

function DashboardContent() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api<{ stats: Stats }>("/dashboard/stats"),
      api<{ quizzes: QuizSummary[] }>("/quizzes"),
      api<{ attempts: Recent[] }>("/dashboard/recent-attempts"),
    ]).then(([statData, quizData, recentData]) => {
      setStats(statData.stats);
      setQuizzes(quizData.quizzes.slice(0, 3));
      setRecent(recentData.attempts);
    }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load your dashboard."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading"><span className="spinner" /> Loading your dashboard...</div>;
  return <div className="page-shell">
    <div className="page-heading"><div><span className="welcome-label">Your learning space</span><h1>Welcome back, {user?.username}!</h1><p>Ready to make today a little more curious?</p></div><Link className="button" href="/quizzes">Find a quiz <ArrowRight size={16} /></Link></div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    {stats && <div className="stats-grid">
      <Stat label="Available quizzes" value={stats.availableQuizzes} hint="Ready when you are" icon={<Layers3 size={17} />} />
      <Stat label="Quizzes completed" value={stats.quizzesAttempted} hint="Your practice adds up" icon={<BookOpen size={17} />} />
      <Stat label="Average score" value={`${stats.averageScore}%`} hint="Across completed quizzes" icon={<BarChart3 size={17} />} />
      <Stat label="Personal best" value={`${stats.bestScore}%`} hint="Your highest score" icon={<Trophy size={17} />} />
    </div>}
    <section className="dashboard-section"><div className="section-title-row"><h2>Pick up a new topic</h2><Link href="/quizzes" className="text-link">Browse all quizzes →</Link></div>
      {quizzes.length ? <div className="quiz-grid">{quizzes.map((quiz) => <QuizCard quiz={quiz} key={quiz.id} />)}</div> : <div className="empty-state"><p>No quizzes are available yet. Seed the database to add the starter quiz collection.</p></div>}
    </section>
    <section className="dashboard-section"><div className="section-title-row"><h2>Recent activity</h2><Link href="/history" className="text-link">Full history →</Link></div>
      {recent.length ? <div className="table-wrap"><table className="history-table"><thead><tr><th>Quiz</th><th>Category</th><th>Score</th><th>Completed</th></tr></thead><tbody>{recent.map((item) => <tr key={item.id}><td><Link href={`/results/${item.id}`} className="text-link">{item.quiz?.title ?? "Quiz"}</Link></td><td>{item.quiz?.category}</td><td className="score-tag">{item.percentage}%</td><td>{new Date(item.completedAt).toLocaleDateString()}</td></tr>)}</tbody></table></div> : <div className="empty-state"><p>Your completed quizzes will appear here. Start with a quick practice round.</p></div>}
    </section>
  </div>;
}

function Stat({ label, value, hint, icon }: { label: string; value: string | number; hint: string; icon: React.ReactNode }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className="stat-number">{value}</div><div className="stat-caption">{hint}</div></article>;
}

export default function DashboardPage() {
  return <ProtectedPage><DashboardContent /></ProtectedPage>;
}
