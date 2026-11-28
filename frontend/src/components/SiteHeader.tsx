"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpenCheck, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export function SiteHeader() {
  const { user, loading, serviceError, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      setMenuOpen(false);
      router.push("/");
    } catch (reason) {
      setLogoutError(reason instanceof Error ? reason.message : "Could not sign out. Please try again.");
    }
  }

  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/">
          <span className="brand-mark"><BookOpenCheck size={19} /></span>
          <span>quiz<span className="brand-accent">master</span></span>
        </Link>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <Link href="/quizzes" onClick={() => setMenuOpen(false)}>Explore quizzes</Link>
          {user && <Link href="/history" onClick={() => setMenuOpen(false)}>My history</Link>}
          {!loading && !user && <>
            <Link href="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
            <Link className="button button-small" href="/signup" onClick={() => setMenuOpen(false)}>Create account</Link>
          </>}
          {!loading && user && <>
            <Link href="/profile" onClick={() => setMenuOpen(false)} className="nav-user">{user.username}</Link>
            <button onClick={handleLogout} className="button button-small button-quiet"><LogOut size={15} /> Log out</button>
          </>}
          {logoutError && <span className="header-error" role="alert">{logoutError}</span>}
        </nav>
      </div>
    </header>
    {serviceError && <div className="service-notice" role="status">{serviceError}</div>}
  </>;
}
