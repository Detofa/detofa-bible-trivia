export const USER_PERMISSIONS = [
  "approve_questions",
  "delete_questions",
  "manage_subadmins",
  "view_analytics",
] as const;

export type UserPermission = (typeof USER_PERMISSIONS)[number];
export type UserRole = "admin" | "subadmin" | "user";

export function isUserPermission(value: unknown): value is UserPermission {
  return (
    typeof value === "string" &&
    USER_PERMISSIONS.includes(value as UserPermission)
  );
}

export function hasPermission(
  role: UserRole,
  permissions: readonly UserPermission[],
  permission: UserPermission,
): boolean {
  return role === "admin" || permissions.includes(permission);
}
