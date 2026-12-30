"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { loginAccount } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await loginAccount({ email, password });
      router.push(user.role === "user" ? "/" : "/admin");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader title="Sign in" />
      <main className="mx-auto max-w-md px-4 py-6">
        <Link href="/" className="text-sm font-semibold text-navy">
          ← Home
        </Link>
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="mt-4 space-y-4 rounded-2xl bg-cream p-5"
        >
          <h1 className="text-xl font-bold text-navy">Sign in</h1>
          <label className="block text-sm font-semibold">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
          {error ? <p className="text-sm text-incorrect">{error}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-gold px-5 py-2.5 font-semibold text-navy-deep disabled:opacity-60"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <p className="text-sm">
            <Link
              href="/forgot-password"
              className="font-semibold text-navy underline"
            >
              Forgot password?
            </Link>
          </p>
          <p className="text-sm text-muted">
            No account yet?{" "}
            <Link href="/register" className="font-semibold text-navy">
              Create one
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
