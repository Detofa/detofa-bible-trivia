import Link from "next/link";
import { hasPermission } from "@/lib/auth-types";
import type { AuthUser } from "@/lib/auth-client";

export function AdminNavigation({ user }: { user: AuthUser }) {
  return (
    <nav aria-label="Admin sections" className="mt-5 flex flex-wrap gap-2">
      {hasPermission(user.role, user.permissions, "approve_questions") ||
      hasPermission(user.role, user.permissions, "delete_questions") ? (
        <AdminLink href="/admin">Questions</AdminLink>
      ) : null}
      {hasPermission(user.role, user.permissions, "manage_subadmins") ? (
        <AdminLink href="/admin/users">Users</AdminLink>
      ) : null}
      {hasPermission(user.role, user.permissions, "view_analytics") ? (
        <AdminLink href="/admin/dashboard">Visits</AdminLink>
      ) : null}
    </nav>
  );
}

function AdminLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-gold-soft"
    >
      {children}
    </Link>
  );
}
