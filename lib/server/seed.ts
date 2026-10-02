import { BIBLE_VERSIONS } from "./constants/bible-versions";
import { BibleVersion } from "./database/models";

export async function seedBibleVersions(): Promise<number> {
  let created = 0;
  for (const row of BIBLE_VERSIONS) {
    const [, wasCreated] = await BibleVersion.findOrCreate({
      where: { code: row.code },
      defaults: {
        code: row.code,
        name: row.name,
        language: row.language,
      },
    });
    if (wasCreated) {
      created += 1;
    }
  }
  if (created > 0) {
    console.log(`[seed] Created ${created} Bible versions`);
  }
  return created;
}
