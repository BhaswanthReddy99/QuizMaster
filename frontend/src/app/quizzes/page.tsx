"use client";

import { useEffect, useMemo, useState } from "react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { QuizCard } from "@/components/QuizCard";
import { api, type QuizSummary } from "@/lib/api";

const categories = [
  "All topics",
  "HTML5",
  "CSS3",
  "JavaScript",
  "XML/JSON",
  "AJAX/Fetch",
  "HTTP/REST",
  "Responsive Web Design",
  "Web Accessibility",
  "Web Security",
];

function QuizList() {
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [selected, setSelected] = useState("All topics");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ quizzes: QuizSummary[] }>("/quizzes")
      .then((data) => setQuizzes(data.quizzes))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load quizzes."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => selected === "All topics" ? quizzes : quizzes.filter((quiz) => quiz.category === selected), [quizzes, selected]);
  return <div className="page-shell">
    <div className="page-heading"><div><span className="welcome-label">Explore & practice</span><h1>Find your next quiz</h1><p>Choose a topic, pick your level, and see what you know.</p></div></div>
    <div className="filter-row">{categories.map((category) => <button key={category} className={`filter-chip ${selected === category ? "selected" : ""}`} onClick={() => setSelected(category)}>{category}</button>)}</div>
    {error && <div className="error-banner" role="alert">{error}</div>}
    {loading ? <div className="page-loading"><span className="spinner" /> Loading quizzes...</div> : filtered.length ? <div className="quiz-grid">{filtered.map((quiz) => <QuizCard quiz={quiz} key={quiz.id} />)}</div> : <div className="empty-state"><h2>No quizzes in this category yet</h2><p>Check back soon for more practice.</p></div>}
  </div>;
}

export default function QuizzesPage() {
  return <ProtectedPage><QuizList /></ProtectedPage>;
}
