"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { BookOpenCheck } from "lucide-react";
import { api, type User } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api<{ user: User }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      await refreshUser();
      router.push("/dashboard");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-wrap"><section className="auth-card">
    <div className="auth-logo"><BookOpenCheck size={18} /> Welcome back to QuizMaster</div>
    <h1>Good to see you again</h1><p>Sign in to pick up where you left off.</p>
    <form onSubmit={submit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></div>
      <button className="button button-block" disabled={busy}>{busy ? "Signing you in..." : "Sign in"}</button>
    </form>
    <p className="auth-switch">New to QuizMaster? <Link href="/signup">Create an account</Link></p>
  </section></main>;
}
