"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { BookOpenCheck } from "lucide-react";
import { api, type User } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(form.password)) {
      setError("Use at least 8 characters with at least one letter and one number.");
      return;
    }
    setBusy(true);
    try {
      await api<{ user: User }>("/auth/signup", { method: "POST", body: JSON.stringify(form) });
      await refreshUser();
      router.push("/dashboard");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to create your account.");
    } finally {
      setBusy(false);
    }
  }

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return <main className="auth-wrap"><section className="auth-card">
    <div className="auth-logo"><BookOpenCheck size={18} /> Start your learning journey</div>
    <h1>Create your account</h1><p>It’s free, and your next learning win is just a quiz away.</p>
    <form onSubmit={submit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="field"><label htmlFor="username">Username</label><input id="username" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" autoComplete="username" placeholder="Choose a username" value={form.username} onChange={(event) => update("username", event.target.value)} /></div>
      <div className="field"><label htmlFor="email">Email address</label><input id="email" required type="email" maxLength={254} autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(event) => update("email", event.target.value)} /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" required type="password" minLength={8} autoComplete="new-password" placeholder="At least 8 characters, including a number" value={form.password} onChange={(event) => update("password", event.target.value)} /></div>
      <div className="field"><label htmlFor="confirmPassword">Confirm password</label><input id="confirmPassword" required type="password" minLength={8} autoComplete="new-password" placeholder="Enter your password again" value={form.confirmPassword} onChange={(event) => update("confirmPassword", event.target.value)} /></div>
      <button className="button button-block" disabled={busy}>{busy ? "Creating your account..." : "Create account"}</button>
    </form>
    <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>
  </section></main>;
}
