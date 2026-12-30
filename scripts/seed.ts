import { ensureDb } from "../lib/server/db";
import { seedBibleVersions } from "../lib/server/seed";

async function main(): Promise<void> {
  const sequelize = await ensureDb();
  try {
    const created = await seedBibleVersions();
    if (created === 0) {
      console.log("[seed] Bible versions are already up to date");
    }
  } finally {
    await sequelize.close();
  }
}

main().catch((error: unknown) => {
  console.error("[seed] Failed to seed the database.", error);
  process.exitCode = 1;
});
