import { LocalizedText, LiturgicalRank } from './liturgical-types';

export type Rank = LiturgicalRank;

export interface ObservanceTemplate {
  monthDay: string;
  rank: Rank;
  /** Lower number wins. See General Norms, Table of Liturgical Days. */
  precedence: number;
  title: LocalizedText;
  gospel?: string;
  theme?: LocalizedText;
}

export const SEASON_LABELS: Record<string, LocalizedText> = {
  advent: { en: 'Advent', fr: 'Avent', sw: 'Majilio' },
  christmas: { en: 'Christmas Time', fr: 'Temps de Noël', sw: 'Kipindi cha Krismasi' },
  lent: { en: 'Lent', fr: 'Carême', sw: 'Kwaresima' },
  triduum: { en: 'Easter Triduum', fr: 'Triduum pascal', sw: 'Triduum ya Pasaka' },
  easter: { en: 'Easter Time', fr: 'Temps pascal', sw: 'Kipindi cha Pasaka' },
  ordinary: { en: 'Ordinary Time', fr: 'Temps ordinaire', sw: 'Kipindi cha Kawaida' },
};

const t = (
  en: string,
  fr: string,
  sw: string,
): LocalizedText => ({ en, fr, sw });

/** Fixed observances of the General Roman Calendar (MM-DD). */
export const FIXED_OBSERVANCES: ObservanceTemplate[] = [
  {
    monthDay: '01-01',
    rank: 'solemnity',
    precedence: 30,
    title: t('Solemnity of Mary, the Holy Mother of God', 'Sainte Marie, Mère de Dieu', 'Bikira Maria, Mama wa Mungu'),
    gospel: 'Luke 2:16-21',
    theme: t('The Mother of God keeps these things in her heart', 'La Mère de Dieu retient toutes ces choses en son cœur', 'Mama wa Mungu huyatunza mambo haya moyoni'),
  },
  {
    monthDay: '01-06',
    rank: 'solemnity',
    precedence: 20,
    title: t('The Epiphany of the Lord', 'Épiphanie du Seigneur', 'Epifania ya Bwana'),
    gospel: 'Matthew 2:1-12',
    theme: t('The nations come to worship the newborn King', 'Les nations viennent adorer le Roi nouveau-né', 'Mataifa yanakuja kumwabudu Mfalme mchanga'),
  },
  {
    monthDay: '01-25',
    rank: 'feast',
    precedence: 70,
    title: t('The Conversion of Saint Paul, Apostle', 'Conversion de saint Paul, apôtre', 'Kugeuka kwake Mtakatifu Paulo, Mtume'),
    gospel: 'Mark 16:15-18',
  },
  {
    monthDay: '02-02',
    rank: 'feast',
    precedence: 50,
    title: t('The Presentation of the Lord', 'Présentation du Seigneur', 'Kutolewa Bungeni kwa Bwana'),
    gospel: 'Luke 2:22-40',
    theme: t('A light for revelation to the Gentiles', 'Lumière pour éclairer les nations', 'Nuru ya ufunuo kwa mataifa'),
  },
  {
    monthDay: '02-22',
    rank: 'feast',
    precedence: 70,
    title: t('The Chair of Saint Peter the Apostle', 'Chaire de saint Pierre, apôtre', 'Kiti cha Mtakatifu Petro, Mtume'),
    gospel: 'Matthew 16:13-19',
  },
  {
    monthDay: '03-19',
    rank: 'solemnity',
    precedence: 30,
    title: t('Saint Joseph, Spouse of the Blessed Virgin Mary', 'Saint Joseph, époux de la Vierge Marie', 'Mtakatifu Yosefu, mume wa Bikira Maria'),
    gospel: 'Matthew 1:18-24',
    theme: t('Joseph does as the angel of the Lord commanded', 'Joseph fit ce que l’ange du Seigneur lui avait prescrit', 'Yosefu alitenda kama malaika wa Bwana alivyomwamuru'),
  },
  {
    monthDay: '03-25',
    rank: 'solemnity',
    precedence: 30,
    title: t('The Annunciation of the Lord', 'Annonciation du Seigneur', 'Matamshi Mema kwa Bikira Maria'),
    gospel: 'Luke 1:26-38',
    theme: t('Behold the handmaid of the Lord', 'Voici la servante du Seigneur', 'Tazama mimi ni mjakazi wa Bwana'),
  },
  {
    monthDay: '04-25',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Mark, Evangelist', 'Saint Marc, évangéliste', 'Mtakatifu Marko, Mwinjilisti'),
    gospel: 'Mark 16:15-20',
  },
  {
    monthDay: '05-03',
    rank: 'feast',
    precedence: 70,
    title: t('Saints Philip and James, Apostles', 'Saints Philippe et Jacques, apôtres', 'Watakatifu Filipo na Yakobo, Mitume'),
    gospel: 'John 14:6-14',
  },
  {
    monthDay: '05-31',
    rank: 'feast',
    precedence: 70,
    title: t('The Visitation of the Blessed Virgin Mary', 'Visitation de la Vierge Marie', 'Kutembelewa kwa Bikira Maria'),
    gospel: 'Luke 1:39-56',
  },
  {
    monthDay: '06-11',
    rank: 'memorial',
    precedence: 80,
    title: t('Saint Barnabas, Apostle', 'Saint Barnabé, apôtre', 'Mtakatifu Barnaba, Mtume'),
    gospel: 'Matthew 10:7-13',
  },
  {
    monthDay: '06-24',
    rank: 'solemnity',
    precedence: 30,
    title: t('The Nativity of Saint John the Baptist', 'Nativité de saint Jean-Baptiste', 'Kuzaliwa kwa Mtakatifu Yohane Mbatizaji'),
    gospel: 'Luke 1:57-66',
    theme: t('His name is John', 'Jean est son nom', 'Jina lake ni Yohane'),
  },
  {
    monthDay: '06-29',
    rank: 'solemnity',
    precedence: 30,
    title: t('Saints Peter and Paul, Apostles', 'Saints Pierre et Paul, apôtres', 'Watakatifu Petro na Paulo, Mitume'),
    gospel: 'Matthew 16:13-19',
    theme: t('You are Peter, and upon this rock I will build my Church', 'Tu es Pierre, et sur cette pierre je bâtirai mon Église', 'Wewe ni Petro, na juu ya mwamba huu nitalijenga Kanisa langu'),
  },
  {
    monthDay: '07-03',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Thomas, Apostle', 'Saint Thomas, apôtre', 'Mtakatifu Tomaso, Mtume'),
    gospel: 'John 20:24-29',
  },
  {
    monthDay: '07-22',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Mary Magdalene', 'Sainte Marie-Madeleine', 'Mtakatifu Maria Magdalena'),
    gospel: 'John 20:11-18',
  },
  {
    monthDay: '07-25',
    rank: 'feast',
    precedence: 70,
    title: t('Saint James, Apostle', 'Saint Jacques, apôtre', 'Mtakatifu Yakobo, Mtume'),
    gospel: 'Matthew 20:20-28',
  },
  {
    monthDay: '07-26',
    rank: 'memorial',
    precedence: 80,
    title: t('Saints Joachim and Anne, Parents of the Blessed Virgin Mary', 'Saints Joachim et Anne, parents de la Vierge Marie', 'Watakatifu Yoakimu na Ana, wazazi wa Bikira Maria'),
  },
  {
    monthDay: '08-06',
    rank: 'feast',
    precedence: 50,
    title: t('The Transfiguration of the Lord', 'Transfiguration du Seigneur', 'Kugeuka sura kwa Bwana'),
    gospel: 'Matthew 17:1-9',
    theme: t('This is my beloved Son; listen to him', 'Celui-ci est mon Fils bien-aimé : écoutez-le', 'Huyu ni Mwanangu mpendwa; msikilizeni'),
  },
  {
    monthDay: '08-10',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Lawrence, Deacon and Martyr', 'Saint Laurent, diacre et martyr', 'Mtakatifu Laurenti, Shemasi na Shahidi'),
    gospel: 'John 12:24-26',
  },
  {
    monthDay: '08-15',
    rank: 'solemnity',
    precedence: 30,
    title: t('The Assumption of the Blessed Virgin Mary', 'Assomption de la Vierge Marie', 'Kupalizwa mbinguni kwa Bikira Maria'),
    gospel: 'Luke 1:39-56',
    theme: t('The Almighty has done great things for me', 'Le Puissant fit pour moi des merveilles', 'Mwenyezi amenitendea makuu'),
  },
  {
    monthDay: '08-24',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Bartholomew, Apostle', 'Saint Barthélemy, apôtre', 'Mtakatifu Bartolomayo, Mtume'),
    gospel: 'John 1:45-51',
  },
  {
    monthDay: '09-08',
    rank: 'feast',
    precedence: 70,
    title: t('The Nativity of the Blessed Virgin Mary', 'Nativité de la Vierge Marie', 'Kuzaliwa kwa Bikira Maria'),
    gospel: 'Matthew 1:18-23',
    theme: t('God prepares a mother for the Savior', 'Dieu prépare une mère pour le Sauveur', 'Mungu amtayarisha mama kwa Mwokozi'),
  },
  {
    monthDay: '09-14',
    rank: 'feast',
    precedence: 50,
    title: t('The Exaltation of the Holy Cross', 'Exaltation de la Sainte Croix', 'Kuinuliwa kwa Msalaba Mtakatifu'),
    gospel: 'John 3:13-17',
    theme: t('The Cross is the sign of God’s saving love', 'La Croix est le signe de l’amour sauveur de Dieu', 'Msalaba ni ishara ya upendo wa wokovu wa Mungu'),
  },
  {
    monthDay: '09-15',
    rank: 'memorial',
    precedence: 80,
    title: t('Our Lady of Sorrows', 'Notre-Dame des Douleurs', 'Bikira Maria wa Huzuni'),
    gospel: 'John 19:25-27',
    theme: t('Mary stands at the foot of the Cross', 'Marie se tient au pied de la Croix', 'Maria anasimama chini ya Msalaba'),
  },
  {
    monthDay: '09-16',
    rank: 'memorial',
    precedence: 80,
    title: t('Saints Cornelius, Pope, and Cyprian, Bishop, Martyrs', 'Saints Corneille, pape, et Cyprien, évêque, martyrs', 'Watakatifu Kornelio, Papa, na Kipriano, Askofu, Mashahidi'),
    theme: t('Unity of the Church in charity', 'L’unité de l’Église dans la charité', 'Umoja wa Kanisa katika upendo'),
  },
  {
    monthDay: '09-21',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Matthew, Apostle and Evangelist', 'Saint Matthieu, apôtre et évangéliste', 'Mtakatifu Mathayo, Mtume na Mwinjilisti'),
    gospel: 'Matthew 9:9-13',
    theme: t('Jesus calls the tax collector to follow him', 'Jésus appelle le publicain à le suivre', 'Yesu anamwita mtoza ushuru amfuate'),
  },
  {
    monthDay: '09-23',
    rank: 'memorial',
    precedence: 80,
    title: t('Saint Pius of Pietrelcina (Padre Pio)', 'Saint Pio de Pietrelcina (Padre Pio)', 'Mtakatifu Pio wa Pietrelcina (Padre Pio)'),
    theme: t('Take up your cross daily and follow Christ', 'Prends ta croix chaque jour et suis le Christ', 'Chukua msalaba wako kila siku umfuate Kristo'),
  },
  {
    monthDay: '09-27',
    rank: 'memorial',
    precedence: 80,
    title: t('Saint Vincent de Paul, Priest', 'Saint Vincent de Paul, prêtre', 'Mtakatifu Vincent de Paul, Padre'),
  },
  {
    monthDay: '09-29',
    rank: 'feast',
    precedence: 70,
    title: t('Saints Michael, Gabriel and Raphael, Archangels', 'Saints Michel, Gabriel et Raphaël, archanges', 'Watakatifu Mikaeli, Gabrieli na Rafaeli, Malaika Wakuu'),
    gospel: 'John 1:47-51',
  },
  {
    monthDay: '10-02',
    rank: 'memorial',
    precedence: 80,
    title: t('The Holy Guardian Angels', 'Saints Anges gardiens', 'Malaika Walinzi Watakatifu'),
    gospel: 'Matthew 18:1-5',
  },
  {
    monthDay: '10-04',
    rank: 'memorial',
    precedence: 80,
    title: t('Saint Francis of Assisi', 'Saint François d’Assise', 'Mtakatifu Fransisko wa Asizi'),
  },
  {
    monthDay: '10-07',
    rank: 'memorial',
    precedence: 80,
    title: t('Our Lady of the Rosary', 'Notre-Dame du Rosaire', 'Bikira Maria wa Rozari'),
  },
  {
    monthDay: '10-18',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Luke, Evangelist', 'Saint Luc, évangéliste', 'Mtakatifu Luka, Mwinjilisti'),
    gospel: 'Luke 10:1-9',
  },
  {
    monthDay: '10-28',
    rank: 'feast',
    precedence: 70,
    title: t('Saints Simon and Jude, Apostles', 'Saints Simon et Jude, apôtres', 'Watakatifu Simoni na Yuda, Mitume'),
    gospel: 'Luke 6:12-16',
  },
  {
    monthDay: '11-01',
    rank: 'solemnity',
    precedence: 30,
    title: t('All Saints', 'Tous les Saints', 'Watakatifu Wote'),
    gospel: 'Matthew 5:1-12',
    theme: t('Blessed are the poor in spirit', 'Heureux les pauvres de cœur', 'Heri walio maskini wa roho'),
  },
  {
    monthDay: '11-02',
    rank: 'feast',
    precedence: 30,
    title: t('The Commemoration of All the Faithful Departed (All Souls)', 'Commémoration de tous les fidèles défunts', 'Ukumbusho wa Waamini Wote Waliofariki'),
    gospel: 'John 6:37-40',
    theme: t('I will raise them up on the last day', 'Je le ressusciterai au dernier jour', 'Nitawafufua siku ya mwisho'),
  },
  {
    monthDay: '11-09',
    rank: 'feast',
    precedence: 50,
    title: t('The Dedication of the Lateran Basilica', 'Dédicace de la basilique du Latran', 'Kuzwakatifushwa kwa Basilika la Laterano'),
    gospel: 'John 2:13-22',
  },
  {
    monthDay: '11-30',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Andrew, Apostle', 'Saint André, apôtre', 'Mtakatifu Andrea, Mtume'),
    gospel: 'Matthew 4:18-22',
  },
  {
    monthDay: '12-08',
    rank: 'solemnity',
    precedence: 30,
    title: t('The Immaculate Conception of the Blessed Virgin Mary', 'Immaculée Conception de la Vierge Marie', 'Kupata mimba bila doa kwa Bikira Maria'),
    gospel: 'Luke 1:26-38',
    theme: t('Hail, full of grace, the Lord is with you', 'Je te salue, Comblée-de-grâce, le Seigneur est avec toi', 'Salamu, umejaa neema, Bwana yu nawe'),
  },
  {
    monthDay: '12-12',
    rank: 'feast',
    precedence: 70,
    title: t('Our Lady of Guadalupe', 'Notre-Dame de Guadalupe', 'Bikira Maria wa Guadalupe'),
    gospel: 'Luke 1:39-47',
  },
  {
    monthDay: '12-25',
    rank: 'solemnity',
    precedence: 20,
    title: t('The Nativity of the Lord (Christmas)', 'Nativité du Seigneur (Noël)', 'Kuzaliwa kwa Bwana (Krismasi)'),
    gospel: 'John 1:1-18',
    theme: t('The Word became flesh and dwelt among us', 'Le Verbe s’est fait chair et il a habité parmi nous', 'Neno alifanyika mwili akakaa kati yetu'),
  },
  {
    monthDay: '12-26',
    rank: 'feast',
    precedence: 70,
    title: t('Saint Stephen, the First Martyr', 'Saint Étienne, premier martyr', 'Mtakatifu Stefano, Shahidi wa kwanza'),
    gospel: 'Matthew 10:17-22',
  },
  {
    monthDay: '12-27',
    rank: 'feast',
    precedence: 70,
    title: t('Saint John, Apostle and Evangelist', 'Saint Jean, apôtre et évangéliste', 'Mtakatifu Yohane, Mtume na Mwinjilisti'),
    gospel: 'John 20:1-8',
  },
  {
    monthDay: '12-28',
    rank: 'feast',
    precedence: 70,
    title: t('The Holy Innocents, Martyrs', 'Saints Innocents, martyrs', 'Watoto Watakatifu Wasio na Hatia, Mashahidi'),
    gospel: 'Matthew 2:13-18',
  },
];

export const MEMORIAL_TITLES: Record<string, LocalizedText> = {
  '01-21': t('Saint Agnes, Virgin and Martyr', 'Sainte Agnès, vierge et martyre', 'Mtakatifu Agnes, Bikira na Shahidi'),
  '01-26': t('Saints Timothy and Titus, Bishops', 'Saints Timothée et Tite, évêques', 'Watakatifu Timoteo na Tito, Maaskofu'),
  '01-28': t('Saint Thomas Aquinas, Priest and Doctor', 'Saint Thomas d’Aquin, prêtre et docteur', 'Mtakatifu Tomaso wa Aquino, Padre na Daktari'),
  '02-10': t('Saint Scholastica, Virgin', 'Sainte Scholastique, vierge', 'Mtakatifu Scholastica, Bikira'),
  '04-29': t('Saint Catherine of Siena, Virgin and Doctor', 'Sainte Catherine de Sienne, vierge et docteur', 'Mtakatifu Katarina wa Siena, Bikira na Daktari'),
  '05-26': t('Saint Philip Neri, Priest', 'Saint Philippe Néri, prêtre', 'Mtakatifu Filipo Neri, Padre'),
  '06-01': t('Saint Justin, Martyr', 'Saint Justin, martyr', 'Mtakatifu Justini, Shahidi'),
  '06-13': t('Saint Anthony of Padua, Priest and Doctor', 'Saint Antoine de Padoue, prêtre et docteur', 'Mtakatifu Antoni wa Padua, Padre na Daktari'),
  '07-11': t('Saint Benedict, Abbot', 'Saint Benoît, abbé', 'Mtakatifu Benedikto, Abate'),
  '07-15': t('Saint Bonaventure, Bishop and Doctor', 'Saint Bonaventure, évêque et docteur', 'Mtakatifu Bonaventura, Askofu na Daktari'),
  '07-29': t('Saints Martha, Mary and Lazarus', 'Saintes Marthe, Marie et saint Lazare', 'Watakatifu Martha, Maria na Lazaro'),
  '08-01': t('Saint Alphonsus Liguori, Bishop and Doctor', 'Saint Alphonse de Liguori, évêque et docteur', 'Mtakatifu Alfonso Liguori, Askofu na Daktari'),
  '08-04': t('Saint John Vianney, Priest', 'Saint Jean-Marie Vianney, prêtre', 'Mtakatifu Yohane Vianney, Padre'),
  '08-08': t('Saint Dominic, Priest', 'Saint Dominique, prêtre', 'Mtakatifu Dominiko, Padre'),
  '08-11': t('Saint Clare, Virgin', 'Sainte Claire, vierge', 'Mtakatifu Klara, Bikira'),
  '08-20': t('Saint Bernard, Abbot and Doctor', 'Saint Bernard, abbé et docteur', 'Mtakatifu Bernardo, Abate na Daktari'),
  '08-21': t('Saint Pius X, Pope', 'Saint Pie X, pape', 'Mtakatifu Pius wa Kumi, Papa'),
  '08-22': t('The Queenship of the Blessed Virgin Mary', 'Marie Reine', 'Ufalme wa Bikira Maria'),
  '08-27': t('Saint Monica', 'Sainte Monique', 'Mtakatifu Monica'),
  '08-28': t('Saint Augustine, Bishop and Doctor', 'Saint Augustin, évêque et docteur', 'Mtakatifu Agostino, Askofu na Daktari'),
  '08-29': t('The Passion of Saint John the Baptist', 'Martyre de saint Jean-Baptiste', 'Mateso ya Mtakatifu Yohane Mbatizaji'),
  '09-03': t('Saint Gregory the Great, Pope and Doctor', 'Saint Grégoire le Grand, pape et docteur', 'Mtakatifu Gregori Mkuu, Papa na Daktari'),
  '09-13': t('Saint John Chrysostom, Bishop and Doctor', 'Saint Jean Chrysostome, évêque et docteur', 'Mtakatifu Yohane Krisostomo, Askofu na Daktari'),
  '09-20': t('Saints Andrew Kim Tae-gŏn, Paul Chŏng Ha-sang, and Companions, Martyrs', 'Saints André Kim Taegon, Paul Chong Hasang et leurs compagnons, martyrs', 'Watakatifu Andrea Kim na wenzake, Mashahidi'),
  '10-01': t('Saint Thérèse of the Child Jesus, Virgin and Doctor', 'Sainte Thérèse de l’Enfant-Jésus, vierge et docteur', 'Mtakatifu Teresa wa Mtoto Yesu, Bikira na Daktari'),
  '10-15': t('Saint Teresa of Jesus, Virgin and Doctor', 'Sainte Thérèse d’Avila, vierge et docteur', 'Mtakatifu Teresa wa Yesu, Bikira na Daktari'),
  '10-17': t('Saint Ignatius of Antioch, Bishop and Martyr', 'Saint Ignace d’Antioche, évêque et martyr', 'Mtakatifu Ignasi wa Antiokia, Askofu na Shahidi'),
  '11-04': t('Saint Charles Borromeo, Bishop', 'Saint Charles Borromée, évêque', 'Mtakatifu Karolo Borromeo, Askofu'),
  '11-10': t('Saint Leo the Great, Pope and Doctor', 'Saint Léon le Grand, pape et docteur', 'Mtakatifu Leo Mkuu, Papa na Daktari'),
  '11-11': t('Saint Martin of Tours, Bishop', 'Saint Martin de Tours, évêque', 'Mtakatifu Martino wa Tours, Askofu'),
  '11-21': t('The Presentation of the Blessed Virgin Mary', 'Présentation de la Vierge Marie', 'Kutolewa Bungeni kwa Bikira Maria'),
  '12-03': t('Saint Francis Xavier, Priest', 'Saint François Xavier, prêtre', 'Mtakatifu Fransisko Xavier, Padre'),
  '12-07': t('Saint Ambrose, Bishop and Doctor', 'Saint Ambroise, évêque et docteur', 'Mtakatifu Ambrosio, Askofu na Daktari'),
  '12-13': t('Saint Lucy, Virgin and Martyr', 'Sainte Lucie, vierge et martyre', 'Mtakatifu Lucia, Bikira na Shahidi'),
};

export const WEEKDAY_NAMES: Record<'en' | 'fr' | 'sw', string[]> = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  sw: ['Jumapili', 'Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi'],
};

export function frenchOrdinal(n: number, feminine = false): string {
  if (n === 1) {
    return feminine ? '1re' : '1er';
  }
  return `${n}e`;
}

export function englishOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) {
    return `${n}th`;
  }
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export const DEFAULT_WEEKDAY_THEME: LocalizedText = t(
  'Hear the word of God and put it into practice',
  'Écouter la parole de Dieu et la mettre en pratique',
  'Sikia neno la Mungu na kulitenda',
);
