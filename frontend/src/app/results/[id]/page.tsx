"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { api, type QuizResult } from "@/lib/api";

function ResultDetails({ attemptId }: { attemptId: string }) {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ result: QuizResult }>(`/attempts/${attemptId}`)
      .then((data) => setResult(data.result))
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load your result."))
      .finally(() => setLoading(false));
  }, [attemptId]);

  if (loading) return <div className="page-loading"><span className="spinner" /> Loading your result...</div>;
  if (!result) return <div className="page-shell"><div className="error-banner" role="alert">{error}</div><Link className="text-link" href="/history">Go to quiz history</Link></div>;

  const message = result.percentage >= 80 ? "Excellent work — you really know your stuff!" : result.percentage >= 60 ? "Nice progress — keep practicing and you'll get even stronger." : "Every attempt is progress. Give it another try when you're ready.";
  return <div className="page-shell">
    <div className="result-hero"><div className="score-circle"><strong>{result.percentage}%</strong><span>your score</span></div><h1>{result.quizTitle}</h1><p>{message}</p></div>
    <div className="result-stats">
      <ResultStat label="Correct" value={result.correctAnswers} />
      <ResultStat label="Incorrect" value={result.incorrectAnswers} />
      <ResultStat label="Unanswered" value={result.unanswered} />
      <ResultStat label="Points" value={`${result.score}/${result.totalMarks}`} />
    </div>
    <div className="result-actions"><Link className="button" href={`/quiz/${result.quizId}`}><RotateCcw size={15} /> Try again</Link><Link className="button button-outline" href="/dashboard"><ArrowLeft size={15} /> Back to dashboard</Link><a className="button button-outline" href="#answer-review">View answer review</a></div>
    <section id="answer-review"><div className="section-title-row"><h2>Answer review</h2><span className="muted">{new Date(result.completedAt).toLocaleString()}</span></div>
      {result.review.map((item, index) => <article className="review-card" key={item.questionId}>
        <h3>{index + 1}. {item.questionText}</h3>
        {item.options.map((option, optionIndex) => {
          const isCorrect = optionIndex === item.correctIndex;
          const isSelected = optionIndex === item.selectedIndex;
          return <p className={`review-answer ${isCorrect ? "is-correct" : isSelected ? "is-wrong" : ""}`} key={optionIndex}>{String.fromCharCode(65 + optionIndex)}. {option}{isCorrect ? " — correct answer" : isSelected ? " — your answer" : ""}</p>;
        })}
        <p className="review-explanation">{item.explanation}</p>
      </article>)}
    </section>
  </div>;
}

function ResultStat({ label, value }: { label: string; value: string | number }) {
  return <div className="result-stat"><strong>{value}</strong><span>{label}</span></div>;
}

export default function ResultPage() {
  const params = useParams<{ id: string }>();
  return <ProtectedPage><ResultDetails attemptId={params.id} /></ProtectedPage>;
}
