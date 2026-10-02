import {
  getLiturgicalDay,
  localize,
} from "./calendar/liturgical-calendar";
import {
  gospelBookDistractors,
  localizeBookName,
  localizeReference,
  sampleReferences,
} from "./bible-books";
import { AgeBand } from "./age-band";
import { Language } from "./language";
import { QUIZ_CHECKPOINT_EVERY, QUIZ_MIN_QUESTIONS } from "./quiz-constants";

export interface GeneratedQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  language: Language;
  ageBand: AgeBand;
}

const STOP_WORDS = new Set([
  "the",
  "and",
  "that",
  "for",
  "you",
  "your",
  "with",
  "from",
  "this",
  "they",
  "unto",
  "shall",
  "them",
  "his",
  "her",
  "but",
  "not",
  "are",
  "was",
  "were",
  "have",
  "has",
  "had",
  "said",
  "says",
  "into",
  "upon",
  "then",
  "when",
  "who",
  "les",
  "des",
  "une",
  "que",
  "qui",
  "pour",
  "dans",
  "est",
  "son",
  "ses",
  "aux",
  "par",
  "sur",
  "plus",
  "tout",
  "cette",
  "ces",
  "kwa",
  "na",
  "ya",
  "wa",
  "la",
  "ni",
  "za",
  "wake",
  "yake",
  "hilo",
  "huyo",
]);

const GENERIC_WORDS = [
  "temple",
  "nation",
  "city",
  "bread",
  "water",
  "stone",
  "kingdom",
  "law",
  "prophet",
  "disciple",
  "crowd",
  "boat",
  "mountain",
  "desert",
  "gold",
];

/** Plausible near-misses for adult quizzes — harder than generic nouns. */
const HARD_DISTRACTORS = [
  "covenant",
  "repentance",
  "righteousness",
  "discipleship",
  "pharisee",
  "synagogue",
  "gentile",
  "parable",
  "mercy",
  "judgment",
  "salvation",
  "humility",
  "obedience",
  "witness",
  "authority",
  "hypocrisy",
  "forgiveness",
  "inheritance",
  "persecution",
  "resurrection",
];

const COPY: Record<
  Language,
  {
    complete: string;
    book: string;
    chapter: string;
    verseNo: string;
    reference: string;
    theme: string;
    season: string;
    title: string;
    cycle: string;
    firstWord: string;
    lastWord: string;
    contains: string;
    nextWord: string;
    prevWord: string;
    phrase: string;
    meaning: string;
    whoSpeaks: string;
    yes: string;
    no: string;
    fromVerse: (reference: string) => string;
    themeExplain: (theme: string, reference: string) => string;
    bookExplain: (book: string, reference: string) => string;
  }
> = {
  [Language.EN]: {
    complete: "Complete this Scripture: “{blank}”",
    book: "This reading is taken from which book of the Bible?",
    chapter: "In which chapter is today’s Gospel found?",
    verseNo: "Which verse number begins today’s reading?",
    reference: "What is the Scripture reference for today’s reading?",
    theme: "What spiritual theme does today’s verse teach?",
    season: "In which liturgical season is this reading proclaimed?",
    title: "What is today’s liturgical title?",
    cycle: "Which Sunday lectionary cycle is used this year?",
    firstWord: "What is the first significant word of this reading?",
    lastWord: "What is the last significant word of this reading?",
    contains: "Does today’s reading use the word “{word}”?",
    nextWord: "In this reading, which word comes after “{word}”?",
    prevWord: "In this reading, which word comes before “{word}”?",
    phrase: "Which phrase correctly completes this Gospel line: “{blank}”?",
    meaning:
      "According to today’s Gospel, what best summarizes the message?",
    whoSpeaks: "Who is the central figure speaking or acting in this reading?",
    yes: "Yes",
    no: "No",
    fromVerse: (reference) =>
      `Drawn from ${reference}, a public-domain Bible text.`,
    themeExplain: (theme, reference) =>
      `${reference} is given today so the Church can meditate on this: ${theme}.`,
    bookExplain: (book, reference) =>
      `${reference} belongs to the book of ${book}.`,
  },
  [Language.FR]: {
    complete: "Complétez cette Écriture : « {blank} »",
    book: "Cette lecture est tirée de quel livre de la Bible ?",
    chapter: "Dans quel chapitre se trouve l’Évangile du jour ?",
    verseNo: "Quel numéro de verset commence la lecture du jour ?",
    reference: "Quelle est la référence biblique de la lecture du jour ?",
    theme: "Quel thème spirituel ce verset enseigne-t-il aujourd’hui ?",
    season: "En quel temps liturgique cette lecture est-elle proclamée ?",
    title: "Quel est le titre liturgique d’aujourd’hui ?",
    cycle: "Quel cycle du lectionnaire dominical est utilisé cette année ?",
    firstWord: "Quel est le premier mot important de cette lecture ?",
    lastWord: "Quel est le dernier mot important de cette lecture ?",
    contains: "La lecture du jour emploie-t-elle le mot « {word} » ?",
    nextWord: "Dans cette lecture, quel mot vient après « {word} » ?",
    prevWord: "Dans cette lecture, quel mot vient avant « {word} » ?",
    phrase:
      "Quelle expression complète correctement cette ligne de l’Évangile : « {blank} » ?",
    meaning:
      "Selon l’Évangile du jour, que résume le mieux le message ?",
    whoSpeaks:
      "Qui est la figure centrale qui parle ou agit dans cette lecture ?",
    yes: "Oui",
    no: "Non",
    fromVerse: (reference) =>
      `Tirée de ${reference}, texte biblique ouvert.`,
    themeExplain: (theme, reference) =>
      `${reference} est donné aujourd’hui pour méditer ceci : ${theme}.`,
    bookExplain: (book, reference) =>
      `${reference} appartient au livre de ${book}.`,
  },
  [Language.SW]: {
    complete: "Kamilisha Maandiko haya: “{blank}”",
    book: "Somu hili limetolewa katika kitabu gani cha Biblia?",
    chapter: "Somo la leo liko katika sura gani?",
    verseNo: "Somo la leo linaanza kwa aya namba ngapi?",
    reference: "Marejeo ya Maandiko ya somo la leo ni yapi?",
    theme: "Aya ya leo inafundisha kauli gani ya kiroho?",
    season: "Somo hili linatangazwa katika kipindi gani cha liturujia?",
    title: "Cheo cha liturujia cha leo ni kipi?",
    cycle: "Mzunguko gani wa Dominika unatumika mwaka huu?",
    firstWord: "Neno muhimu la kwanza la somo hili ni lipi?",
    lastWord: "Neno muhimu la mwisho la somo hili ni lipi?",
    contains: "Je, somo la leo linatumia neno “{word}”?",
    nextWord: "Katika somo hili, neno gani linafuata baada ya “{word}”?",
    prevWord: "Katika somo hili, neno gani linatangulia “{word}”?",
    phrase: "Fungu lipi linakamilisha kwa usahihi mstari huu wa Injili: “{blank}”?",
    meaning: "Kulingana na Injili ya leo, ujumbe unahitimishwa vipi?",
    whoSpeaks:
      "Nani ni mhusika mkuu anayezungumza au kutenda katika somo hili?",
    yes: "Ndiyo",
    no: "Hapana",
    fromVerse: (reference) =>
      `Imetolewa kutoka ${reference}, maandiko ya wazi.`,
    themeExplain: (theme, reference) =>
      `${reference} inatolewa leo ili kutafakari hivi: ${theme}.`,
    bookExplain: (book, reference) =>
      `${reference} iko katika kitabu cha ${book}.`,
  },
};

/** Fill-in-the-blank / complete-the-missing-word prompts. */
export function isCompleteQuestion(prompt: string): boolean {
  return (
    prompt.includes("______") ||
    /complete this scripture/i.test(prompt) ||
    /complétez cette écriture/i.test(prompt) ||
    /kamilisha maandiko/i.test(prompt)
  );
}

/**
 * True when every checkpoint group of 5 has at most one fill-blank question.
 */
export function hasBalancedCompleteMix(
  prompts: string[],
  every = QUIZ_CHECKPOINT_EVERY,
): boolean {
  for (let i = 0; i < prompts.length; i += every) {
    const group = prompts.slice(i, i + every);
    const completes = group.filter((prompt) => isCompleteQuestion(prompt)).length;
    if (completes > 1) {
      return false;
    }
  }
  return true;
}

/** Soft/easy prompts that should not dominate the 15+ set. */
export function isSoftAdultPrompt(prompt: string): boolean {
  return (
    /does today.?s reading use the word|emploie-t-elle le mot|linatumia neno/i.test(
      prompt,
    ) ||
    /first significant word|premier mot important|neno muhimu la kwanza/i.test(
      prompt,
    ) ||
    /last significant word|dernier mot important|neno muhimu la mwisho/i.test(
      prompt,
    ) ||
    /central figure|figure centrale|mhusika mkuu/i.test(prompt)
  );
}

/** Adult sets must stay mostly hard (few yes/no or first/last-word items). */
export function hasAdultDifficultyMix(prompts: string[]): boolean {
  if (prompts.length < QUIZ_MIN_QUESTIONS) return false;
  const soft = prompts.filter(isSoftAdultPrompt).length;
  return soft / prompts.length <= 0.12;
}

export function generateQuestionsForVerse(input: {
  date: string;
  reference: string;
  text: string;
  language: Language;
  ageBand?: AgeBand;
}): GeneratedQuestion[] {
  const language = input.language;
  const ageBand: AgeBand = input.ageBand ?? "over10";
  const copy = COPY[language];
  const seen = new Set<string>();
  const displayReference = localizeReference(input.reference, language);
  const bookDistractors = gospelBookDistractors(language);
  const youth = ageBand === "under10";

  const pushInto = (
    target: GeneratedQuestion[],
    row: Omit<GeneratedQuestion, "language" | "ageBand">,
  ): void => {
    const key = `${row.question}::${row.correctAnswer}`.toLowerCase();
    if (seen.has(key) || !row.correctAnswer) {
      return;
    }
    seen.add(key);
    target.push({
      ...row,
      language,
      ageBand,
      options: ensureCorrectOption(row.options, row.correctAnswer),
    });
  };

  const completePool: GeneratedQuestion[] = [];
  const properPool: GeneratedQuestion[] = [];
  const words = contentWords(input.text);
  // Younger players: prefer shorter, clearer content words.
  // Adults: prefer longer / less obvious content words.
  const easyWords = youth
    ? words.filter((word) => word.length >= 4 && word.length <= 10).slice(0, 40)
    : words.filter((word) => word.length >= 6).slice(0, 50);
  const blankWords = easyWords.length ? easyWords : words;
  const hardOptionPool = unique([
    ...words,
    ...HARD_DISTRACTORS,
    ...GENERIC_WORDS,
  ]);
  const rawTokens = input.text.split(/\s+/).filter(Boolean);
  const strippedTokens = rawTokens.map(strip).filter(Boolean);

  // --- Fill-blank pool (at most one per group of 5) ---
  for (const word of unique(blankWords).slice(0, youth ? 50 : 40)) {
    const blanked = blankFirst(input.text, word);
    if (!blanked) {
      continue;
    }
    const snippet = youth ? clip(blanked, 120) : clip(blanked, 90);
    pushInto(completePool, {
      question: copy.complete.replace("{blank}", snippet),
      options: uniqueOptions(
        word,
        youth ? [...blankWords, ...GENERIC_WORDS] : hardOptionPool,
      ),
      correctAnswer: word,
      explanation: copy.fromVerse(displayReference),
    });
  }

  // Adult: two-word phrase blanks (harder than single-word).
  if (!youth) {
    for (let i = 0; i < strippedTokens.length - 1; i += 1) {
      const a = strippedTokens[i];
      const b = strippedTokens[i + 1];
      if (a.length < 4 || b.length < 4) continue;
      const phrase = `${a} ${b}`;
      const blanked = blankPhrase(input.text, phrase);
      if (!blanked) continue;
      const distractors = unique(
        strippedTokens
          .map((_, idx) =>
            idx < strippedTokens.length - 1
              ? `${strippedTokens[idx]} ${strippedTokens[idx + 1]}`
              : "",
          )
          .filter((item) => item && item !== phrase),
      );
      pushInto(completePool, {
        question: copy.phrase.replace("{blank}", clip(blanked, 100)),
        options: uniqueOptions(phrase, [...distractors, ...HARD_DISTRACTORS]),
        correctAnswer: phrase,
        explanation: copy.fromVerse(displayReference),
      });
    }
  }

  // --- Proper knowledge questions ---
  const englishBook = extractBook(input.reference);
  const book = englishBook
    ? localizeBookName(englishBook, language)
    : null;
  if (book) {
    pushInto(properPool, {
      question: copy.book,
      options: uniqueOptions(book, bookDistractors),
      correctAnswer: book,
      explanation: copy.bookExplain(book, displayReference),
    });
  }

  // Harder reference trivia — ages 15+
  if (!youth) {
    const chapter = extractChapter(input.reference);
    if (chapter) {
      pushInto(properPool, {
        question: copy.chapter,
        options: uniqueOptions(chapter, nearbyNumbers(chapter)),
        correctAnswer: chapter,
        explanation: copy.fromVerse(displayReference),
      });
    }

    const verseNo = extractVerseStart(input.reference);
    if (verseNo) {
      pushInto(properPool, {
        question: copy.verseNo,
        options: uniqueOptions(verseNo, nearbyNumbers(verseNo)),
        correctAnswer: verseNo,
        explanation: copy.fromVerse(displayReference),
      });
    }

    pushInto(properPool, {
      question: copy.reference,
      options: uniqueOptions(displayReference, sampleReferences(language)),
      correctAnswer: displayReference,
      explanation: copy.fromVerse(displayReference),
    });
  }

  // Easy first/last word — youth only
  if (youth) {
    if (blankWords[0]) {
      pushInto(properPool, {
        question: copy.firstWord,
        options: uniqueOptions(blankWords[0], blankWords),
        correctAnswer: blankWords[0],
        explanation: copy.fromVerse(displayReference),
      });
    }
    if (blankWords.length > 1) {
      const last = blankWords[blankWords.length - 1];
      pushInto(properPool, {
        question: copy.lastWord,
        options: uniqueOptions(last, blankWords),
        correctAnswer: last,
        explanation: copy.fromVerse(displayReference),
      });
    }
  }

  // Next/prev-word sequencing — ages 15+ (tougher recall)
  if (!youth) {
    for (let i = 0; i < rawTokens.length - 1; i += 1) {
      const current = strip(rawTokens[i]);
      const next = strip(rawTokens[i + 1]);
      if (current.length < 4 || next.length < 3) {
        continue;
      }
      pushInto(properPool, {
        question: copy.nextWord.replace("{word}", current),
        options: uniqueOptions(next, hardOptionPool),
        correctAnswer: next,
        explanation: copy.fromVerse(displayReference),
      });
      pushInto(properPool, {
        question: copy.prevWord.replace("{word}", next),
        options: uniqueOptions(current, hardOptionPool),
        correctAnswer: current,
        explanation: copy.fromVerse(displayReference),
      });
    }
  }

  const present = unique(blankWords).slice(0, youth ? 30 : 24);
  // Easy yes/no word checks — youth only
  if (youth) {
    const absent = GENERIC_WORDS.filter(
      (word) =>
        !present.some((item) => item.toLowerCase() === word.toLowerCase()),
    );
    for (const word of present) {
      pushInto(properPool, {
        question: copy.contains.replace("{word}", word),
        options: yesNoOptions(copy.yes, copy.no),
        correctAnswer: copy.yes,
        explanation: copy.fromVerse(displayReference),
      });
    }
    for (const word of absent) {
      pushInto(properPool, {
        question: copy.contains.replace("{word}", word),
        options: yesNoOptions(copy.yes, copy.no),
        correctAnswer: copy.no,
        explanation: copy.fromVerse(displayReference),
      });
    }
  }

  const day = getLiturgicalDay(input.date);
  const theme = localize(day.readingTheme, language);
  const season = localize(day.season, language);
  const title = localize(day.title, language);

  const youthThemeDistractors = [
    localize(
      {
        en: "God does not love us",
        fr: "Dieu ne nous aime pas",
        sw: "Mungu hatupendi",
      },
      language,
    ),
    localize(
      {
        en: "We should never pray",
        fr: "Nous ne devons jamais prier",
        sw: "Hatupaswi kamwe kuomba",
      },
      language,
    ),
    localize(
      {
        en: "Only money matters",
        fr: "Seul l’argent compte",
        sw: "Pesa pekee ndiyo muhimu",
      },
      language,
    ),
  ];

  const adultThemeDistractors = [
    localize(
      {
        en: "God only rewards the already righteous",
        fr: "Dieu ne récompense que les déjà justes",
        sw: "Mungu huwapa tuzo tu walio wanyofu tayari",
      },
      language,
    ),
    localize(
      {
        en: "The kingdom is only an earthly wage",
        fr: "Le Royaume n’est qu’un salaire terrestre",
        sw: "Ufalme ni mshahara wa kidunia tu",
      },
      language,
    ),
    localize(
      {
        en: "Faith needs no works of love",
        fr: "La foi n’a pas besoin d’œuvres d’amour",
        sw: "Imani haihitaji matendo ya upendo",
      },
      language,
    ),
    localize(
      {
        en: "Grace excuses us from conversion of heart",
        fr: "La grâce nous dispense de la conversion du cœur",
        sw: "Neema inatuondolea wajibu wa kuzunguka moyo",
      },
      language,
    ),
  ];

  pushInto(properPool, {
    question: copy.theme,
    options: uniqueOptions(
      theme,
      youth ? youthThemeDistractors : adultThemeDistractors,
    ),
    correctAnswer: theme,
    explanation: copy.themeExplain(theme, displayReference),
  });

  if (!youth) {
    pushInto(properPool, {
      question: copy.meaning,
      options: uniqueOptions(theme, adultThemeDistractors),
      correctAnswer: theme,
      explanation: copy.themeExplain(theme, displayReference),
    });
  }

  // Season is straightforward — keep for youth; adults get it once among harder liturgical items
  if (youth) {
    pushInto(properPool, {
      question: copy.season,
      options: uniqueOptions(season, [
        localize({ en: "Advent", fr: "Avent", sw: "Majilio" }, language),
        localize({ en: "Lent", fr: "Carême", sw: "Kwaresima" }, language),
        localize(
          { en: "Easter Time", fr: "Temps pascal", sw: "Kipindi cha Pasaka" },
          language,
        ),
        localize(
          {
            en: "Ordinary Time",
            fr: "Temps ordinaire",
            sw: "Kipindi cha Kawaida",
          },
          language,
        ),
        localize(
          {
            en: "Christmas Time",
            fr: "Temps de Noël",
            sw: "Kipindi cha Krismasi",
          },
          language,
        ),
      ]),
      correctAnswer: season,
      explanation: copy.fromVerse(displayReference),
    });
  }

  if (!youth) {
    pushInto(properPool, {
      question: copy.season,
      options: uniqueOptions(season, [
        localize({ en: "Advent", fr: "Avent", sw: "Majilio" }, language),
        localize({ en: "Lent", fr: "Carême", sw: "Kwaresima" }, language),
        localize(
          { en: "Easter Time", fr: "Temps pascal", sw: "Kipindi cha Pasaka" },
          language,
        ),
        localize(
          {
            en: "Ordinary Time",
            fr: "Temps ordinaire",
            sw: "Kipindi cha Kawaida",
          },
          language,
        ),
        localize(
          {
            en: "Christmas Time",
            fr: "Temps de Noël",
            sw: "Kipindi cha Krismasi",
          },
          language,
        ),
      ]),
      correctAnswer: season,
      explanation: copy.fromVerse(displayReference),
    });

    pushInto(properPool, {
      question: copy.title,
      options: uniqueOptions(title, hardLiturgicalTitleDistractors(language)),
      correctAnswer: title,
      explanation: copy.fromVerse(displayReference),
    });

    pushInto(properPool, {
      question: copy.cycle,
      options: uniqueOptions(day.sundayCycle, ["A", "B", "C"]),
      correctAnswer: day.sundayCycle,
      explanation: copy.fromVerse(displayReference),
    });
  }

  const gospelFigures = unique([
    book ?? (language === Language.FR ? "Jésus" : language === Language.SW ? "Yesu" : "Jesus"),
    language === Language.FR ? "Jésus" : language === Language.SW ? "Yesu" : "Jesus",
    language === Language.FR ? "Pierre" : language === Language.SW ? "Petro" : "Peter",
    language === Language.FR ? "Jean" : language === Language.SW ? "Yohana" : "John",
    language === Language.FR ? "Marie" : language === Language.SW ? "Maria" : "Mary",
  ]);
  // Easy "who speaks" — youth only
  if (youth) {
    pushInto(properPool, {
      question: copy.whoSpeaks,
      options: uniqueOptions(gospelFigures[0], gospelFigures),
      correctAnswer: gospelFigures[0],
      explanation: copy.fromVerse(displayReference),
    });
  }

  // Expand proper pool so we can fill 4 per group.
  let filler = 0;
  while (properPool.length < QUIZ_MIN_QUESTIONS && blankWords.length > 0 && filler < 400) {
    if (youth) {
      const variant = present[filler % Math.max(present.length, 1)] ?? blankWords[0];
      pushInto(properPool, {
        question: `${copy.contains.replace("{word}", variant)} (${filler + 1})`,
        options: yesNoOptions(copy.yes, copy.no),
        correctAnswer: present.some(
          (item) => item.toLowerCase() === variant.toLowerCase(),
        )
          ? copy.yes
          : copy.no,
        explanation: copy.fromVerse(displayReference),
      });
    } else if (rawTokens.length > 1) {
      const idx = filler % Math.max(rawTokens.length - 1, 1);
      const current = strip(rawTokens[idx]);
      const next = strip(rawTokens[idx + 1] ?? rawTokens[0]);
      if (current.length >= 4 && next.length >= 3) {
        if (filler % 3 === 0) {
          pushInto(properPool, {
            question: `${copy.prevWord.replace("{word}", next)} (${filler + 1})`,
            options: uniqueOptions(current, hardOptionPool),
            correctAnswer: current,
            explanation: copy.fromVerse(displayReference),
          });
        } else if (filler % 3 === 1) {
          pushInto(properPool, {
            question: `${copy.nextWord.replace("{word}", current)} (${filler + 1})`,
            options: uniqueOptions(next, hardOptionPool),
            correctAnswer: next,
            explanation: copy.fromVerse(displayReference),
          });
        } else {
          pushInto(properPool, {
            question: `${copy.meaning} (${filler + 1})`,
            options: uniqueOptions(theme, adultThemeDistractors),
            correctAnswer: theme,
            explanation: copy.themeExplain(theme, displayReference),
          });
        }
      }
    }
    filler += 1;
  }

  // Ensure enough complete prompts (one per group).
  let completeFiller = 0;
  while (
    completePool.length < Math.ceil(QUIZ_MIN_QUESTIONS / QUIZ_CHECKPOINT_EVERY) &&
    blankWords.length > 0 &&
    completeFiller < 80
  ) {
    const word = blankWords[completeFiller % blankWords.length];
    const blanked =
      blankFirst(input.text, word) ?? `… ______ … (${word})`;
    pushInto(completePool, {
      question: `${copy.complete.replace("{blank}", clip(blanked, youth ? 120 : 90))} (${completeFiller + 1})`,
      options: uniqueOptions(
        word,
        youth ? [...blankWords, ...GENERIC_WORDS] : hardOptionPool,
      ),
      correctAnswer: word,
      explanation: copy.fromVerse(displayReference),
    });
    completeFiller += 1;
  }

  return interleaveByCheckpoint(properPool, completePool).slice(
    0,
    QUIZ_MIN_QUESTIONS,
  );
}

/**
 * Build groups of 5: four proper questions, then one fill-blank.
 */
function interleaveByCheckpoint(
  proper: GeneratedQuestion[],
  complete: GeneratedQuestion[],
): GeneratedQuestion[] {
  const out: GeneratedQuestion[] = [];
  const properNeeded = QUIZ_CHECKPOINT_EVERY - 1;
  let properIndex = 0;
  let completeIndex = 0;

  while (out.length < QUIZ_MIN_QUESTIONS) {
    for (let i = 0; i < properNeeded && out.length < QUIZ_MIN_QUESTIONS; i += 1) {
      const row = proper[properIndex % Math.max(proper.length, 1)];
      if (!row) {
        break;
      }
      out.push({
        ...row,
        question:
          properIndex >= proper.length
            ? `${row.question} · ${properIndex + 1}`
            : row.question,
      });
      properIndex += 1;
    }

    if (out.length >= QUIZ_MIN_QUESTIONS) {
      break;
    }

    const blank = complete[completeIndex % Math.max(complete.length, 1)];
    if (blank) {
      out.push({
        ...blank,
        question:
          completeIndex >= complete.length
            ? `${blank.question} · ${completeIndex + 1}`
            : blank.question,
      });
      completeIndex += 1;
    } else if (proper.length) {
      // Fallback: never leave a hole if complete pool is empty.
      const row = proper[properIndex % proper.length];
      out.push(row);
      properIndex += 1;
    } else {
      break;
    }
  }

  return out;
}

function contentWords(text: string): string[] {
  return text
    .replace(/[“”"«»]/g, "")
    .split(/\s+/)
    .map(strip)
    .filter((word) => word.length >= 4 && !STOP_WORDS.has(word.toLowerCase()));
}

function strip(word: string): string {
  return word.replace(/[^A-Za-zÀ-ÿ0-9'-]/g, "");
}

function blankFirst(text: string, word: string): string | null {
  const pattern = new RegExp(`\\b${escapeRegExp(word)}\\b`);
  if (!pattern.test(text)) {
    return null;
  }
  return clip(text.replace(pattern, "______"), 220);
}

function blankPhrase(text: string, phrase: string): string | null {
  const pattern = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, "i");
  if (!pattern.test(text)) {
    return null;
  }
  return clip(text.replace(pattern, "______"), 160);
}

function nearbyNumbers(value: string): string[] {
  const n = Number(value);
  if (!Number.isFinite(n)) return ["1", "3", "5", "8"];
  return unique(
    [n - 2, n - 1, n + 1, n + 2, n + 3, n + 5]
      .filter((item) => item > 0)
      .map(String),
  );
}

function hardLiturgicalTitleDistractors(language: Language): string[] {
  return [
    localize(
      {
        en: "Ash Wednesday",
        fr: "Mercredi des Cendres",
        sw: "Jumatano ya Majivu",
      },
      language,
    ),
    localize(
      {
        en: "Friday of the Passion of the Lord (Good Friday)",
        fr: "Vendredi saint de la Passion du Seigneur",
        sw: "Ijumaa Kuu ya Mateso ya Bwana",
      },
      language,
    ),
    localize(
      {
        en: "The Nativity of the Lord (Christmas)",
        fr: "Nativité du Seigneur (Noël)",
        sw: "Kuzaliwa kwa Bwana (Krismasi)",
      },
      language,
    ),
    localize(
      {
        en: "Thursday of the Lord’s Supper",
        fr: "Jeudi saint de la Cène du Seigneur",
        sw: "Alhamisi Kuu ya Karamu ya Bwana",
      },
      language,
    ),
    localize(
      {
        en: "Saturday of the 2nd Week in Ordinary Time",
        fr: "Samedi de la 2e semaine du Temps ordinaire",
        sw: "Jumamosi ya Wiki ya 2 ya Kipindi cha Kawaida",
      },
      language,
    ),
  ];
}

function clip(value: string, max: number): string {
  const compact = value.replace(/\s+/g, " ").trim();
  return compact.length <= max ? compact : `${compact.slice(0, max - 1)}…`;
}

function extractBook(reference: string): string | null {
  const match = reference.match(/^(\d?\s?[A-Za-z]+)/);
  return match ? match[1].trim() : null;
}

function extractChapter(reference: string): string | null {
  const match = reference.match(/(\d+)\s*:/);
  return match ? match[1] : null;
}

function extractVerseStart(reference: string): string | null {
  const match = reference.match(/:(\d+)/);
  return match ? match[1] : null;
}

function yesNoOptions(yes: string, no: string): string[] {
  return uniqueOptions(yes, [no, yes, no]);
}

function uniqueOptions(correct: string, pool: string[]): string[] {
  return ensureCorrectOption(
    shuffle([correct, ...pool.filter((item) => item !== correct)]).slice(0, 4),
    correct,
  );
}

function ensureCorrectOption(options: string[], correct: string): string[] {
  const next = unique(options);
  if (!next.includes(correct)) {
    next[next.length - 1] = correct;
  }
  while (next.length < 4) {
    next.push(`${next.length + 1}`);
  }
  return shuffle(next).slice(0, 4);
}

function unique(values: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const value of values.filter(Boolean)) {
    const key = value.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(value);
  }
  return out;
}

function shuffle<T>(values: T[]): T[] {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.abs(hash(String(copy[i]) + i)) % (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hash(value: string): number {
  return value.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
