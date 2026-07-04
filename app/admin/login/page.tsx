"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/admin-api";
import { Lock, Mail, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.push("/admin");
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  const field =
    "w-full rounded-xl border border-border bg-background pl-11 pr-4 py-3 text-sm outline-none focus:border-caramel focus:ring-2 focus:ring-ring/30 transition";

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-hero-gradient">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="inline-flex w-14 h-14 rounded-full bg-gradient-gold items-center justify-center shadow-saffron-glow">
            <span className="font-display font-bold text-primary-foreground text-2xl">R</span>
          </span>
          <h1 className="mt-4 font-display text-3xl text-foreground">Admin Login</h1>
          <p className="text-sm text-muted-foreground">Rajasthan Kulfi Bhandar</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card rounded-3xl border border-border shadow-creamy p-7 space-y-4"
        >
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                className={field}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rajasthankulfi.com"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                className={field}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:opacity-90 transition disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-caramel transition">
            ← Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}
