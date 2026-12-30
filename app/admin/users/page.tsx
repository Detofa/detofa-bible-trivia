"use client";

import { useEffect, useState } from "react";
import {
  USER_PERMISSIONS,
  type UserPermission,
} from "@/lib/auth-types";
import {
  fetchMe,
  fetchManagedUsers,
  updateManagedUser,
  type ManagedUser,
} from "@/lib/auth-client";
import type { AuthUser } from "@/lib/auth-client";
import { AdminSection } from "@/components/AdminSection";

const permissionLabels: Record<UserPermission, string> = {
  approve_questions: "Approve / validate questions",
  delete_questions: "Delete questions",
  manage_subadmins: "Manage sub-admins",
  view_analytics: "View visit dashboard",
};

export default function AdminUsersPage() {
  return (
    <AdminSection title="Admin users" permission="manage_subadmins">
      <ManagedUsers />
    </AdminSection>
  );
}

function ManagedUsers() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [actor, setActor] = useState<AuthUser | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all([fetchManagedUsers(), fetchMe()])
      .then(([nextUsers, currentUser]) => {
        if (active) setUsers(nextUsers);
        if (active) setActor(currentUser);
      })
      .catch((caught: unknown) => {
        if (active) {
          setError(
            caught instanceof Error ? caught.message : "Could not load users.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function updateDraft(id: string, patch: Partial<ManagedUser>) {
    setUsers((current) =>
      current.map((user) => (user.id === id ? { ...user, ...patch } : user)),
    );
  }

  async function saveUser(user: ManagedUser) {
    setBusyId(user.id);
    setError(null);
    setNotice(null);
    try {
      const saved = await updateManagedUser({
        id: user.id,
        role: user.role,
        permissions: user.role === "subadmin" ? user.permissions : [],
      });
      setUsers((current) =>
        current.map((item) => (item.id === saved.id ? saved : item)),
      );
      setNotice(`Updated ${saved.email}.`);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not update this user.",
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="mt-6">
      <h1 className="text-2xl font-bold">Manage sub-admins</h1>
      <p className="mt-2 text-sm text-muted">
        Promote an existing account, choose its permissions, or remove its
        sub-admin access. New users must register before they can be promoted.
      </p>
      {error ? <p role="alert" className="mt-4 text-sm text-incorrect">{error}</p> : null}
      {notice ? <p role="status" className="mt-4 text-sm text-correct">{notice}</p> : null}
      {loading ? (
        <p className="mt-5 text-sm text-muted">Loading accounts…</p>
      ) : users.length ? (
        <ul className="mt-5 space-y-4">
          {users.map((user) => (
            <li key={user.id} className="rounded-2xl bg-cream p-4">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted">{user.email}</p>
              </div>
              <label className="mt-4 block text-sm font-semibold">
                Account access
                <select
                  value={user.role}
                  onChange={(event) => {
                    const role = event.target.value as "user" | "subadmin";
                    updateDraft(user.id, {
                      role,
                      permissions:
                        role === "subadmin" ? user.permissions : [],
                    });
                  }}
                  className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2 sm:max-w-xs"
                >
                  <option value="user">Regular user</option>
                  <option value="subadmin">Sub-admin</option>
                </select>
              </label>
              {user.role === "subadmin" ? (
                <fieldset className="mt-4 grid gap-2 sm:grid-cols-2">
                  <legend className="mb-2 text-sm font-semibold">
                    Permissions
                  </legend>
                  {USER_PERMISSIONS.map((permission) => (
                    <label
                      key={permission}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={user.permissions.includes(permission)}
                        disabled={
                          user.permissions.includes(permission)
                            ? false
                            : !canAssignPermission(actor, permission)
                        }
                        onChange={(event) => {
                          const permissions = event.target.checked
                            ? [...user.permissions, permission]
                            : user.permissions.filter(
                                (item) => item !== permission,
                              );
                          updateDraft(user.id, { permissions });
                        }}
                      />
                      {permissionLabels[permission]}
                    </label>
                  ))}
                </fieldset>
              ) : null}
              {user.role === "subadmin" && user.permissions.length === 0 ? (
                <p className="mt-2 text-xs text-incorrect">
                  Select at least one permission to create a sub-admin.
                </p>
              ) : null}
              <button
                type="button"
                disabled={
                  busyId === user.id ||
                  (user.role === "subadmin" && user.permissions.length === 0)
                }
                onClick={() => void saveUser(user)}
                className="mt-4 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-gold-soft disabled:opacity-50"
              >
                {busyId === user.id ? "Saving…" : "Save access"}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 rounded-2xl bg-cream p-5 text-sm text-muted">
          No regular accounts are registered yet.
        </p>
      )}
    </section>
  );
}

function canAssignPermission(
  actor: AuthUser | null,
  permission: UserPermission,
): boolean {
  return (
    actor?.role === "admin" ||
    actor?.permissions.includes(permission) === true
  );
}
