"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { fetchRegistrationMeta, registerAccount } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstUserIsAdmin, setFirstUserIsAdmin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void fetchRegistrationMeta()
      .then((meta) => setFirstUserIsAdmin(meta.firstUserIsAdmin))
      .catch(() => setFirstUserIsAdmin(false));
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await registerAccount({ email, password, name });
      router.push(user.role === "admin" ? "/admin" : "/");
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Registration failed.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader title="Create account" />
      <main className="mx-auto max-w-md px-4 py-6">
        <Link href="/" className="text-sm font-semibold text-navy">
          ← Home
        </Link>
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="mt-4 space-y-4 rounded-2xl bg-cream p-5"
        >
          <h1 className="text-xl font-bold text-navy">Create account</h1>
          {firstUserIsAdmin ? (
            <p className="rounded-xl bg-gold-soft/40 px-3 py-2 text-sm text-navy-deep">
              You are the first account. You will become an <strong>admin</strong>{" "}
              automatically.
            </p>
          ) : (
            <p className="text-sm text-muted">
              New accounts are created with the <strong>user</strong> role.
            </p>
          )}
          <label className="block text-sm font-semibold">
            Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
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
            {busy ? "Creating…" : "Create account"}
          </button>
          <p className="text-sm text-muted">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-navy">
              Sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
