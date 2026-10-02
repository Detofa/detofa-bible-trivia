import { addDays, isValidDateOnly } from '../date';

export type SundayCycle = 'A' | 'B' | 'C';
export type SeasonKey =
  | 'advent'
  | 'christmas'
  | 'lent'
  | 'triduum'
  | 'easter'
  | 'ordinary';

export interface YearAnchors {
  civilYear: number;
  liturgicalYear: number;
  sundayCycle: SundayCycle;
  season: SeasonKey;
  easter: string;
  ashWednesday: string;
  firstSundayOfLent: string;
  palmSunday: string;
  holyThursday: string;
  goodFriday: string;
  holySaturday: string;
  ascension: string;
  pentecost: string;
  trinitySunday: string;
  corpusChristi: string;
  sacredHeart: string;
  advent: string;
  previousAdvent: string;
  christTheKing: string;
  christmas: string;
  holyFamily: string;
  epiphany: string;
  baptism: string;
  maryMotherOfGod: string;
}

export function parseDateOnly(dateOnly: string): {
  y: number;
  m: number;
  d: number;
  dow: number;
} {
  const [y, m, d] = dateOnly.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return { y, m, d, dow: date.getDay() };
}

export function padDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function diffDays(later: string, earlier: string): number {
  const a = parseDateOnly(later);
  const b = parseDateOnly(earlier);
  const ms =
    new Date(a.y, a.m - 1, a.d).getTime() -
    new Date(b.y, b.m - 1, b.d).getTime();
  return Math.round(ms / 86_400_000);
}

export function lastSunday(date: string): string {
  const { dow } = parseDateOnly(date);
  return addDays(date, -dow);
}

/** Gregorian computus (Meeus/Jones/Butcher). */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return padDate(year, month, day);
}

/** Sunday on or after 27 November (between 27 Nov and 3 Dec). */
export function firstSundayOfAdvent(adventCivilYear: number): string {
  const nov27 = padDate(adventCivilYear, 11, 27);
  const { dow } = parseDateOnly(nov27);
  return addDays(nov27, (7 - dow) % 7);
}

export function sundayCycleForYear(liturgicalYear: number): SundayCycle {
  // 2025=C, 2026=A, 2027=B (year of Ordinary Time / Christmas).
  switch (liturgicalYear % 3) {
    case 1:
      return 'A';
    case 2:
      return 'B';
    default:
      return 'C';
  }
}

export function liturgicalYearOf(date: string): number {
  const { y } = parseDateOnly(date);
  return date >= firstSundayOfAdvent(y) ? y + 1 : y;
}

export function holyFamilyDate(christmasYear: number): string {
  const christmas = padDate(christmasYear, 12, 25);
  const { dow } = parseDateOnly(christmas);
  if (dow === 0) {
    return padDate(christmasYear, 12, 30);
  }
  return addDays(christmas, 7 - dow);
}

export function baptismOfTheLord(year: number): string {
  const epiphany = padDate(year, 1, 6);
  const { dow } = parseDateOnly(epiphany);
  if (dow === 0) {
    return addDays(epiphany, 7);
  }
  return addDays(epiphany, 7 - dow);
}

/** St Joseph (19 Mar) transferred off Sunday and out of Holy Week. */
export function observedSaintJoseph(year: number): string {
  const easter = easterSunday(year);
  const palmSunday = addDays(easter, -7);
  const octaveEnd = addDays(easter, 7);
  let date = padDate(year, 3, 19);
  if (date >= palmSunday && date <= octaveEnd) {
    return addDays(palmSunday, -1);
  }
  if (parseDateOnly(date).dow === 0) {
    return addDays(date, 1);
  }
  return date;
}

/** Annunciation transferred off Sunday and out of Holy Week / Easter Octave. */
export function observedAnnunciation(year: number): string {
  const easter = easterSunday(year);
  const palmSunday = addDays(easter, -7);
  const octaveEnd = addDays(easter, 7);
  let date = padDate(year, 3, 25);
  if (date >= palmSunday && date <= octaveEnd) {
    return addDays(octaveEnd, 1);
  }
  if (parseDateOnly(date).dow === 0) {
    return addDays(date, 1);
  }
  return date;
}

/** Immaculate Conception yields to a Sunday of Advent. */
export function observedImmaculateConception(year: number): string {
  const date = padDate(year, 12, 8);
  if (parseDateOnly(date).dow === 0) {
    return addDays(date, 1);
  }
  return date;
}

export function resolveSeason(date: string): SeasonKey {
  const { y } = parseDateOnly(date);
  const easter = easterSunday(y);
  const ashWednesday = addDays(easter, -46);
  const holyThursday = addDays(easter, -3);
  const pentecost = addDays(easter, 49);
  const baptism = baptismOfTheLord(y);
  const advent = firstSundayOfAdvent(y);
  const christmas = padDate(y, 12, 25);

  if (date >= holyThursday && date < easter) {
    return 'triduum';
  }
  if (date >= easter && date <= pentecost) {
    return 'easter';
  }
  if (date >= ashWednesday && date < holyThursday) {
    return 'lent';
  }
  if (date >= `${y}-01-01` && date <= baptism) {
    return 'christmas';
  }
  if (date >= advent && date < christmas) {
    return 'advent';
  }
  if (date >= christmas) {
    return 'christmas';
  }
  return 'ordinary';
}

/**
 * Ordinary Time week number (1–34), or null outside OT.
 * Weekdays take the number of the Sunday that opened the week.
 */
export function ordinaryTimeWeek(date: string): number | null {
  if (resolveSeason(date) !== 'ordinary') {
    return null;
  }
  const { y } = parseDateOnly(date);
  const easter = easterSunday(y);
  const ashWednesday = addDays(easter, -46);
  const pentecost = addDays(easter, 49);
  const baptism = baptismOfTheLord(y);
  const advent = firstSundayOfAdvent(y);
  const christTheKing = addDays(advent, -7);

  if (date > baptism && date < ashWednesday) {
    const sunday = lastSunday(date);
    if (sunday <= baptism) {
      return 1;
    }
    return 1 + diffDays(sunday, baptism) / 7;
  }

  if (date > pentecost && date < advent) {
    const sunday = lastSunday(date);
    return 34 - diffDays(christTheKing, sunday) / 7;
  }

  return null;
}

export function lentSundayNumber(date: string): number | null {
  const { y, dow } = parseDateOnly(date);
  if (dow !== 0) {
    return null;
  }
  const first = addDays(easterSunday(y), -42);
  const palm = addDays(easterSunday(y), -7);
  if (date < first || date > palm) {
    return null;
  }
  return 1 + diffDays(date, first) / 7;
}

export function lentWeekNumber(date: string): number | null {
  if (resolveSeason(date) !== 'lent') {
    return null;
  }
  const { y } = parseDateOnly(date);
  const firstSunday = addDays(easterSunday(y), -42);
  if (date < firstSunday) {
    return 0;
  }
  return 1 + diffDays(lastSunday(date), firstSunday) / 7;
}

export function adventSundayNumber(date: string): number | null {
  const { y, dow } = parseDateOnly(date);
  if (dow !== 0) {
    return null;
  }
  const advent = firstSundayOfAdvent(y);
  if (date < advent || date >= padDate(y, 12, 25)) {
    return null;
  }
  return 1 + diffDays(date, advent) / 7;
}

export function adventWeekNumber(date: string): number | null {
  if (resolveSeason(date) !== 'advent') {
    return null;
  }
  const { y } = parseDateOnly(date);
  const advent = firstSundayOfAdvent(y);
  return 1 + diffDays(lastSunday(date), advent) / 7;
}

export function easterSundayNumber(date: string): number | null {
  const { y, dow } = parseDateOnly(date);
  if (dow !== 0) {
    return null;
  }
  const easter = easterSunday(y);
  const pentecost = addDays(easter, 49);
  if (date < easter || date > pentecost) {
    return null;
  }
  return 1 + diffDays(date, easter) / 7;
}

export function easterWeekNumber(date: string): number | null {
  if (resolveSeason(date) !== 'easter') {
    return null;
  }
  const { y } = parseDateOnly(date);
  const easter = easterSunday(y);
  return 1 + diffDays(lastSunday(date), easter) / 7;
}

export function getYearAnchors(date: string): YearAnchors {
  if (!isValidDateOnly(date)) {
    throw new Error(`Invalid liturgical date ${date}`);
  }
  const { y } = parseDateOnly(date);
  const liturgicalYear = liturgicalYearOf(date);
  const easter = easterSunday(y);
  const advent = firstSundayOfAdvent(y);
  const previousAdvent = firstSundayOfAdvent(y - 1);
  return {
    civilYear: y,
    liturgicalYear,
    sundayCycle: sundayCycleForYear(liturgicalYear),
    season: resolveSeason(date),
    easter,
    ashWednesday: addDays(easter, -46),
    firstSundayOfLent: addDays(easter, -42),
    palmSunday: addDays(easter, -7),
    holyThursday: addDays(easter, -3),
    goodFriday: addDays(easter, -2),
    holySaturday: addDays(easter, -1),
    ascension: addDays(easter, 39),
    pentecost: addDays(easter, 49),
    trinitySunday: addDays(easter, 56),
    corpusChristi: addDays(easter, 60),
    sacredHeart: addDays(easter, 68),
    advent,
    previousAdvent,
    christTheKing: addDays(advent, -7),
    christmas: padDate(y, 12, 25),
    holyFamily: holyFamilyDate(date <= padDate(y, 1, 13) ? y - 1 : y),
    epiphany: padDate(y, 1, 6),
    baptism: baptismOfTheLord(y),
    maryMotherOfGod: padDate(y, 1, 1),
  };
}
