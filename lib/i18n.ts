import type { Language } from "./types";

type Messages = {
  appTitle: string;
  verseOfTheDay: string;
  pickVerseDate: string;
  weeklyTriviaTitle: string;
  weeklyTriviaSubtitle: string;
  startChallenge: string;
  dailyTriviaTitle: string;
  dailyTriviaSubtitle: string;
  startDailyQuiz: string;
  bibleTriviaTitle: string;
  bibleTriviaSubtitle: string;
  startBibleTrivia: string;
  chooseAgeTitle: string;
  chooseAgeSubtitle: string;
  ageUnder10: string;
  ageOver10: string;
  language: string;
  bibleVersion: string;
  settings: string;
  privacyPolicy: string;
  listen: string;
  stopListening: string;
  relatedVerses: string;
  relatedVersesSubtitle: string;
  relatedLoading: string;
  relatedEmpty: string;
  relatedHide: string;
  audioUnsupported: string;
  copy: string;
  share: string;
  bookmark: string;
  bookmarked: string;
  copiedToClipboard: string;
  bookmarkSaved: string;
  readMore: string;
  readLess: string;
  firstReading: string;
  secondReading: string;
  gospelReading: string;
  secondReadingUnavailable: string;
  next: string;
  seeResults: string;
  continueQuiz: string;
  checkpointTitle: string;
  quizResults: string;
  resultExcellent: string;
  resultGood: string;
  resultEncourage: string;
  backHome: string;
  replay: string;
  retry: string;
  loading: string;
  generatingQuiz: string;
  emptyVerse: string;
  emptyQuiz: string;
  errorGeneric: string;
  errorNetwork: string;
  explanation: string;
  english: string;
  french: string;
  swahili: string;
  questionCounter: (current: number, total: number) => string;
  checkpointRound: (current: number, total: number) => string;
  yourScore: (score: number, total: number) => string;
  overallScore: (score: number, total: number) => string;
  percentage: (value: number) => string;
};

export const translations: Record<Language, Messages> = {
  en: {
    appTitle: "Detofa Bible Trivia",
    verseOfTheDay: "Verse of the Day",
    pickVerseDate: "Choose a date",
    weeklyTriviaTitle: "Weekly Trivia Challenge",
    weeklyTriviaSubtitle:
      "100 questions on this week's readings. A score appears every 5 questions.",
    startChallenge: "Start Challenge",
    dailyTriviaTitle: "Today's Reading Quiz",
    dailyTriviaSubtitle:
      "100 questions on today's Scripture reading. A score appears every 5 questions.",
    startDailyQuiz: "Reflect on the reading",
    bibleTriviaTitle: "Bible Trivia",
    bibleTriviaSubtitle:
      "100 hard questions drawn at random from a 10,000+ general Bible bank — book order, chapters, people, and events across Scripture.",
    startBibleTrivia: "Play Bible Trivia",
    chooseAgeTitle: "Choose your age group",
    chooseAgeSubtitle:
      "Questions are written differently for younger and older players.",
    ageUnder10: "Under 10 years old",
    ageOver10: "10 years and older",
    language: "Language",
    bibleVersion: "Bible Version",
    settings: "Settings",
    privacyPolicy: "Privacy Policy",
    listen: "Listen",
    stopListening: "Stop",
    relatedVerses: "Related verses",
    relatedVersesSubtitle:
      "Scripture that speaks about the same mystery, so you can grasp the context.",
    relatedLoading: "Loading related Scripture…",
    relatedEmpty: "No related verses could be loaded right now.",
    relatedHide: "Hide related verses",
    audioUnsupported: "Audio reading is not supported in this browser.",
    copy: "Copy",
    share: "Share",
    bookmark: "Save",
    bookmarked: "Saved",
    copiedToClipboard: "Verse copied to clipboard",
    bookmarkSaved: "Verse saved",
    readMore: "Read more",
    readLess: "Read less",
    firstReading: "First Reading",
    secondReading: "Second Reading",
    gospelReading: "Gospel",
    secondReadingUnavailable: "No Second Reading is prescribed for this day.",
    next: "Next",
    seeResults: "See results",
    continueQuiz: "Continue",
    checkpointTitle: "Checkpoint",
    quizResults: "Quiz Results",
    resultExcellent: "Excellent! You know the Word well.",
    resultGood: "Well done. Keep reading Scripture.",
    resultEncourage: "Keep going — every question is a chance to learn.",
    backHome: "Back to Home",
    replay: "Play again",
    retry: "Try again",
    loading: "Loading…",
    generatingQuiz:
      "Preparing 100 questions. The first time can take a little longer.",
    emptyVerse: "No verse is available for today.",
    emptyQuiz: "No trivia questions are available this week.",
    errorGeneric: "Something went wrong. Please try again.",
    errorNetwork: "Unable to reach the server. Check your connection.",
    explanation: "Explanation",
    english: "English",
    french: "French",
    swahili: "Swahili",
    questionCounter: (current, total) => `Question ${current} of ${total}`,
    checkpointRound: (current, total) => `Round ${current} of ${total}`,
    yourScore: (score, total) => `You scored ${score} of ${total}`,
    overallScore: (score, total) => `Overall: ${score} of ${total}`,
    percentage: (value) => `${value}%`,
  },
  fr: {
    appTitle: "Detofa Bible Trivia",
    verseOfTheDay: "Verset du jour",
    pickVerseDate: "Choisir une date",
    weeklyTriviaTitle: "Défi trivia de la semaine",
    weeklyTriviaSubtitle:
      "100 questions sur les lectures de la semaine. Un score s'affiche toutes les 5 questions.",
    startChallenge: "Commencer le défi",
    dailyTriviaTitle: "Quiz de la lecture du jour",
    dailyTriviaSubtitle:
      "100 questions sur la lecture du jour. Un score s'affiche toutes les 5 questions.",
    startDailyQuiz: "Méditer la lecture",
    bibleTriviaTitle: "Trivia biblique",
    bibleTriviaSubtitle:
      "100 questions difficiles tirées au hasard d’une banque générale de plus de 10 000 items bibliques — ordre des livres, chapitres, personnages et événements.",
    startBibleTrivia: "Jouer au trivia biblique",
    chooseAgeTitle: "Choisissez votre tranche d’âge",
    chooseAgeSubtitle:
      "Les questions sont adaptées aux plus jeunes et aux plus âgés.",
    ageUnder10: "Moins de 10 ans",
    ageOver10: "10 ans et plus",
    language: "Langue",
    bibleVersion: "Version biblique",
    settings: "Paramètres",
    privacyPolicy: "Politique de confidentialité",
    listen: "Écouter",
    stopListening: "Arrêter",
    relatedVerses: "Versets liés",
    relatedVersesSubtitle:
      "Écritures qui parlent du même mystère, pour mieux comprendre le contexte.",
    relatedLoading: "Chargement des Écritures liées…",
    relatedEmpty: "Aucun verset lié n’a pu être chargé pour le moment.",
    relatedHide: "Masquer les versets liés",
    audioUnsupported: "La lecture audio n’est pas prise en charge par ce navigateur.",
    copy: "Copier",
    share: "Partager",
    bookmark: "Enregistrer",
    bookmarked: "Enregistré",
    copiedToClipboard: "Verset copié dans le presse-papiers",
    bookmarkSaved: "Verset enregistré",
    readMore: "Lire la suite",
    readLess: "Réduire",
    firstReading: "Première lecture",
    secondReading: "Deuxième lecture",
    gospelReading: "Évangile",
    secondReadingUnavailable: "Aucune deuxième lecture n’est prévue ce jour.",
    next: "Suivant",
    seeResults: "Voir les résultats",
    continueQuiz: "Continuer",
    checkpointTitle: "Bilan",
    quizResults: "Résultats",
    resultExcellent: "Excellent ! Vous connaissez bien la Parole.",
    resultGood: "Bien joué. Continuez à lire les Écritures.",
    resultEncourage:
      "Continuez — chaque question est une occasion d'apprendre.",
    backHome: "Retour à l'accueil",
    replay: "Rejouer",
    retry: "Réessayer",
    loading: "Chargement…",
    generatingQuiz:
      "Préparation de 100 questions. La première fois peut être plus longue.",
    emptyVerse: "Aucun verset n'est disponible aujourd'hui.",
    emptyQuiz: "Aucune question de trivia n'est disponible cette semaine.",
    errorGeneric: "Une erreur s'est produite. Veuillez réessayer.",
    errorNetwork: "Impossible de joindre le serveur. Vérifiez votre connexion.",
    explanation: "Explication",
    english: "Anglais",
    french: "Français",
    swahili: "Swahili",
    questionCounter: (current, total) => `Question ${current} sur ${total}`,
    checkpointRound: (current, total) => `Série ${current} sur ${total}`,
    yourScore: (score, total) => `Vous avez obtenu ${score} sur ${total}`,
    overallScore: (score, total) => `Au total : ${score} sur ${total}`,
    percentage: (value) => `${value} %`,
  },
  sw: {
    appTitle: "Detofa Bible Trivia",
    verseOfTheDay: "Aya ya Leo",
    pickVerseDate: "Chagua tarehe",
    weeklyTriviaTitle: "Changamoto ya Trivia ya Wiki",
    weeklyTriviaSubtitle:
      "Maswali 100 ya masomo ya wiki. Alama huonyeshwa baada ya kila maswali 5.",
    startChallenge: "Anza Changamoto",
    dailyTriviaTitle: "Jaribio la Somo la Leo",
    dailyTriviaSubtitle:
      "Maswali 100 kuhusu somo la leo. Alama huonyeshwa baada ya kila maswali 5.",
    startDailyQuiz: "Tafakari somo",
    bibleTriviaTitle: "Trivia ya Biblia",
    bibleTriviaSubtitle:
      "Maswali 100 magumu yaliyochaguliwa nasibu kutoka benki ya Biblia ya jumla ya zaidi ya 10,000 — mpangilio wa vitabu, sura, watu, na matukio.",
    startBibleTrivia: "Cheza Trivia ya Biblia",
    chooseAgeTitle: "Chagua kundi la umri",
    chooseAgeSubtitle:
      "Maswali yameandikwa tofauti kwa vijana na wakubwa.",
    ageUnder10: "Chini ya miaka 10",
    ageOver10: "Miaka 10 na kuendelea",
    language: "Lugha",
    bibleVersion: "Toleo la Biblia",
    settings: "Mipangilio",
    privacyPolicy: "Sera ya Faragha",
    listen: "Sikiliza",
    stopListening: "Simamisha",
    relatedVerses: "Aya zinazohusiana",
    relatedVersesSubtitle:
      "Maandiko yanayozungumza fumbo lile lile, ili uelewe muktadha vizuri.",
    relatedLoading: "Inapakia Maandiko yanayohusiana…",
    relatedEmpty: "Hakuna aya zinazohusiana zilizopatikana sasa.",
    relatedHide: "Ficha aya zinazohusiana",
    audioUnsupported: "Kusoma kwa sauti hakutumiki kwenye kivinjari hiki.",
    copy: "Nakili",
    share: "Shiriki",
    bookmark: "Hifadhi",
    bookmarked: "Imehifadhiwa",
    copiedToClipboard: "Aya imenakiliwa",
    bookmarkSaved: "Aya imehifadhiwa",
    readMore: "Soma zaidi",
    readLess: "Funga",
    firstReading: "Somo la Kwanza",
    secondReading: "Somo la Pili",
    gospelReading: "Injili",
    secondReadingUnavailable: "Hakuna somo la pili lililopangwa kwa siku hii.",
    next: "Ifuatayo",
    seeResults: "Ona matokeo",
    continueQuiz: "Endelea",
    checkpointTitle: "Kituo",
    quizResults: "Matokeo",
    resultExcellent: "Vizuri sana! Unaijua Neno vizuri.",
    resultGood: "Hongera. Endelea kusoma Maandiko.",
    resultEncourage: "Endelea — kila swali ni nafasi ya kujifunza.",
    backHome: "Rudi Nyumbani",
    replay: "Cheza tena",
    retry: "Jaribu tena",
    loading: "Inapakia…",
    generatingQuiz:
      "Inaandaa maswali 100. Mara ya kwanza inaweza kuchukua muda.",
    emptyVerse: "Hakuna aya inayopatikana leo.",
    emptyQuiz: "Hakuna maswali ya trivia wiki hii.",
    errorGeneric: "Kuna tatizo. Tafadhali jaribu tena.",
    errorNetwork: "Imeshindwa kufikia seva. Angalia muunganisho wako.",
    explanation: "Maelezo",
    english: "Kiingereza",
    french: "Kifaransa",
    swahili: "Kiswahili",
    questionCounter: (current, total) => `Swali ${current} kati ya ${total}`,
    checkpointRound: (current, total) =>
      `Mzunguko ${current} kati ya ${total}`,
    yourScore: (score, total) => `Umepata ${score} kati ya ${total}`,
    overallScore: (score, total) => `Jumla: ${score} kati ya ${total}`,
    percentage: (value) => `${value}%`,
  },
};

export function t(language: Language): Messages {
  return translations[language] ?? translations.en;
}
