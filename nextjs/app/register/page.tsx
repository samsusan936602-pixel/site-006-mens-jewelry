"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/store/auth";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function RegisterPage() {
  const router = useRouter();
  const { login, isAuthenticated, hydrate } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { if (isAuthenticated) router.push("/account"); }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      login(data.user, data.token);
      router.push("/account");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <RevealOnScroll className="w-full max-w-md">
        <div className="border border-[var(--border)] bg-[var(--surface)] p-8 rounded-sm">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] mb-2">Create Account</h1>
          <p className="text-sm text-[var(--text-muted)] mb-8">Join Argent for a curated jewelry experience</p>

          {error && (
            <div className="mb-4 rounded-sm p-3 flex items-center gap-2 text-sm" style={{ background: "rgba(192,57,43,0.1)", border: "1px solid var(--danger)", color: "var(--danger)" }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-display mb-2 block">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="input-brand w-full pl-11 pr-4 py-3 text-sm rounded-sm" />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-display mb-2 block">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-brand w-full pl-11 pr-4 py-3 text-sm rounded-sm" />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-display mb-2 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" className="input-brand w-full pl-11 pr-11 py-3 text-sm rounded-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)]">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 rounded-sm text-sm font-semibold uppercase tracking-wider glow-cta disabled:opacity-50">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
            Already have an account? <Link href="/login" className="text-[var(--accent)] link-underline">Sign in</Link>
          </p>
          <p className="mt-4 text-center text-xs text-[var(--text-muted)] italic">
            Demo mode — accounts are stored locally, not on a server
          </p>
        </div>
      </RevealOnScroll>
    </div>
  );
}
