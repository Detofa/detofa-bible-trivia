import { createHash } from "crypto";
import { AgeBand } from "../age-band";
import { localizeBookName } from "../bible-books";
import { Language } from "../language";
import {
  BIBLE_CANON,
  HARD_EVENTS,
  HARD_PEOPLE,
  type CanonBook,
} from "./canon-data";

export type GeneratedHardQuestion = {
  key: string;
  ageBand: AgeBand | "both";
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
};

const MIN_HARD_BANK = 10_000;

type Copy = {
  after: (book: string) => string;
  before: (book: string) => string;
  chaptersOf: (book: string) => string;
  whichHasChapters: (n: number) => string;
  moreChapters: (a: string, b: string) => string;
  whichFirst: () => string;
  whichLast: () => string;
  booksBetween: (a: string, b: string) => string;
  offsetAfter: (book: string, n: number) => string;
  offsetBefore: (book: string, n: number) => string;
  nthCanon: (n: number) => string;
  testamentOf: (book: string) => string;
  ot: string;
  nt: string;
  sectionOf: (book: string) => string;
  sectionLabel: Record<string, string>;
  personBook: (name: string) => string;
  personRole: (name: string) => string;
  eventBook: (title: string) => string;
  eventChapter: (title: string, book: string) => string;
  howManyBooks: () => string;
  howManyOt: () => string;
  howManyNt: () => string;
  explainAfter: (a: string, b: string) => string;
  explainBefore: (a: string, b: string) => string;
  explainChapters: (book: string, n: number) => string;
  explainOrder: (first: string, second: string) => string;
  explainBetween: (a: string, b: string, n: number) => string;
  explainOffset: (from: string, n: number, to: string) => string;
  explainNth: (n: number, book: string) => string;
  explainTestament: (book: string, t: string) => string;
  explainSection: (book: string, s: string) => string;
  explainPersonBook: (name: string, book: string, detail: string) => string;
  explainPersonRole: (name: string, role: string) => string;
  explainEvent: (title: string, book: string, chapter: number, summary: string) => string;
  explainCount: (label: string, n: number) => string;
};

function copyFor(language: Language): Copy {
  if (language === Language.FR) {
    return {
      after: (book) => `Dans la Bible, quel livre vient immédiatement après ${book} ?`,
      before: (book) => `Dans la Bible, quel livre vient immédiatement avant ${book} ?`,
      chaptersOf: (book) => `Combien de chapitres le livre de ${book} contient-il ?`,
      whichHasChapters: (n) => `Quel livre de la Bible possède exactement ${n} chapitre(s) ?`,
      moreChapters: (a, b) => `Lequel de ces livres a le plus de chapitres : ${a} ou ${b} (parmi les options) ?`,
      whichFirst: () => `Lequel de ces livres apparaît en premier dans la Bible ?`,
      whichLast: () => `Lequel de ces livres apparaît en dernier dans la Bible ?`,
      booksBetween: (a, b) => `Combien de livres se trouvent strictement entre ${a} et ${b} dans la Bible ?`,
      offsetAfter: (book, n) => `En comptant ${n} livre(s) après ${book} dans la Bible, quel livre obtient-on ?`,
      offsetBefore: (book, n) => `En remontant ${n} livre(s) avant ${book} dans la Bible, quel livre obtient-on ?`,
      nthCanon: (n) => `Quel est le ${n}ᵉ livre de la Bible (Ancien et Nouveau Testaments) ?`,
      testamentOf: (book) => `À quel Testament appartient le livre de ${book} ?`,
      ot: "Ancien Testament",
      nt: "Nouveau Testament",
      sectionOf: (book) => `À quelle section de la Bible rattache-t-on surtout ${book} ?`,
      sectionLabel: {
        law: "Pentateuque (Loi)",
        history: "Livres historiques",
        wisdom: "Livres sapientiaux",
        majorProphet: "Grands prophètes",
        minorProphet: "Petits prophètes",
        gospel: "Évangiles",
        acts: "Actes des Apôtres",
        pauline: "Lettres de Paul",
        generalEpistle: "Épîtres générales",
        revelation: "Apocalypse",
      },
      personBook: (name) => `Dans quel livre biblique rencontre-t-on principalement ${name} ?`,
      personRole: (name) => `Quel rôle décrit le mieux ${name} dans l’Écriture ?`,
      eventBook: (title) => `Dans quel livre se trouve le récit de ${title} ?`,
      eventChapter: (title, book) => `Dans quel chapitre de ${book} se trouve surtout ${title} ?`,
      howManyBooks: () => `Combien de livres compte la Bible (collection de 66 livres) ?`,
      howManyOt: () => `Combien de livres l’Ancien Testament contient-il ?`,
      howManyNt: () => `Combien de livres le Nouveau Testament contient-il ?`,
      explainAfter: (a, b) => `Dans l’ordre biblique courant, ${b} suit immédiatement ${a}.`,
      explainBefore: (a, b) => `Dans l’ordre biblique courant, ${b} précède immédiatement ${a}.`,
      explainChapters: (book, n) => `${book} compte ${n} chapitres.`,
      explainOrder: (first, second) => `${first} précède ${second} dans la Bible.`,
      explainBetween: (a, b, n) => `Entre ${a} et ${b}, il y a ${n} livre(s) dans la Bible.`,
      explainOffset: (from, n, to) => `À partir de ${from}, ${n} livre(s) plus loin on trouve ${to}.`,
      explainNth: (n, book) => `Le ${n}ᵉ livre de la Bible est ${book}.`,
      explainTestament: (book, t) => `${book} appartient au ${t}.`,
      explainSection: (book, s) => `${book} est classé parmi : ${s}.`,
      explainPersonBook: (name, book, detail) => `${name} apparaît surtout dans ${book}. ${detail}`,
      explainPersonRole: (name, role) => `${name} est présenté(e) comme ${role}.`,
      explainEvent: (title, book, chapter, summary) => `${title} : ${book} ${chapter}. ${summary}`,
      explainCount: (label, n) => `${label} : ${n}.`,
    };
  }
  if (language === Language.SW) {
    return {
      after: (book) => `Katika Biblia, kitabu gani kinakuja mara moja baada ya ${book}?`,
      before: (book) => `Katika Biblia, kitabu gani kinakuja mara moja kabla ya ${book}?`,
      chaptersOf: (book) => `Kitabu cha ${book} kina sura ngapi?`,
      whichHasChapters: (n) => `Kitabu gani cha Biblia kina sura hasa ${n}?`,
      moreChapters: (a, b) => `Ni kitabu kipi kati ya hivi kilicho na sura nyingi zaidi: ${a} au ${b} (miongoni mwa chaguo)?`,
      whichFirst: () => `Ni kitabu kipi kati ya hivi kinachoonekana kwanza katika Biblia?`,
      whichLast: () => `Ni kitabu kipi kati ya hivi kinachoonekana mwisho katika Biblia?`,
      booksBetween: (a, b) => `Kati ya ${a} na ${b} kuna vitabu vingapi (bila kuhesabu vyenyewe) katika Biblia?`,
      offsetAfter: (book, n) => `Ukihesabu vitabu ${n} baada ya ${book} katika Biblia, unapata kitabu gani?`,
      offsetBefore: (book, n) => `Ukirudi nyuma vitabu ${n} kabla ya ${book} katika Biblia, unapata kitabu gani?`,
      nthCanon: (n) => `Ni kitabu gani cha ${n} katika Biblia (Agano la Kale na Jipya)?`,
      testamentOf: (book) => `Kitabu cha ${book} ni cha Agano gani?`,
      ot: "Agano la Kale",
      nt: "Agano Jipya",
      sectionOf: (book) => `${book} inaainishwa zaidi katika sehemu gani ya Biblia?`,
      sectionLabel: {
        law: "Torati (Sheria)",
        history: "Vitabu vya historia",
        wisdom: "Vitabu vya hekima",
        majorProphet: "Manabii wakuu",
        minorProphet: "Manabii wadogo",
        gospel: "Injili",
        acts: "Matendo ya Mitume",
        pauline: "Barua za Paulo",
        generalEpistle: "Barua za jumla",
        revelation: "Ufunuo",
      },
      personBook: (name) => `${name} anapatikana hasa katika kitabu gani cha Biblia?`,
      personRole: (name) => `Ni jukumu gani linamuelezea vizuri ${name} katika Maandiko?`,
      eventBook: (title) => `Hadithi ya ${title} iko katika kitabu gani?`,
      eventChapter: (title, book) => `${title} inapatikana hasa katika sura gani ya ${book}?`,
      howManyBooks: () => `Biblia ina vitabu vingapi (mkusanyo wa vitabu 66)?`,
      howManyOt: () => `Agano la Kale lina vitabu vingapi?`,
      howManyNt: () => `Agano Jipya lina vitabu vingapi?`,
      explainAfter: (a, b) => `Katika mpangilio wa Biblia, ${b} inafuata mara moja ${a}.`,
      explainBefore: (a, b) => `Katika mpangilio wa Biblia, ${b} inatangulia mara moja ${a}.`,
      explainChapters: (book, n) => `${book} ina sura ${n}.`,
      explainOrder: (first, second) => `${first} inatangulia ${second} katika Biblia.`,
      explainBetween: (a, b, n) => `Kati ya ${a} na ${b} kuna vitabu ${n} katika Biblia.`,
      explainOffset: (from, n, to) => `Kutoka ${from}, baada ya vitabu ${n} unapata ${to}.`,
      explainNth: (n, book) => `Kitabu cha ${n} katika Biblia ni ${book}.`,
      explainTestament: (book, t) => `${book} ni cha ${t}.`,
      explainSection: (book, s) => `${book} inaainishwa kama: ${s}.`,
      explainPersonBook: (name, book, detail) => `${name} anaonekana hasa katika ${book}. ${detail}`,
      explainPersonRole: (name, role) => `${name} anaelezewa kama ${role}.`,
      explainEvent: (title, book, chapter, summary) => `${title}: ${book} ${chapter}. ${summary}`,
      explainCount: (label, n) => `${label}: ${n}.`,
    };
  }
  return {
    after: (book) => `In the Bible, which book comes immediately after ${book}?`,
    before: (book) => `In the Bible, which book comes immediately before ${book}?`,
    chaptersOf: (book) => `How many chapters does ${book} contain?`,
    whichHasChapters: (n) => `Which book of the Bible has exactly ${n} chapter(s)?`,
    moreChapters: (a, b) => `Which of these books has more chapters: ${a} or ${b} (among the options)?`,
    whichFirst: () => `Which of these books appears first in the Bible?`,
    whichLast: () => `Which of these books appears last in the Bible?`,
    booksBetween: (a, b) => `How many books lie strictly between ${a} and ${b} in the Bible?`,
    offsetAfter: (book, n) => `Counting ${n} book(s) after ${book} in the Bible, which book do you reach?`,
    offsetBefore: (book, n) => `Counting ${n} book(s) before ${book} in the Bible, which book do you reach?`,
    nthCanon: (n) => `What is the ${n}${ordinal(n)} book of the Bible?`,
    testamentOf: (book) => `To which Testament does the book of ${book} belong?`,
    ot: "Old Testament",
    nt: "New Testament",
    sectionOf: (book) => `Which section of the Bible best classifies ${book}?`,
    sectionLabel: {
      law: "Pentateuch (Law)",
      history: "Historical books",
      wisdom: "Wisdom books",
      majorProphet: "Major prophets",
      minorProphet: "Minor prophets",
      gospel: "Gospels",
      acts: "Acts of the Apostles",
      pauline: "Letters of Paul",
      generalEpistle: "General epistles",
      revelation: "Revelation",
    },
    personBook: (name) => `In which biblical book do we mainly encounter ${name}?`,
    personRole: (name) => `Which role best describes ${name} in Scripture?`,
    eventBook: (title) => `In which book is the account of ${title} found?`,
    eventChapter: (title, book) => `In which chapter of ${book} is ${title} primarily set?`,
    howManyBooks: () => `How many books are in the Bible (66-book collection)?`,
    howManyOt: () => `How many books are in the Old Testament?`,
    howManyNt: () => `How many books are in the New Testament?`,
    explainAfter: (a, b) => `In standard Bible order, ${b} immediately follows ${a}.`,
    explainBefore: (a, b) => `In standard Bible order, ${b} immediately precedes ${a}.`,
    explainChapters: (book, n) => `${book} has ${n} chapters.`,
    explainOrder: (first, second) => `${first} precedes ${second} in the Bible.`,
    explainBetween: (a, b, n) => `Between ${a} and ${b} there are ${n} book(s) in the Bible.`,
    explainOffset: (from, n, to) => `From ${from}, ${n} book(s) later is ${to}.`,
    explainNth: (n, book) => `The ${n}${ordinal(n)} book of the Bible is ${book}.`,
    explainTestament: (book, t) => `${book} belongs to the ${t}.`,
    explainSection: (book, s) => `${book} is classified among: ${s}.`,
    explainPersonBook: (name, book, detail) => `${name} appears chiefly in ${book}. ${detail}`,
    explainPersonRole: (name, role) => `${name} is presented as ${role}.`,
    explainEvent: (title, book, chapter, summary) => `${title}: ${book} ${chapter}. ${summary}`,
    explainCount: (label, n) => `${label}: ${n}.`,
  };
}

function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function bookName(book: CanonBook, language: Language): string {
  return localizeBookName(book.key, language);
}

function pickDistractors(
  pool: string[],
  correct: string,
  count: number,
  salt: string,
): string[] {
  const others = pool.filter((item) => item !== correct);
  const ranked = others
    .map((item, index) => ({
      item,
      score: hashInt(`${salt}:${item}:${index}`),
    }))
    .sort((a, b) => a.score - b.score);
  const chosen = ranked.slice(0, count).map((row) => row.item);
  while (chosen.length < count && others.length) {
    chosen.push(others[chosen.length % others.length]);
  }
  return chosen;
}

function hashInt(value: string): number {
  const hex = createHash("sha1").update(value).digest("hex").slice(0, 8);
  return Number.parseInt(hex, 16);
}

function pushUnique(
  out: GeneratedHardQuestion[],
  seen: Set<string>,
  question: GeneratedHardQuestion,
) {
  if (seen.has(question.key)) return;
  seen.add(question.key);
  out.push(question);
}

function fourOptions(
  correct: string,
  distractors: string[],
): [string, string, string, string] {
  const unique = [correct, ...distractors.filter((d) => d !== correct)];
  while (unique.length < 4) {
    unique.push(`${correct}·${unique.length}`);
  }
  return [unique[0], unique[1], unique[2], unique[3]];
}

function numberDistractors(correct: number, salt: string): string[] {
  const deltas = [1, 2, 3, 4, 5, 7, 10, 12, -1, -2, -3, -5];
  const values = new Set<number>();
  for (const delta of deltas) {
    const n = correct + delta;
    if (n > 0 && n !== correct) values.add(n);
  }
  // Extra hashed offsets for uniqueness across many questions.
  for (let i = 0; i < 8; i += 1) {
    const n = correct + 6 + (hashInt(`${salt}:n:${i}`) % 40);
    if (n !== correct) values.add(n);
  }
  return [...values].map(String);
}

/**
 * Build a deterministic bank of hard general Bible trivia (66-book order).
 * Guarantees at least {@link MIN_HARD_BANK} unique questions.
 */
export function generateHardBibleTriviaBank(
  language: Language,
  ageBand: AgeBand = "over10",
): GeneratedHardQuestion[] {
  const copy = copyFor(language);
  const books = BIBLE_CANON;
  const names = books.map((book) => bookName(book, language));
  const out: GeneratedHardQuestion[] = [];
  const seen = new Set<string>();
  const hardOnly = ageBand === "over10" || ageBand === "under10";

  // Meta counts
  const otCount = books.filter((b) => b.testament === "ot").length;
  const ntCount = books.filter((b) => b.testament === "nt").length;
  for (const [key, question, answer, explanation, options] of [
    [
      "meta-total-books",
      copy.howManyBooks(),
      String(books.length),
      copy.explainCount(copy.howManyBooks(), books.length),
      fourOptions(String(books.length), pickDistractors(["73", "72", "39", "27", "46", "80"], String(books.length), 3, "total")),
    ],
    [
      "meta-ot-books",
      copy.howManyOt(),
      String(otCount),
      copy.explainCount(copy.howManyOt(), otCount),
      fourOptions(String(otCount), pickDistractors(["46", "27", "45", "47", "44", "22"], String(otCount), 3, "ot")),
    ],
    [
      "meta-nt-books",
      copy.howManyNt(),
      String(ntCount),
      copy.explainCount(copy.howManyNt(), ntCount),
      fourOptions(String(ntCount), pickDistractors(["22", "26", "28", "39", "23"], String(ntCount), 3, "nt")),
    ],
  ] as const) {
    pushUnique(out, seen, {
      key,
      ageBand: "both",
      question,
      options: options as [string, string, string, string],
      correctAnswer: answer,
      explanation,
    });
  }

  // Immediate neighbors
  for (let i = 0; i < books.length; i += 1) {
    const current = bookName(books[i], language);
    if (i < books.length - 1) {
      const next = bookName(books[i + 1], language);
      const distractors = pickDistractors(names, next, 3, `after:${books[i].key}`);
      pushUnique(out, seen, {
        key: `after:${books[i].key}`,
        ageBand: "both",
        question: copy.after(current),
        options: fourOptions(next, distractors),
        correctAnswer: next,
        explanation: copy.explainAfter(current, next),
      });
    }
    if (i > 0) {
      const prev = bookName(books[i - 1], language);
      const distractors = pickDistractors(names, prev, 3, `before:${books[i].key}`);
      pushUnique(out, seen, {
        key: `before:${books[i].key}`,
        ageBand: "both",
        question: copy.before(current),
        options: fourOptions(prev, distractors),
        correctAnswer: prev,
        explanation: copy.explainBefore(current, prev),
      });
    }
  }

  // Chapter counts + reverse lookup
  const byChapter = new Map<number, CanonBook[]>();
  for (const book of books) {
    const list = byChapter.get(book.chapters) ?? [];
    list.push(book);
    byChapter.set(book.chapters, list);
    const label = bookName(book, language);
    const distractors = pickDistractors(
      numberDistractors(book.chapters, book.key),
      String(book.chapters),
      3,
      `ch:${book.key}`,
    );
    pushUnique(out, seen, {
      key: `chapters-of:${book.key}`,
      ageBand: hardOnly ? "over10" : "both",
      question: copy.chaptersOf(label),
      options: fourOptions(String(book.chapters), distractors),
      correctAnswer: String(book.chapters),
      explanation: copy.explainChapters(label, book.chapters),
    });
  }
  for (const [chapters, list] of byChapter) {
    if (list.length !== 1) continue;
    const book = list[0];
    const label = bookName(book, language);
    const distractors = pickDistractors(names, label, 3, `has-ch:${chapters}`);
    pushUnique(out, seen, {
      key: `book-with-chapters:${chapters}`,
      ageBand: "over10",
      question: copy.whichHasChapters(chapters),
      options: fourOptions(label, distractors),
      correctAnswer: label,
      explanation: copy.explainChapters(label, chapters),
    });
  }

  // Offsets 2..6
  for (let i = 0; i < books.length; i += 1) {
    for (let offset = 2; offset <= 6; offset += 1) {
      if (i + offset < books.length) {
        const from = bookName(books[i], language);
        const to = bookName(books[i + offset], language);
        const distractors = pickDistractors(names, to, 3, `off+${offset}:${books[i].key}`);
        pushUnique(out, seen, {
          key: `offset-after:${offset}:${books[i].key}`,
          ageBand: "over10",
          question: copy.offsetAfter(from, offset),
          options: fourOptions(to, distractors),
          correctAnswer: to,
          explanation: copy.explainOffset(from, offset, to),
        });
      }
      if (i - offset >= 0) {
        const from = bookName(books[i], language);
        const to = bookName(books[i - offset], language);
        const distractors = pickDistractors(names, to, 3, `off-${offset}:${books[i].key}`);
        pushUnique(out, seen, {
          key: `offset-before:${offset}:${books[i].key}`,
          ageBand: "over10",
          question: copy.offsetBefore(from, offset),
          options: fourOptions(to, distractors),
          correctAnswer: to,
          explanation: copy.explainOffset(to, offset, from),
        });
      }
    }
  }

  // Nth book
  for (let i = 0; i < books.length; i += 1) {
    const n = i + 1;
    const label = bookName(books[i], language);
    const distractors = pickDistractors(names, label, 3, `nth:${n}`);
    pushUnique(out, seen, {
      key: `nth:${n}`,
      ageBand: "over10",
      question: copy.nthCanon(n),
      options: fourOptions(label, distractors),
      correctAnswer: label,
      explanation: copy.explainNth(n, label),
    });
  }

  // Testament + section
  for (const book of books) {
    const label = bookName(book, language);
    const testament = book.testament === "ot" ? copy.ot : copy.nt;
    const wrongTestament = book.testament === "ot" ? copy.nt : copy.ot;
    pushUnique(out, seen, {
      key: `testament:${book.key}`,
      ageBand: "both",
      question: copy.testamentOf(label),
      options: fourOptions(testament, [
        wrongTestament,
        language === Language.FR
          ? "Apocryphes seulement"
          : language === Language.SW
            ? "Apokrifa pekee"
            : "Apocrypha only",
        language === Language.FR
          ? "Aucun des deux"
          : language === Language.SW
            ? "Hakuna"
            : "Neither Testament",
      ]),
      correctAnswer: testament,
      explanation: copy.explainTestament(label, testament),
    });

    const section = copy.sectionLabel[book.section] ?? book.section;
    const sectionPool = Object.values(copy.sectionLabel);
    const distractors = pickDistractors(sectionPool, section, 3, `section:${book.key}`);
    pushUnique(out, seen, {
      key: `section:${book.key}`,
      ageBand: "over10",
      question: copy.sectionOf(label),
      options: fourOptions(section, distractors),
      correctAnswer: section,
      explanation: copy.explainSection(label, section),
    });
  }

  // Pairwise first / last / more chapters — primary volume toward 10k+
  for (let i = 0; i < books.length; i += 1) {
    for (let j = i + 1; j < books.length; j += 1) {
      const a = books[i];
      const b = books[j];
      const aName = bookName(a, language);
      const bName = bookName(b, language);
      const mid = Math.floor((i + j) / 2);
      const d1 = bookName(books[Math.min(books.length - 1, mid === i ? mid + 1 : mid)], language);
      const d2 = bookName(
        books[Math.max(0, (i + 2 * j) % books.length === j ? (j + 3) % books.length : (i + 2 * j) % books.length)],
        language,
      );

      pushUnique(out, seen, {
        key: `first:${a.key}:${b.key}`,
        ageBand: "over10",
        question: copy.whichFirst(),
        options: fourOptions(aName, pickDistractors([bName, d1, d2, aName], aName, 3, `first:${a.key}:${b.key}`)),
        correctAnswer: aName,
        explanation: copy.explainOrder(aName, bName),
      });

      pushUnique(out, seen, {
        key: `last:${a.key}:${b.key}`,
        ageBand: "over10",
        question: copy.whichLast(),
        options: fourOptions(bName, pickDistractors([aName, d1, d2, bName], bName, 3, `last:${a.key}:${b.key}`)),
        correctAnswer: bName,
        explanation: copy.explainOrder(aName, bName),
      });

      if (a.chapters !== b.chapters) {
        const more = a.chapters > b.chapters ? a : b;
        const moreName = bookName(more, language);
        const lessName = more.key === a.key ? bName : aName;
        pushUnique(out, seen, {
          key: `more-ch:${a.key}:${b.key}`,
          ageBand: "over10",
          question: copy.moreChapters(aName, bName),
          options: fourOptions(
            moreName,
            pickDistractors([lessName, d1, d2, moreName], moreName, 3, `more:${a.key}:${b.key}`),
          ),
          correctAnswer: moreName,
          explanation: copy.explainChapters(moreName, more.chapters),
        });
      }

      const between = j - i - 1;
      const betweenAnswer = String(between);
      pushUnique(out, seen, {
        key: `between:${a.key}:${b.key}`,
        ageBand: "over10",
        question: copy.booksBetween(aName, bName),
        options: fourOptions(
          betweenAnswer,
          pickDistractors(
            numberDistractors(between === 0 ? 2 : between, `between:${a.key}:${b.key}`),
            betweenAnswer,
            3,
            `between:${a.key}:${b.key}`,
          ),
        ),
        correctAnswer: betweenAnswer,
        explanation: copy.explainBetween(aName, bName, between),
      });
    }
  }

  // Hard people
  const personNames = HARD_PEOPLE.map((p) => p.names[language] ?? p.names.en);
  const rolePool = HARD_PEOPLE.map((p) => p.role[language] ?? p.role.en);
  for (const person of HARD_PEOPLE) {
    const name = person.names[language] ?? person.names.en;
    const role = person.role[language] ?? person.role.en;
    const detail = person.detail[language] ?? person.detail.en;
    const bookLabel = localizeBookName(person.book, language);
    pushUnique(out, seen, {
      key: `person-book:${person.key}`,
      ageBand: "over10",
      question: copy.personBook(name),
      options: fourOptions(bookLabel, pickDistractors(names, bookLabel, 3, `pb:${person.key}`)),
      correctAnswer: bookLabel,
      explanation: copy.explainPersonBook(name, bookLabel, detail),
    });
    pushUnique(out, seen, {
      key: `person-role:${person.key}`,
      ageBand: "over10",
      question: copy.personRole(name),
      options: fourOptions(role, pickDistractors(rolePool, role, 3, `pr:${person.key}`)),
      correctAnswer: role,
      explanation: copy.explainPersonRole(name, role),
    });
    // Cross: which person is linked to this book
    pushUnique(out, seen, {
      key: `person-from-book:${person.key}`,
      ageBand: "over10",
      question:
        language === Language.FR
          ? `Lequel de ces personnages est surtout lié au livre de ${bookLabel} ?`
          : language === Language.SW
            ? `Ni mhusika yupi kati ya hawa anayehusiana hasa na kitabu cha ${bookLabel}?`
            : `Which of these figures is chiefly linked with the book of ${bookLabel}?`,
      options: fourOptions(name, pickDistractors(personNames, name, 3, `pfb:${person.key}`)),
      correctAnswer: name,
      explanation: copy.explainPersonBook(name, bookLabel, detail),
    });
  }

  // Hard events
  for (const event of HARD_EVENTS) {
    const title = event.titles[language] ?? event.titles.en;
    const summary = event.summaries[language] ?? event.summaries.en;
    const bookLabel = localizeBookName(event.book, language);
    pushUnique(out, seen, {
      key: `event-book:${event.key}`,
      ageBand: "over10",
      question: copy.eventBook(title),
      options: fourOptions(bookLabel, pickDistractors(names, bookLabel, 3, `eb:${event.key}`)),
      correctAnswer: bookLabel,
      explanation: copy.explainEvent(title, bookLabel, event.chapter, summary),
    });
    const chapterAnswer = String(event.chapter);
    pushUnique(out, seen, {
      key: `event-chapter:${event.key}`,
      ageBand: "over10",
      question: copy.eventChapter(title, bookLabel),
      options: fourOptions(
        chapterAnswer,
        pickDistractors(numberDistractors(event.chapter, event.key), chapterAnswer, 3, `ec:${event.key}`),
      ),
      correctAnswer: chapterAnswer,
      explanation: copy.explainEvent(title, bookLabel, event.chapter, summary),
    });
  }

  // Triple-window order questions to top up if needed
  for (let i = 0; i < books.length - 2 && out.length < MIN_HARD_BANK + 500; i += 1) {
    for (let span = 2; span <= 8 && i + span < books.length; span += 1) {
      const left = books[i];
      const right = books[i + span];
      const midBook = books[i + Math.floor(span / 2)];
      const leftName = bookName(left, language);
      const rightName = bookName(right, language);
      const midName = bookName(midBook, language);
      const question =
        language === Language.FR
          ? `Entre ${leftName} et ${rightName}, lequel apparaît au milieu dans la Bible (parmi les options) ?`
          : language === Language.SW
            ? `Kati ya ${leftName} na ${rightName}, ni kipi kinachoonekana katikati katika Biblia (miongoni mwa chaguo)?`
            : `Between ${leftName} and ${rightName}, which option appears in the middle in the Bible?`;
      pushUnique(out, seen, {
        key: `mid-window:${left.key}:${right.key}:${midBook.key}`,
        ageBand: "over10",
        question,
        options: fourOptions(
          midName,
          pickDistractors(names, midName, 3, `mid:${left.key}:${right.key}:${midBook.key}`),
        ),
        correctAnswer: midName,
        explanation: copy.explainOrder(leftName, midName),
      });
    }
  }

  // Filter by age band for the returned bank
  let filtered = out.filter(
    (q) => q.ageBand === "both" || q.ageBand === ageBand,
  );

  // Guarantee minimum size for over10 by including all hard items
  if (ageBand === "over10" && filtered.length < MIN_HARD_BANK) {
    filtered = out.filter((q) => q.ageBand !== "under10");
  }

  if (filtered.length < MIN_HARD_BANK && ageBand === "over10") {
    throw new Error(
      `Hard Bible trivia bank too small: ${filtered.length} (need ${MIN_HARD_BANK})`,
    );
  }

  return filtered;
}

export function hardBankSize(language: Language, ageBand: AgeBand): number {
  return generateHardBibleTriviaBank(language, ageBand).length;
}
