import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizMaster — Learn by testing yourself",
  description: "Practice, learn, and track your progress with QuizMaster.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <SiteHeader />
          {children}
          <footer className="site-footer">
            <div className="footer-inner">
              <span className="brand"><span className="brand-mark"><span>Q</span></span> quiz<span className="brand-accent">master</span></span>
              <p>Small steps. Stronger knowledge.</p>
              <span>© {new Date().getFullYear()} QuizMaster</span>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
