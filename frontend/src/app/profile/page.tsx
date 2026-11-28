"use client";

import { type FormEvent, useEffect, useState } from "react";
import { ProtectedPage } from "@/components/ProtectedPage";
import { api, type User } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface Profile extends User {
  quizzesAttempted: number;
  averageScore: number;
  bestScore: number;
}

function ProfileDetails() {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<{ profile: Profile }>("/users/profile")
      .then((data) => { setProfile(data.profile); setUsername(data.profile.username); })
      .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load your profile."))
      .finally(() => setLoading(false));
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);
    try {
      const data = await api<{ user: User }>("/users/profile", { method: "PUT", body: JSON.stringify({ username }) });
      setProfile((current) => current ? { ...current, ...data.user } : current);
      await refreshUser();
      setMessage("Your username has been updated.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not update your profile.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="page-loading"><span className="spinner" /> Loading your profile...</div>;
  if (!profile) return <div className="page-shell"><div className="error-banner" role="alert">{error}</div></div>;
  return <div className="page-shell">
    <div className="page-heading"><div><span className="welcome-label">Your account</span><h1>Profile</h1><p>Manage your account details and see your learning progress.</p></div></div>
    <section className="profile-card">
      <div className="profile-row"><span>Username</span><strong>{profile.username}</strong></div>
      <div className="profile-row"><span>Email</span><strong>{profile.email}</strong></div>
      <div className="profile-row"><span>Member since</span><strong>{new Date(profile.createdAt).toLocaleDateString()}</strong></div>
      <div className="profile-row"><span>Quizzes attempted</span><strong>{profile.quizzesAttempted}</strong></div>
      <div className="profile-row"><span>Average score</span><strong>{profile.averageScore}%</strong></div>
      <div className="profile-row"><span>Best score</span><strong>{profile.bestScore}%</strong></div>
      <form className="profile-edit" onSubmit={save}>
        <div className="field"><label htmlFor="username">Update username</label><input id="username" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" value={username} onChange={(event) => setUsername(event.target.value)} /></div>
        {error && <div className="form-error" role="alert">{error}</div>}{message && <p className="score-tag">{message}</p>}
        <button className="button" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
      </form>
    </section>
  </div>;
}

export default function ProfilePage() {
  return <ProtectedPage><ProfileDetails /></ProtectedPage>;
}
