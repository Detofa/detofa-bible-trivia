import { Op } from "sequelize";
import {
  hasPermission,
  isUserPermission,
  type UserPermission,
} from "@/lib/auth-types";
import { forbidden, notFound, badRequest } from "./errors";
import { User } from "./database/models";
import type { PublicUser } from "./auth/service";

export type ManagedUser = {
  id: string;
  email: string;
  name: string;
  role: "subadmin" | "user";
  permissions: UserPermission[];
};

export async function listManagedUsers(
  actor: PublicUser,
): Promise<ManagedUser[]> {
  requireUserManagement(actor);
  const users = await User.findAll({
    where: { role: { [Op.in]: ["user", "subadmin"] } },
    attributes: ["id", "email", "name", "role", "permissions"],
    order: [["email", "ASC"]],
  });
  return users.map(toManagedUser);
}

export async function updateManagedUser(input: {
  actor: PublicUser;
  userId: string;
  role: unknown;
  permissions: unknown;
}): Promise<ManagedUser> {
  requireUserManagement(input.actor);
  if (input.actor.id === input.userId) {
    throw badRequest("You cannot change your own account here.");
  }
  if (input.role !== "user" && input.role !== "subadmin") {
    throw badRequest("role must be user or subadmin.");
  }
  if (
    !Array.isArray(input.permissions) ||
    !input.permissions.every(isUserPermission)
  ) {
    throw badRequest("permissions must contain valid permission names.");
  }

  const user = await User.findByPk(input.userId);
  if (!user || user.role === "admin") {
    throw notFound("User not found.");
  }

  const permissions = [...new Set(input.permissions)];
  if (input.role === "subadmin" && permissions.length === 0) {
    throw badRequest("A sub-admin must have at least one permission.");
  }
  if (
    input.actor.role !== "admin" &&
    permissions.some(
      (permission) =>
        !input.actor.permissions.includes(permission) &&
        !(user.role === "subadmin" && user.permissions.includes(permission)),
    )
  ) {
    throw forbidden("You cannot grant permissions you do not have.");
  }

  user.role = input.role;
  user.permissions = input.role === "subadmin" ? permissions : [];
  await user.save();
  return toManagedUser(user);
}

function requireUserManagement(actor: PublicUser): void {
  if (!hasPermission(actor.role, actor.permissions, "manage_subadmins")) {
    throw forbidden("You do not have permission to manage sub-admins.");
  }
}

function toManagedUser(user: User): ManagedUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role === "subadmin" ? "subadmin" : "user",
    permissions: user.role === "subadmin" ? user.permissions ?? [] : [],
  };
}
