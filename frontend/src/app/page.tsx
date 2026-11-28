"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, CheckCircle2, GraduationCap, Sparkles, Target, TimerReset, Trophy } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const categories = [
  ["HTML5", "Build semantic pages with modern HTML.", "amber"],
  ["CSS3", "Style layouts and responsive web interfaces.", "blue"],
  ["JavaScript", "Make web pages interactive with JavaScript.", "cyan"],
  ["XML/JSON", "Represent and exchange structured web data.", "green"],
  ["AJAX/Fetch", "Load data asynchronously from web services.", "purple"],
  ["HTTP/REST", "Understand web requests and API design.", "rose"],
  ["Responsive Web Design", "Adapt layouts to screens and devices.", "amber"],
  ["Web Accessibility", "Create inclusive experiences for every user.", "blue"],
  ["Web Security", "Practice the fundamentals of safer web apps.", "cyan"],
];

export default function HomePage() {
  const { user } = useAuth();
  const startHref = user ? "/dashboard" : "/login";
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> Your next learning win starts here</span>
            <h1>Make learning stick. <em>One quiz at a time.</em></h1>
            <p className="hero-copy">Test what you know, discover what’s next, and see your progress add up. A better way to practice the topics you care about.</p>
            <div className="hero-actions">
              <Link className="button" href={startHref}>Start a quiz <ArrowRight size={17} /></Link>
              <Link className="button button-outline" href="/quizzes">Browse topics</Link>
              {!user && <Link className="button button-outline" href="/signup">Create free account</Link>}
            </div>
            <div className="social-proof"><div className="avatars"><span className="avatar">A</span><span className="avatar">M</span><span className="avatar">J</span><span className="avatar">S</span></div><span>Build a stronger learning habit, at your own pace.</span></div>
          </div>
          <div className="hero-visual" aria-label="Sample quiz card">
            <div className="float-badge badge-streak"><span>Learning streak</span><strong>Keep it up ✦</strong></div>
            <div className="quiz-preview">
              <div className="preview-top"><span>JAVASCRIPT · QUESTION 3 OF 10</span><span className="preview-pill">+10 XP</span></div>
              <div className="preview-progress"><span /></div>
              <h3>Which method creates a new array from the results of a function?</h3>
              {["forEach()", "map()", "push()", "join()"].map((item, index) => <div key={item} className={`preview-option ${index === 1 ? "active" : ""}`}><span className="preview-key">{String.fromCharCode(65 + index)}</span>{item}{index === 1 && <CheckCircle2 size={16} style={{ marginLeft: "auto" }} />}</div>)}
            </div>
            <div className="float-badge badge-score"><span>Progress feels good</span><strong>✓ Nice work!</strong></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-inner">
          <div className="section-heading"><span className="eyebrow">About QuizMaster</span><h2>Learning that moves with you</h2><p>QuizMaster helps you turn spare moments into real progress, with short quizzes and a clear picture of how you’re improving.</p></div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon"><Target size={19} /></div><h3>Practice with purpose</h3><p>Choose the topic and challenge level that match your goals.</p></article>
            <article className="feature-card"><div className="feature-icon"><BarChart3 size={19} /></div><h3>See your progress</h3><p>Keep track of your scores and watch your knowledge grow over time.</p></article>
            <article className="feature-card"><div className="feature-icon"><TimerReset size={19} /></div><h3>Fits your day</h3><p>Quick, focused quizzes make it easy to build a learning habit.</p></article>
          </div>
        </div>
      </section>
      <section className="section tint-section">
        <div className="section-inner">
          <div className="section-heading"><span className="eyebrow">How it works</span><h2>Three small steps to a stronger skill</h2><p>No complicated setup. Pick a quiz and start learning right away.</p></div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon"><span>01</span></div><h3>Choose your topic</h3><p>Pick a subject and difficulty that fit what you want to practice.</p></article>
            <article className="feature-card"><div className="feature-icon"><span>02</span></div><h3>Take a quick quiz</h3><p>Answer focused multiple-choice questions at your own pace.</p></article>
            <article className="feature-card"><div className="feature-icon"><span>03</span></div><h3>Review and improve</h3><p>See your result, learn from answer explanations, and track your progress.</p></article>
          </div>
        </div>
      </section>
      <section className="section tint-section" id="categories">
        <div className="section-inner">
          <div className="section-heading"><span className="eyebrow">Find your next topic</span><h2>A little knowledge goes a long way</h2><p>Explore the categories, choose a quiz, and get started whenever you’re ready.</p></div>
          <div className="category-grid">{categories.map(([name, description, color]) => <Link className="category-tile" href="/quizzes" key={name}><span className={`category-icon ${color}`}><BookOpen size={18} /></span><span><h3>{name}</h3><p>{description}</p></span></Link>)}</div>
        </div>
      </section>
      <section className="section"><div className="section-inner"><div className="cta-panel"><div><h2>Curiosity is a great place to start.</h2><p>Pick a topic, take your first quiz, and let the momentum build.</p></div><Link className="button" href={startHref}>Start a quiz <GraduationCap size={17} /></Link></div></div></section>
    </>
  );
}
