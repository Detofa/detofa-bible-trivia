import { Language } from '../language';
import { LocalizedText } from '../calendar/liturgical-calendar';

export interface WeekVerseForPrompt {
  date: string;
  liturgicalTitle: string;
  readingTheme: string;
  reference: string;
  text: string;
  language: Language;
}

export interface TriviaPromptPayload {
  language: Language;
  weekStartDate: string;
  weekEndDate: string;
  system: string;
  user: string;
  expectedSchema: Record<string, unknown>;
}

const LANGUAGE_NAME: Record<Language, string> = {
  [Language.EN]: 'English',
  [Language.FR]: 'French',
  [Language.SW]: 'Swahili',
};

export function buildTriviaGenerationPrompt(
  verses: WeekVerseForPrompt[],
  weekStartDate: string,
  weekEndDate: string,
  language: Language,
): TriviaPromptPayload {
  const verseBlock = verses
    .map(
      (verse, index) =>
        `${index + 1}. ${verse.date} — ${verse.liturgicalTitle}
   Theme: ${verse.readingTheme}
   ${verse.reference}: "${verse.text}"`,
    )
    .join('\n\n');

  const system = [
    'You are a Catholic theologian and catechist writing weekly Bible trivia for the Detofa app.',
    'Stay faithful to Scripture, the Catechism of the Catholic Church, and the Roman liturgical calendar.',
    'Questions must be pastoral, precise, and never polemical or anti-ecumenical.',
    `Write every field in ${LANGUAGE_NAME[language]}.`,
  ].join(' ');

  const user = `Compile these 7 daily verses from the Catholic calendar (week ${weekStartDate} to ${weekEndDate}) into 5 multiple-choice trivia questions.

${verseBlock}

Requirements:
- Exactly 4 options per question.
- Test moral teaching, theological themes (Christology, soteriology, Marian devotion, discipleship), liturgical awareness, and scriptural literacy.
- One clearly correct answer grounded in the week's readings.
- Provide a short theological or historical explanation (2-3 sentences).
- Avoid trick questions and denominational scoring of other Christians.
- Return JSON only.`;

  return {
    language,
    weekStartDate,
    weekEndDate,
    system,
    user,
    expectedSchema: {
      questions: [
        {
          question: 'string',
          options: ['string', 'string', 'string', 'string'],
          correctAnswer: 'string',
          explanation: 'string',
          language,
          weekStartDate,
          weekEndDate,
        },
      ],
    },
  };
}

export function describeWeekThemes(
  themes: LocalizedText[],
  language: Language,
): string {
  return themes.map((theme) => theme[language] ?? theme.en).join('; ');
}
