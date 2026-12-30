"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { requestPasswordReset } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      setMessage(await requestPasswordReset(email));
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not send reset email.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader title="Forgot password" />
      <main className="mx-auto max-w-md px-4 py-6">
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="space-y-4 rounded-2xl bg-cream p-5"
        >
          <h1 className="text-xl font-bold">Reset your password</h1>
          <p className="text-sm text-muted">
            Enter your account email and we’ll send a one-time reset link if the
            account exists.
          </p>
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
          {error ? <p role="alert" className="text-sm text-incorrect">{error}</p> : null}
          {message ? <p role="status" className="text-sm text-correct">{message}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-gold px-5 py-2.5 font-semibold text-navy-deep disabled:opacity-60"
          >
            {busy ? "Sending…" : "Send reset link"}
          </button>
          <p className="text-sm text-muted">
            <Link href="/login" className="font-semibold text-navy">
              Back to sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
