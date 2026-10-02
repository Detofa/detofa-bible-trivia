import { ensureDb } from "../lib/server/db";
import { seedBibleVersions } from "../lib/server/seed";

async function main() {
  await ensureDb();
  const created = await seedBibleVersions();
  console.log(`Seed finished. Newly created versions: ${created}`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
