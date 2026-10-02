import { BibleVersion } from "./bible-version.model";
import { TriviaQuestion } from "./trivia-question.model";
import { User } from "./user.model";
import { UserScore } from "./user-score.model";
import { Verse } from "./verse.model";
import { VerseBookmark } from "./verse-bookmark.model";
import { VerseQuestion } from "./verse-question.model";

// Order matters for association resolution: parents before children.
export const models = [
  User,
  BibleVersion,
  Verse,
  VerseQuestion,
  VerseBookmark,
  TriviaQuestion,
  UserScore,
];

export {
  BibleVersion,
  TriviaQuestion,
  User,
  UserScore,
  Verse,
  VerseBookmark,
  VerseQuestion,
};
