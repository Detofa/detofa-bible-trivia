"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { hasPermission, type UserPermission } from "@/lib/auth-types";
import { AppHeader } from "@/components/AppHeader";
import { AdminNavigation } from "@/components/AdminNavigation";
import { fetchMe, type AuthUser } from "@/lib/auth-client";

export function AdminSection({
  title,
  permission,
  children,
}: {
  title: string;
  permission: UserPermission;
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void fetchMe()
      .then((account) => {
        if (active) setUser(account);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen">
        <AppHeader title={title} />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <p className="text-muted">Loading…</p>
        </main>
      </div>
    );
  }

  if (!user || !hasPermission(user.role, user.permissions, permission)) {
    return (
      <div className="min-h-screen">
        <AppHeader title={title} />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <div className="rounded-2xl bg-cream p-6 text-center">
            <h1 className="text-xl font-bold">Access unavailable</h1>
            <p className="mt-2 text-sm text-muted">
              Sign in with an account that has the required admin permission.
            </p>
            <Link
              href="/login"
              className="mt-5 inline-block rounded-full bg-gold px-5 py-2 font-semibold text-navy-deep"
            >
              Sign in
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AppHeader title={title} />
      <main className="mx-auto max-w-3xl px-4 py-6">
        <AdminNavigation user={user} />
        {children}
      </main>
    </div>
  );
}
