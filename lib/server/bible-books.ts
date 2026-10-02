import { Language } from "./language";

/**
 * Canonical English book names (as used in lectionary + open Bible APIs)
 * mapped to display names per language.
 */
const BOOK_NAMES: Record<string, { en: string; fr: string; sw: string }> = {
  Genesis: { en: "Genesis", fr: "Genèse", sw: "Mwanzo" },
  Exodus: { en: "Exodus", fr: "Exode", sw: "Kutoka" },
  Leviticus: { en: "Leviticus", fr: "Lévitique", sw: "Walawi" },
  Numbers: { en: "Numbers", fr: "Nombres", sw: "Hesabu" },
  Deuteronomy: { en: "Deuteronomy", fr: "Deutéronome", sw: "Kumbukumbu" },
  Joshua: { en: "Joshua", fr: "Josué", sw: "Yoshua" },
  Judges: { en: "Judges", fr: "Juges", sw: "Waamuzi" },
  Ruth: { en: "Ruth", fr: "Ruth", sw: "Ruthu" },
  "1 Samuel": { en: "1 Samuel", fr: "1 Samuel", sw: "1 Samweli" },
  "2 Samuel": { en: "2 Samuel", fr: "2 Samuel", sw: "2 Samweli" },
  "1 Kings": { en: "1 Kings", fr: "1 Rois", sw: "1 Wafalme" },
  "2 Kings": { en: "2 Kings", fr: "2 Rois", sw: "2 Wafalme" },
  "1 Chronicles": { en: "1 Chronicles", fr: "1 Chroniques", sw: "1 Mambo ya Nyakati" },
  "2 Chronicles": { en: "2 Chronicles", fr: "2 Chroniques", sw: "2 Mambo ya Nyakati" },
  Ezra: { en: "Ezra", fr: "Esdras", sw: "Ezra" },
  Nehemiah: { en: "Nehemiah", fr: "Néhémie", sw: "Nehemia" },
  Tobit: { en: "Tobit", fr: "Tobie", sw: "Tobiti" },
  Judith: { en: "Judith", fr: "Judith", sw: "Yudithi" },
  Esther: { en: "Esther", fr: "Esther", sw: "Esta" },
  Job: { en: "Job", fr: "Job", sw: "Ayubu" },
  Psalms: { en: "Psalms", fr: "Psaumes", sw: "Zaburi" },
  Psalm: { en: "Psalm", fr: "Psaume", sw: "Zaburi" },
  Proverbs: { en: "Proverbs", fr: "Proverbes", sw: "Mithali" },
  Ecclesiastes: { en: "Ecclesiastes", fr: "Ecclésiaste", sw: "Mhubiri" },
  "Song of Songs": { en: "Song of Songs", fr: "Cantique des Cantiques", sw: "Wimbo Ulio Bora" },
  Wisdom: { en: "Wisdom", fr: "Sagesse", sw: "Hekima" },
  Sirach: { en: "Sirach", fr: "Siracide", sw: "Yoshua bin Sira" },
  Isaiah: { en: "Isaiah", fr: "Isaïe", sw: "Isaya" },
  Jeremiah: { en: "Jeremiah", fr: "Jérémie", sw: "Yeremia" },
  Lamentations: { en: "Lamentations", fr: "Lamentations", sw: "Maombolezo" },
  Baruch: { en: "Baruch", fr: "Baruch", sw: "Baruku" },
  Ezekiel: { en: "Ezekiel", fr: "Ézéchiel", sw: "Ezekieli" },
  Daniel: { en: "Daniel", fr: "Daniel", sw: "Danieli" },
  Hosea: { en: "Hosea", fr: "Osée", sw: "Hosea" },
  Joel: { en: "Joel", fr: "Joël", sw: "Yoeli" },
  Amos: { en: "Amos", fr: "Amos", sw: "Amosi" },
  Obadiah: { en: "Obadiah", fr: "Abdias", sw: "Obadia" },
  Jonah: { en: "Jonah", fr: "Jonas", sw: "Yona" },
  Micah: { en: "Micah", fr: "Michée", sw: "Mika" },
  Nahum: { en: "Nahum", fr: "Nahum", sw: "Nahumu" },
  Habakkuk: { en: "Habakkuk", fr: "Habacuc", sw: "Habakuki" },
  Zephaniah: { en: "Zephaniah", fr: "Sophonie", sw: "Sefania" },
  Haggai: { en: "Haggai", fr: "Aggée", sw: "Hagai" },
  Zechariah: { en: "Zechariah", fr: "Zacharie", sw: "Zekaria" },
  Malachi: { en: "Malachi", fr: "Malachie", sw: "Malaki" },
  "1 Maccabees": { en: "1 Maccabees", fr: "1 Maccabées", sw: "1 Makabayo" },
  "2 Maccabees": { en: "2 Maccabees", fr: "2 Maccabées", sw: "2 Makabayo" },
  Matthew: { en: "Matthew", fr: "Matthieu", sw: "Mathayo" },
  Mark: { en: "Mark", fr: "Marc", sw: "Marko" },
  Luke: { en: "Luke", fr: "Luc", sw: "Luka" },
  John: { en: "John", fr: "Jean", sw: "Yohana" },
  Acts: { en: "Acts", fr: "Actes", sw: "Matendo" },
  Romans: { en: "Romans", fr: "Romains", sw: "Warumi" },
  "1 Corinthians": { en: "1 Corinthians", fr: "1 Corinthiens", sw: "1 Wakorintho" },
  "2 Corinthians": { en: "2 Corinthians", fr: "2 Corinthiens", sw: "2 Wakorintho" },
  Galatians: { en: "Galatians", fr: "Galates", sw: "Wagalatia" },
  Ephesians: { en: "Ephesians", fr: "Éphésiens", sw: "Waefeso" },
  Philippians: { en: "Philippians", fr: "Philippiens", sw: "Wafilipi" },
  Colossians: { en: "Colossians", fr: "Colossiens", sw: "Wakolosai" },
  "1 Thessalonians": {
    en: "1 Thessalonians",
    fr: "1 Thessaloniciens",
    sw: "1 Wathesalonike",
  },
  "2 Thessalonians": {
    en: "2 Thessalonians",
    fr: "2 Thessaloniciens",
    sw: "2 Wathesalonike",
  },
  "1 Timothy": { en: "1 Timothy", fr: "1 Timothée", sw: "1 Timotheo" },
  "2 Timothy": { en: "2 Timothy", fr: "2 Timothée", sw: "2 Timotheo" },
  Titus: { en: "Titus", fr: "Tite", sw: "Tito" },
  Philemon: { en: "Philemon", fr: "Philémon", sw: "Filemoni" },
  Hebrews: { en: "Hebrews", fr: "Hébreux", sw: "Waebrania" },
  James: { en: "James", fr: "Jacques", sw: "Yakobo" },
  "1 Peter": { en: "1 Peter", fr: "1 Pierre", sw: "1 Petro" },
  "2 Peter": { en: "2 Peter", fr: "2 Pierre", sw: "2 Petro" },
  "1 John": { en: "1 John", fr: "1 Jean", sw: "1 Yohana" },
  "2 John": { en: "2 John", fr: "2 Jean", sw: "2 Yohana" },
  "3 John": { en: "3 John", fr: "3 Jean", sw: "3 Yohana" },
  Jude: { en: "Jude", fr: "Jude", sw: "Yuda" },
  Revelation: { en: "Revelation", fr: "Apocalypse", sw: "Ufunuo" },
};

const BOOK_KEYS = Object.keys(BOOK_NAMES).sort((a, b) => b.length - a.length);

export function localizeBookName(
  englishBook: string,
  language: Language,
): string {
  const entry = BOOK_NAMES[englishBook];
  if (!entry) {
    return englishBook;
  }
  return entry[language] ?? entry.en;
}

/**
 * Localize the book portion of a reference like "Luke 9:46-50".
 * Canonical English remains the storage / fetch format.
 */
export function localizeReference(
  reference: string,
  language: Language,
): string {
  if (!reference || language === Language.EN) {
    return reference;
  }

  const trimmed = reference.trim();
  for (const key of BOOK_KEYS) {
    if (
      trimmed === key ||
      trimmed.startsWith(`${key} `) ||
      trimmed.startsWith(`${key}:`)
    ) {
      const localized = localizeBookName(key, language);
      return `${localized}${trimmed.slice(key.length)}`;
    }
  }

  return reference;
}

/**
 * Map a localized display reference (e.g. "Jean 1:47-51") back to the
 * English canonical form used by lectionary data and open Bible APIs.
 */
export function toCanonicalReference(reference: string): string {
  const trimmed = reference.trim();
  if (!trimmed) return "";

  // Already English?
  for (const key of BOOK_KEYS) {
    if (
      trimmed === key ||
      trimmed.startsWith(`${key} `) ||
      trimmed.startsWith(`${key}:`)
    ) {
      return trimmed;
    }
  }

  const localizedEntries = BOOK_KEYS.flatMap((key) => {
    const names = BOOK_NAMES[key];
    return [
      { name: names.fr, key },
      { name: names.sw, key },
    ];
  }).sort((a, b) => b.name.length - a.name.length);

  for (const { name, key } of localizedEntries) {
    if (
      trimmed === name ||
      trimmed.startsWith(`${name} `) ||
      trimmed.startsWith(`${name}:`)
    ) {
      return `${key}${trimmed.slice(name.length)}`;
    }
  }

  return trimmed;
}

export function gospelBookDistractors(language: Language): string[] {
  return ["Matthew", "Mark", "Luke", "John", "Acts", "Romans", "Hebrews", "Revelation"].map(
    (book) => localizeBookName(book, language),
  );
}

export function sampleReferences(language: Language): string[] {
  return [
    localizeReference("John 3:16", language),
    localizeReference("Matthew 5:9", language),
    localizeReference("Luke 10:27", language),
    localizeReference("Mark 1:15", language),
    localizeReference("Psalm 23:1", language),
  ];
}

/** True when quiz answers still use English book names for a non-English UI. */
export function answersUseEnglishBookNames(
  answers: string[],
  language: Language,
): boolean {
  if (language === Language.EN) {
    return false;
  }
  return answers.some((answer) => {
    const trimmed = answer.trim();
    return BOOK_KEYS.some(
      (book) =>
        trimmed === book ||
        trimmed.startsWith(`${book} `) ||
        trimmed.startsWith(`${book}:`),
    );
  });
}
