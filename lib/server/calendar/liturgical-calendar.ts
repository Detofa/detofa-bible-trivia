import { Language } from '../language';
import { addDays, eachDateInRange, isValidDateOnly } from '../date';
import {
  ADVENT_SUNDAY_GOSPELS,
  ADVENT_WEEKDAY_GOSPELS,
  ASCENSION_GOSPELS,
  BAPTISM_GOSPELS,
  CHRISTMAS_WEEKDAY_BEFORE_EPIPHANY,
  CORPUS_CHRISTI_GOSPELS,
  EASTER_OCTAVE_WEEKDAYS,
  EASTER_SUNDAY_GOSPELS,
  EASTER_WEEKDAY_GOSPELS,
  HOLY_FAMILY_GOSPELS,
  HOLY_WEEK_GOSPELS,
  LATE_ADVENT_GOSPELS,
  LENT_SUNDAY_GOSPELS,
  LENT_WEEKDAY_GOSPELS,
  OT_SUNDAY_GOSPELS,
  OT_WEEKDAY_GOSPELS,
  PALM_PROCESSION_GOSPELS,
  SACRED_HEART_GOSPELS,
  TRINITY_GOSPELS,
  WEEKDAYS_AFTER_EPIPHANY,
  weekdayIndexMonday,
} from './lectionary';
import {
  LiturgicalDay,
  LocalizedText,
} from './liturgical-types';
import {
  YearAnchors,
  adventSundayNumber,
  adventWeekNumber,
  easterSundayNumber,
  easterWeekNumber,
  getYearAnchors,
  lentSundayNumber,
  lentWeekNumber,
  observedAnnunciation,
  observedImmaculateConception,
  observedSaintJoseph,
  ordinaryTimeWeek,
  parseDateOnly,
} from './liturgical-year';
import {
  DEFAULT_WEEKDAY_THEME,
  FIXED_OBSERVANCES,
  MEMORIAL_TITLES,
  ObservanceTemplate,
  SEASON_LABELS,
  WEEKDAY_NAMES,
  englishOrdinal,
  frenchOrdinal,
} from './observances';

export type { LiturgicalDay, LocalizedText } from './liturgical-types';

interface Celebration {
  rank: LiturgicalDay['rank'];
  precedence: number;
  title: LocalizedText;
  gospel: string;
  theme: LocalizedText;
}

export function localize(text: LocalizedText, language: Language): string {
  return text[language] ?? text.en;
}

export function getLiturgicalDay(date: string): LiturgicalDay {
  if (!isValidDateOnly(date)) {
    throw new Error(`Invalid liturgical date ${date}`);
  }

  const anchors = getYearAnchors(date);
  const weekday = seasonalWeekday(date, anchors);
  const candidates: Celebration[] = [
    weekday,
    ...fixedObservancesFor(date, anchors),
    ...movableObservancesFor(date, anchors),
    ...seasonalPrincipals(date, anchors, weekday.gospel),
  ].filter((item): item is Celebration => Boolean(item));

  candidates.sort((left, right) => left.precedence - right.precedence);
  const chosen = candidates[0] ?? weekday;

  return {
    date,
    rank: chosen.rank,
    title: chosen.title,
    season: SEASON_LABELS[anchors.season],
    readingTheme: chosen.theme,
    gospelReference: chosen.gospel,
    sundayCycle: anchors.sundayCycle,
  };
}

export function getLiturgicalRange(start: string, end: string): LiturgicalDay[] {
  return eachDateInRange(start, end).map((date) => getLiturgicalDay(date));
}

function seasonalPrincipals(
  date: string,
  anchors: YearAnchors,
  weekdayGospel: string,
): Celebration[] {
  const { dow } = parseDateOnly(date);
  const cycle = anchors.sundayCycle;
  const out: Celebration[] = [];

  if (date === anchors.ashWednesday) {
    out.push({
      rank: 'weekday',
      precedence: 20,
      title: loc(
        'Ash Wednesday',
        'Mercredi des Cendres',
        'Jumatano ya Majivu',
      ),
      gospel: 'Matthew 6:1-6',
      theme: loc(
        'Pray, fast, and give alms in secret',
        'Prie, jeûne et fais l’aumône en secret',
        'Sali, funga, na toa sadaka kwa siri',
      ),
    });
  }

  if (date === anchors.palmSunday) {
    out.push({
      rank: 'sunday',
      precedence: 20,
      title: loc(
        'Palm Sunday of the Passion of the Lord',
        'Dimanche des Rameaux et de la Passion du Seigneur',
        'Jumapili ya Matawi na Mateso ya Bwana',
      ),
      gospel: PALM_PROCESSION_GOSPELS[cycle],
      theme: loc(
        'Blessed is the king who comes in the name of the Lord',
        'Béni soit celui qui vient au nom du Seigneur',
        'Abarikiwe mfalme ajaye kwa jina la Bwana',
      ),
    });
  }

  if (date === anchors.holyThursday) {
    out.push({
      rank: 'solemnity',
      precedence: 10,
      title: loc(
        'Thursday of the Lord’s Supper',
        'Jeudi saint — Cène du Seigneur',
        'Alhamisi Kuu — Karamu ya Bwana',
      ),
      gospel: HOLY_WEEK_GOSPELS.thursday,
      theme: loc(
        'I have given you a model to follow: wash one another’s feet',
        'Je vous ai donné l’exemple : lavez-vous les pieds les uns les autres',
        'Nimewapa kielelezo: oaneni miguu',
      ),
    });
  }

  if (date === anchors.goodFriday) {
    out.push({
      rank: 'solemnity',
      precedence: 10,
      title: loc(
        'Friday of the Passion of the Lord',
        'Vendredi saint — Passion du Seigneur',
        'Ijumaa Kuu — Mateso ya Bwana',
      ),
      gospel: HOLY_WEEK_GOSPELS.friday,
      theme: loc(
        'At the Cross, Jesus gives us his Mother',
        'Au pied de la Croix, Jésus nous donne sa Mère',
        'Chini ya Msalaba Yesu anatupa Mama yake',
      ),
    });
  }

  if (date === anchors.holySaturday) {
    out.push({
      rank: 'solemnity',
      precedence: 10,
      title: loc(
        'Holy Saturday — The Easter Vigil',
        'Samedi saint — Veillée pascale',
        'Jumamosi Kuu — Kesha la Pasaka',
      ),
      gospel:
        cycle === 'B'
          ? 'Mark 16:1-8'
          : cycle === 'C'
            ? 'Luke 24:1-12'
            : HOLY_WEEK_GOSPELS.saturday,
      theme: loc(
        'He is not here; he has been raised',
        'Il n’est pas ici : il est ressuscité',
        'Hayo hayupo hapa; amefufuka',
      ),
    });
  }

  if (date === anchors.easter) {
    out.push({
      rank: 'solemnity',
      precedence: 10,
      title: loc(
        'Easter Sunday of the Resurrection of the Lord',
        'Dimanche de Pâques — Résurrection du Seigneur',
        'Jumapili ya Pasaka — Ufufuko wa Bwana',
      ),
      gospel: EASTER_SUNDAY_GOSPELS[cycle][1],
      theme: loc(
        'Christ is risen from the dead',
        'Le Christ est ressuscité d’entre les morts',
        'Kristo amefufuka kutoka kwa wafu',
      ),
    });
  }

  if (date === anchors.ascension) {
    out.push({
      rank: 'solemnity',
      precedence: 20,
      title: loc(
        'The Ascension of the Lord',
        'Ascension du Seigneur',
        'Kupaa mbinguni kwa Bwana',
      ),
      gospel: ASCENSION_GOSPELS[cycle],
      theme: loc(
        'Go and make disciples of all nations',
        'Allez, de toutes les nations faites des disciples',
        'Nendeni mkawafanye mataifa yote kuwa wanafunzi',
      ),
    });
  }

  if (date === anchors.pentecost) {
    out.push({
      rank: 'solemnity',
      precedence: 20,
      title: loc(
        'Pentecost Sunday',
        'Dimanche de la Pentecôte',
        'Jumapili ya Pentekoste',
      ),
      gospel: EASTER_SUNDAY_GOSPELS[cycle][8],
      theme: loc(
        'Receive the Holy Spirit',
        'Recevez l’Esprit Saint',
        'Pokeeni Roho Mtakatifu',
      ),
    });
  }

  if (date === anchors.trinitySunday) {
    out.push({
      rank: 'solemnity',
      precedence: 30,
      title: loc(
        'The Most Holy Trinity',
        'La Sainte Trinité',
        'Utatu Mtakatifu',
      ),
      gospel: TRINITY_GOSPELS[cycle],
      theme: loc(
        'Baptized in the name of the Father, and of the Son, and of the Holy Spirit',
        'Baptisés au nom du Père et du Fils et du Saint-Esprit',
        'Kubatizwa kwa jina la Baba na la Mwana na la Roho Mtakatifu',
      ),
    });
  }

  if (date === anchors.corpusChristi) {
    out.push({
      rank: 'solemnity',
      precedence: 30,
      title: loc(
        'The Most Holy Body and Blood of Christ',
        'Le Saint-Sacrement du Corps et du Sang du Christ',
        'Mwili na Damu Takatifu ya Kristo',
      ),
      gospel: CORPUS_CHRISTI_GOSPELS[cycle],
      theme: loc(
        'This is my body, given for you',
        'Ceci est mon corps, donné pour vous',
        'Huu ni mwili wangu, uliotolewa kwa ajili yenu',
      ),
    });
  }

  if (date === anchors.sacredHeart) {
    out.push({
      rank: 'solemnity',
      precedence: 30,
      title: loc(
        'The Most Sacred Heart of Jesus',
        'Sacré-Cœur de Jésus',
        'Moyo Mtakatifu wa Yesu',
      ),
      gospel: SACRED_HEART_GOSPELS[cycle],
      theme: loc(
        'Learn from me, for I am meek and humble of heart',
        'Mettez-vous à mon école, car je suis doux et humble de cœur',
        'Jifunzeni kwangu, kwa maana mimi ni mpole na mnyenyekevu wa moyo',
      ),
    });
  }

  if (date === anchors.christTheKing) {
    out.push({
      rank: 'solemnity',
      precedence: 30,
      title: loc(
        'Our Lord Jesus Christ, King of the Universe',
        'Le Christ Roi de l’univers',
        'Bwana Wetu Yesu Kristo, Mfalme wa Ulimwengu',
      ),
      gospel: OT_SUNDAY_GOSPELS[cycle][34],
      theme: loc(
        'The Son of Man will sit upon his glorious throne',
        'Le Fils de l’homme siégera sur son trône de gloire',
        'Mwana wa Adamu ataketi katika kiti chake cha utukufu',
      ),
    });
  }

  if (date === anchors.holyFamily) {
    out.push({
      rank: 'feast',
      precedence: 50,
      title: loc(
        'The Holy Family of Jesus, Mary and Joseph',
        'La Sainte Famille de Jésus, Marie et Joseph',
        'Familia Takatifu ya Yesu, Maria na Yosefu',
      ),
      gospel: HOLY_FAMILY_GOSPELS[cycle],
      theme: loc(
        'The child grew and became strong, filled with wisdom',
        'L’enfant grandissait et se fortifiait, plein de sagesse',
        'Mtoto alikua na kuwa hodari, amejaa hekima',
      ),
    });
  }

  if (date === anchors.baptism) {
    out.push({
      rank: 'feast',
      precedence: 50,
      title: loc(
        'The Baptism of the Lord',
        'Baptême du Seigneur',
        'Ubatizo wa Bwana',
      ),
      gospel: BAPTISM_GOSPELS[cycle],
      theme: loc(
        'This is my beloved Son, with whom I am well pleased',
        'Celui-ci est mon Fils bien-aimé, en qui j’ai mis tout mon amour',
        'Huyu ni Mwanangu mpendwa, nimependezwa naye',
      ),
    });
  }

  const adventN = adventSundayNumber(date);
  if (adventN) {
    out.push({
      rank: 'sunday',
      precedence: 20,
      title: sundayTitle('advent', adventN),
      gospel: ADVENT_SUNDAY_GOSPELS[cycle][adventN],
      theme: adventTheme(adventN),
    });
  }

  const lentN = lentSundayNumber(date);
  if (lentN && lentN <= 5) {
    out.push({
      rank: 'sunday',
      precedence: 20,
      title: sundayTitle('lent', lentN),
      gospel: LENT_SUNDAY_GOSPELS[cycle][lentN],
      theme: loc(
        'Repent and believe in the Gospel',
        'Convertissez-vous et croyez à l’Évangile',
        'Tubuni na kuiamini Injili',
      ),
    });
  }

  const easterN = easterSundayNumber(date);
  if (easterN && easterN >= 2 && easterN <= 7) {
    out.push({
      rank: 'sunday',
      precedence: 20,
      title:
        easterN === 2
          ? loc(
              'Second Sunday of Easter (Divine Mercy)',
              '2e dimanche de Pâques (Divine Miséricorde)',
              'Jumapili ya 2 ya Pasaka (Huruma ya Mungu)',
            )
          : sundayTitle('easter', easterN),
      gospel: EASTER_SUNDAY_GOSPELS[cycle][easterN],
      theme: loc(
        'Peace be with you: the risen Lord is among us',
        'La paix soit avec vous : le Seigneur ressuscité est au milieu de nous',
        'Amani iwe nanyi: Bwana aliyefufuka yuko kati yetu',
      ),
    });
  }

  if (dow === 0 && anchors.season === 'ordinary') {
    const week = ordinaryTimeWeek(date);
    if (week && week >= 2 && week <= 33) {
      out.push({
        rank: 'sunday',
        precedence: 60,
        title: sundayTitle('ordinary', week),
        gospel: OT_SUNDAY_GOSPELS[cycle][week],
        theme: loc(
          'Live the Gospel of this Sunday in Ordinary Time',
          'Vivre l’Évangile de ce dimanche du Temps ordinaire',
          'Ishi Injili ya Jumapili hii ya Kipindi cha Kawaida',
        ),
      });
    }
  }

  if (
    date > anchors.easter &&
    date < addDays(anchors.easter, 7) &&
    dow !== 0
  ) {
    out.push({
      rank: 'weekday',
      precedence: 20,
      title: weekdayTitle(dow, 'easter-octave', 1),
      gospel: weekdayGospel,
      theme: loc(
        'This is the day the Lord has made',
        'Voici le jour que fit le Seigneur',
        'Hii ndiyo siku aliyoifanya Bwana',
      ),
    });
  }

  return out;
}

function movableObservancesFor(
  date: string,
  anchors: YearAnchors,
): Celebration[] {
  const out: Celebration[] = [];
  const joseph = observedSaintJoseph(anchors.civilYear);
  const annunciation = observedAnnunciation(anchors.civilYear);
  const immaculate = observedImmaculateConception(anchors.civilYear);

  if (date === joseph) {
    const source = FIXED_OBSERVANCES.find((row) => row.monthDay === '03-19');
    if (source) {
      out.push(fromTemplate(source, weekdayGospelFallback(date, anchors)));
    }
  }
  if (date === annunciation) {
    const source = FIXED_OBSERVANCES.find((row) => row.monthDay === '03-25');
    if (source) {
      out.push(fromTemplate(source, weekdayGospelFallback(date, anchors)));
    }
  }
  if (date === immaculate) {
    const source = FIXED_OBSERVANCES.find((row) => row.monthDay === '12-08');
    if (source) {
      out.push(fromTemplate(source, weekdayGospelFallback(date, anchors)));
    }
  }
  return out;
}

function fixedObservancesFor(
  date: string,
  anchors: YearAnchors,
): Celebration[] {
  const monthDay = date.slice(5);
  const fallback = weekdayGospelFallback(date, anchors);
  const out: Celebration[] = [];

  for (const row of FIXED_OBSERVANCES) {
    if (row.monthDay !== monthDay) {
      continue;
    }
    if (
      row.monthDay === '03-19' ||
      row.monthDay === '03-25' ||
      row.monthDay === '12-08'
    ) {
      continue;
    }
    out.push(fromTemplate(row, fallback));
  }

  const memorial = MEMORIAL_TITLES[monthDay];
  if (memorial && parseDateOnly(date).dow !== 0) {
    out.push({
      rank: 'memorial',
      precedence: 80,
      title: memorial,
      gospel: fallback,
      theme: DEFAULT_WEEKDAY_THEME,
    });
  }

  return out;
}

function seasonalWeekday(date: string, anchors: YearAnchors): Celebration {
  const { dow } = parseDateOnly(date);
  const gospel = weekdayGospelFallback(date, anchors);
  const mon = weekdayIndexMonday(dow);

  if (anchors.season === 'advent') {
    const week = adventWeekNumber(date) ?? 1;
    const late = LATE_ADVENT_GOSPELS[date.slice(5)];
    return {
      rank: 'weekday',
      precedence: late ? 90 : 110,
      title: weekdayTitle(dow, 'advent', week),
      gospel: late ?? gospel,
      theme: loc(
        'Prepare the way of the Lord',
        'Préparez le chemin du Seigneur',
        'Itengenezeni njia ya Bwana',
      ),
    };
  }

  if (anchors.season === 'christmas') {
    return {
      rank: 'weekday',
      precedence: date.startsWith(`${anchors.civilYear}-12-`) ? 90 : 110,
      title: weekdayTitle(dow, 'christmas', 0),
      gospel,
      theme: loc(
        'The light shines in the darkness',
        'La lumière brille dans les ténèbres',
        'Nuru inang’aa gizani',
      ),
    };
  }

  if (anchors.season === 'lent') {
    const week = lentWeekNumber(date) ?? 0;
    if (date > anchors.palmSunday && date < anchors.holyThursday) {
      const holy = [
        HOLY_WEEK_GOSPELS.monday,
        HOLY_WEEK_GOSPELS.tuesday,
        HOLY_WEEK_GOSPELS.wednesday,
      ];
      return {
        rank: 'weekday',
        precedence: 20,
        title: weekdayTitle(dow, 'holy-week', 0),
        gospel: mon >= 0 && mon <= 2 ? holy[mon] : gospel,
        theme: loc(
          'The hour has come for the Son of Man to be glorified',
          'L’heure est venue où le Fils de l’homme doit être glorifié',
          'Saa imefika Mwana wa Adamu atukuzwe',
        ),
      };
    }
    return {
      rank: 'weekday',
      precedence: 90,
      title: weekdayTitle(dow, 'lent', week),
      gospel,
      theme: loc(
        'Return to the Lord with all your heart',
        'Revenez au Seigneur de tout votre cœur',
        'Rudini kwa Bwana kwa moyo wenu wote',
      ),
    };
  }

  if (anchors.season === 'easter') {
    const week = easterWeekNumber(date) ?? 1;
    return {
      rank: 'weekday',
      precedence: week === 1 ? 20 : 110,
      title: weekdayTitle(dow, 'easter', week),
      gospel,
      theme: loc(
        'The risen Lord walks with his Church',
        'Le Seigneur ressuscité marche avec son Église',
        'Bwana aliyefufuka anatembea na Kanisa lake',
      ),
    };
  }

  const week = ordinaryTimeWeek(date) ?? 1;
  return {
    rank: 'weekday',
    precedence: 110,
    title: weekdayTitle(dow, 'ordinary', week),
    gospel,
    theme: DEFAULT_WEEKDAY_THEME,
  };
}

function weekdayGospelFallback(date: string, anchors: YearAnchors): string {
  const { dow, d } = parseDateOnly(date);
  const mon = weekdayIndexMonday(dow);
  const monthDay = date.slice(5);

  if (anchors.season === 'advent') {
    const late = LATE_ADVENT_GOSPELS[monthDay];
    if (late) {
      return late;
    }
    const week = Math.min(adventWeekNumber(date) ?? 1, 3);
    if (mon >= 0) {
      return ADVENT_WEEKDAY_GOSPELS[week]?.[mon] ?? 'Matthew 3:1-3';
    }
  }

  if (anchors.season === 'christmas') {
    if (date > `${anchors.civilYear}-12-28` && date < `${anchors.civilYear}-12-31`) {
      return date.endsWith('12-29') ? 'Luke 2:22-35' : 'Luke 2:36-40';
    }
    if (date.endsWith('12-31')) {
      return 'John 1:1-18';
    }
    if (d >= 2 && d <= 5 && CHRISTMAS_WEEKDAY_BEFORE_EPIPHANY[d]) {
      return CHRISTMAS_WEEKDAY_BEFORE_EPIPHANY[d];
    }
    if (date > anchors.epiphany && date < anchors.baptism && mon >= 0) {
      return WEEKDAYS_AFTER_EPIPHANY[mon];
    }
    return 'John 1:1-5';
  }

  if (anchors.season === 'lent') {
    if (date > anchors.ashWednesday && date < anchors.firstSundayOfLent && mon >= 3) {
      return LENT_WEEKDAY_GOSPELS[0][mon - 3];
    }
    const week = lentWeekNumber(date) ?? 0;
    if (week >= 1 && week <= 5 && mon >= 0) {
      return LENT_WEEKDAY_GOSPELS[week][mon];
    }
    return 'Matthew 6:1-6';
  }

  if (anchors.season === 'easter') {
    if (date > anchors.easter && date < addDays(anchors.easter, 7) && mon >= 0) {
      return EASTER_OCTAVE_WEEKDAYS[mon];
    }
    const week = easterWeekNumber(date) ?? 2;
    if (week >= 2 && week <= 7 && mon >= 0) {
      return EASTER_WEEKDAY_GOSPELS[week][mon];
    }
    return 'John 20:19-23';
  }

  if (anchors.season === 'triduum') {
    if (date === anchors.holyThursday) return HOLY_WEEK_GOSPELS.thursday;
    if (date === anchors.goodFriday) return HOLY_WEEK_GOSPELS.friday;
    return HOLY_WEEK_GOSPELS.saturday;
  }

  const week = ordinaryTimeWeek(date) ?? 1;
  if (mon >= 0 && OT_WEEKDAY_GOSPELS[week]) {
    return OT_WEEKDAY_GOSPELS[week][mon];
  }
  return OT_SUNDAY_GOSPELS[anchors.sundayCycle][week] ?? 'John 3:16';
}

function fromTemplate(
  row: ObservanceTemplate,
  fallbackGospel: string,
): Celebration {
  return {
    rank: row.rank,
    precedence: row.precedence,
    title: row.title,
    gospel: row.gospel ?? fallbackGospel,
    theme: row.theme ?? DEFAULT_WEEKDAY_THEME,
  };
}

function sundayTitle(
  season: 'advent' | 'lent' | 'easter' | 'ordinary',
  n: number,
): LocalizedText {
  const enSeason = {
    advent: 'of Advent',
    lent: 'of Lent',
    easter: 'of Easter',
    ordinary: 'in Ordinary Time',
  }[season];
  const frSeason = {
    advent: 'de l’Avent',
    lent: 'de Carême',
    easter: 'de Pâques',
    ordinary: 'du Temps ordinaire',
  }[season];
  const swSeason = {
    advent: 'ya Majilio',
    lent: 'ya Kwaresima',
    easter: 'ya Pasaka',
    ordinary: 'ya Kipindi cha Kawaida',
  }[season];
  return loc(
    `${englishOrdinal(n)} Sunday ${enSeason}`,
    `${frenchOrdinal(n)} dimanche ${frSeason}`,
    `Jumapili ya ${n} ${swSeason}`,
  );
}

function weekdayTitle(
  dow: number,
  kind: 'ordinary' | 'advent' | 'lent' | 'easter' | 'easter-octave' | 'christmas' | 'holy-week',
  week: number,
): LocalizedText {
  const enDay = WEEKDAY_NAMES.en[dow];
  const frDay = WEEKDAY_NAMES.fr[dow];
  const swDay = WEEKDAY_NAMES.sw[dow];

  if (kind === 'holy-week') {
    return loc(
      `${enDay} of Holy Week`,
      `${frDay} saint de la Semaine sainte`,
      `${swDay} ya Juma Kuu`,
    );
  }
  if (kind === 'easter-octave') {
    return loc(
      `${enDay} within the Octave of Easter`,
      `${frDay} dans l’octave de Pâques`,
      `${swDay} katika Oktava ya Pasaka`,
    );
  }
  if (kind === 'christmas') {
    return loc(
      `${enDay} of Christmas Time`,
      `${frDay} du Temps de Noël`,
      `${swDay} ya Kipindi cha Krismasi`,
    );
  }

  const enSeason = {
    ordinary: 'in Ordinary Time',
    advent: 'of Advent',
    lent: 'of Lent',
    easter: 'of Easter',
  }[kind];
  const frSeason = {
    ordinary: 'du Temps ordinaire',
    advent: 'de l’Avent',
    lent: 'de Carême',
    easter: 'du Temps pascal',
  }[kind];
  const swSeason = {
    ordinary: 'la Kipindi cha Kawaida',
    advent: 'la Majilio',
    easter: 'la Pasaka',
    lent: 'la Kwaresima',
  }[kind];

  if (kind === 'lent' && week === 0) {
    return loc(
      `${enDay} after Ash Wednesday`,
      `${frDay} après le Mercredi des Cendres`,
      `${swDay} baada ya Jumatano ya Majivu`,
    );
  }

  return loc(
    `${enDay} of the ${englishOrdinal(week)} Week ${enSeason}`,
    `${frDay} de la ${frenchOrdinal(week, true)} semaine ${frSeason}`,
    `${swDay} ya Juma la ${week} ${swSeason}`,
  );
}

function adventTheme(week: number): LocalizedText {
  const themes: LocalizedText[] = [
    loc('', '', ''),
    loc(
      'Stay awake; the Lord is coming',
      'Veillez : le Seigneur vient',
      'Kesheni; Bwana anakuja',
    ),
    loc(
      'Prepare the way of the Lord',
      'Préparez le chemin du Seigneur',
      'Itengenezeni njia ya Bwana',
    ),
    loc(
      'Rejoice, the Lord is near',
      'Réjouissez-vous, le Seigneur est proche',
      'Furahini, Bwana yu karibu',
    ),
    loc(
      'The virgin shall conceive and bear a son',
      'Voici que la vierge concevra et enfantera un fils',
      'Bikira atapata mimba atazaa mwana',
    ),
  ];
  return themes[week] ?? themes[1];
}

function loc(en: string, fr: string, sw: string): LocalizedText {
  return { en, fr, sw };
}
