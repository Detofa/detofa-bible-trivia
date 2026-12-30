"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { submitPasswordReset } from "@/lib/auth-client";

export default function ResetPasswordPage() {
  const token = useRef("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    token.current = new URLSearchParams(url.hash.slice(1)).get("token") ?? "";
    if (url.hash) {
      url.hash = "";
      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
    }
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await submitPasswordReset({ token: token.current, password });
      setComplete(true);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not reset password.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader title="Reset password" />
      <main className="mx-auto max-w-md px-4 py-6">
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="space-y-4 rounded-2xl bg-cream p-5"
        >
          <h1 className="text-xl font-bold">Choose a new password</h1>
          {complete ? (
            <div>
              <p role="status" className="text-sm text-correct">
                Your password has been updated.
              </p>
              <Link
                href="/login"
                className="mt-4 inline-block font-semibold text-navy underline"
              >
                Sign in
              </Link>
            </div>
          ) : (
            <>
              <label className="block text-sm font-semibold">
                New password
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
                />
              </label>
              {error ? <p role="alert" className="text-sm text-incorrect">{error}</p> : null}
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-full bg-gold px-5 py-2.5 font-semibold text-navy-deep disabled:opacity-60"
              >
                {busy ? "Saving…" : "Update password"}
              </button>
            </>
          )}
        </form>
      </main>
    </div>
  );
}
