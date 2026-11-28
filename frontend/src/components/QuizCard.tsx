import Link from "next/link";
import { ArrowUpRight, Clock3, Layers3 } from "lucide-react";
import type { QuizSummary } from "@/lib/api";

const categoryColors: Record<string, string> = {
  HTML5: "amber",
  CSS3: "blue",
  JavaScript: "amber",
  "XML/JSON": "green",
  "AJAX/Fetch": "purple",
  "HTTP/REST": "rose",
  "Responsive Web Design": "cyan",
  "Web Accessibility": "blue",
  "Web Security": "green",
};

export function QuizCard({ quiz }: { quiz: QuizSummary }) {
  return (
    <article className="quiz-card">
      <div className={`category-icon ${categoryColors[quiz.category] ?? "blue"}`}><Layers3 size={19} /></div>
      <div className="quiz-card-tags"><span className="category-label">{quiz.category}</span><span className={`difficulty difficulty-${quiz.difficulty.toLowerCase()}`}>{quiz.difficulty}</span></div>
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>
      <div className="quiz-meta"><span><Layers3 size={15} /> {quiz.questionCount} questions</span><span><Clock3 size={15} /> {quiz.duration} min</span></div>
      <Link className="card-link" href={`/quiz/${quiz.id}`}>Start quiz <ArrowUpRight size={17} /></Link>
    </article>
  );
}
