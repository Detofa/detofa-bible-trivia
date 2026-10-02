import { Language } from "./language";
import { BibleVersion } from "./database/models";

export async function listBibleVersions(language?: Language) {
  const versions = await BibleVersion.findAll({
    ...(language ? { where: { language } } : {}),
    order: [
      ["language", "ASC"],
      ["name", "ASC"],
    ],
  });

  return versions.map((version) => ({
    id: version.id,
    code: version.code,
    name: version.name,
    language: version.language,
    languageCode: version.language,
  }));
}
