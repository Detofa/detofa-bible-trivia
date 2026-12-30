import { createHash, randomBytes } from "crypto";
import { Op } from "sequelize";
import { createTransport } from "nodemailer";
import { badRequest, serviceUnavailable } from "../errors";
import { getServerConfig } from "../config";
import { PasswordReset, User } from "../database/models";
import { hashPassword } from "./password";

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

export async function requestPasswordReset(email: string): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    throw badRequest("A valid email is required.");
  }

  const mail = createPasswordResetTransport();
  const user = await User.findOne({ where: { email: normalizedEmail } });
  if (!user) return;

  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  await PasswordReset.destroy({ where: { userId: user.id } });
  const reset = await PasswordReset.create({
    userId: user.id,
    tokenHash,
    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
  });

  const config = getServerConfig().smtp;
  const resetUrl = new URL("/reset-password", config.appBaseUrl);
  resetUrl.hash = new URLSearchParams({ token }).toString();

  try {
    await mail.sendMail({
      from: config.from,
      to: user.email,
      subject: "Reset your Detofa Bible Trivia password",
      text: `Use this link to reset your password. It expires in 30 minutes:\n\n${resetUrl.toString()}`,
      html: `<p>Use the link below to reset your password. It expires in 30 minutes.</p><p><a href="${escapeHtml(resetUrl.toString())}">Reset password</a></p>`,
    });
  } catch {
    await reset.destroy();
    throw serviceUnavailable("The password reset email could not be sent.");
  }
}

export async function resetPassword(
  token: string,
  password: string,
): Promise<void> {
  if (password.length < 8) {
    throw badRequest("Password must be at least 8 characters.");
  }
  if (!token || token.length > 128) {
    throw badRequest("This password reset link is invalid or expired.");
  }

  const sequelize = User.sequelize;
  if (!sequelize) {
    throw serviceUnavailable("The password reset service is unavailable.");
  }

  const tokenHash = hashToken(token);
  await sequelize.transaction(async (transaction) => {
    const reset = await PasswordReset.findOne({
      where: {
        tokenHash,
        expiresAt: { [Op.gt]: new Date() },
      },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!reset) {
      throw badRequest("This password reset link is invalid or expired.");
    }

    const user = await User.findByPk(reset.userId, { transaction });
    if (!user) {
      throw badRequest("This password reset link is invalid or expired.");
    }

    user.passwordHash = hashPassword(password);
    user.sessionVersion += 1;
    await user.save({ transaction });
    await PasswordReset.destroy({
      where: { userId: user.id },
      transaction,
    });
  });
}

function createPasswordResetTransport() {
  const smtp = getServerConfig().smtp;
  if (
    !smtp.host ||
    !smtp.from ||
    !smtp.appBaseUrl ||
    !Number.isInteger(smtp.port) ||
    smtp.port < 1 ||
    smtp.port > 65535 ||
    Boolean(smtp.username) !== Boolean(smtp.password)
  ) {
    throw serviceUnavailable(
      "Password reset email is not configured. Set SMTP_HOST, SMTP_FROM, and APP_BASE_URL.",
    );
  }

  let baseUrl: URL;
  try {
    baseUrl = new URL(smtp.appBaseUrl);
  } catch {
    throw serviceUnavailable("APP_BASE_URL must be an absolute URL.");
  }
  if (
    (baseUrl.protocol !== "http:" && baseUrl.protocol !== "https:") ||
    baseUrl.username ||
    baseUrl.password ||
    (baseUrl.protocol !== "https:" &&
      getServerConfig().nodeEnv === "production")
  ) {
    throw serviceUnavailable(
      "APP_BASE_URL must be an HTTP(S) URL without credentials and use HTTPS in production.",
    );
  }

  return createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    ...(smtp.username
      ? { auth: { user: smtp.username, pass: smtp.password } }
      : {}),
  });
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}
