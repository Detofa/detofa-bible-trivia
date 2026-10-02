import { SundayCycle } from './liturgical-year';

/** Monday–Saturday Gospels for Ordinary Time weeks 1–34 (one-year cycle). */
export const OT_WEEKDAY_GOSPELS: string[][] = [
  [],
  ['Mark 1:14-20', 'Mark 1:21-28', 'Mark 1:29-39', 'Mark 1:40-45', 'Mark 2:1-12', 'Mark 2:13-17'],
  ['Mark 2:18-22', 'Mark 2:23-28', 'Mark 3:1-6', 'Mark 3:7-12', 'Mark 3:13-19', 'Mark 3:20-21'],
  ['Mark 3:22-30', 'Mark 3:31-35', 'Mark 4:1-20', 'Mark 4:21-25', 'Mark 4:26-34', 'Mark 4:35-41'],
  ['Mark 5:1-20', 'Mark 5:21-43', 'Mark 6:1-6', 'Mark 6:7-13', 'Mark 6:14-29', 'Mark 6:30-34'],
  ['Mark 6:53-56', 'Mark 7:1-13', 'Mark 7:14-23', 'Mark 7:24-30', 'Mark 7:31-37', 'Mark 8:1-10'],
  ['Mark 8:11-13', 'Mark 8:14-21', 'Mark 8:22-26', 'Mark 8:27-33', 'Mark 8:34-9:1', 'Mark 9:2-13'],
  ['Mark 9:14-29', 'Mark 9:30-37', 'Mark 9:38-40', 'Mark 9:41-50', 'Mark 10:1-12', 'Mark 10:13-16'],
  ['Mark 10:17-27', 'Mark 10:28-31', 'Mark 10:32-45', 'Mark 10:46-52', 'Mark 11:11-26', 'Mark 11:27-33'],
  ['Mark 12:1-12', 'Mark 12:13-17', 'Mark 12:18-27', 'Mark 12:28-34', 'Mark 12:35-37', 'Mark 12:38-44'],
  ['Matthew 5:1-12', 'Matthew 5:13-16', 'Matthew 5:17-19', 'Matthew 5:20-26', 'Matthew 5:27-32', 'Matthew 5:33-37'],
  ['Matthew 5:38-42', 'Matthew 5:43-48', 'Matthew 6:1-6', 'Matthew 6:7-15', 'Matthew 6:19-23', 'Matthew 6:24-34'],
  ['Matthew 7:1-5', 'Matthew 7:6-14', 'Matthew 7:15-20', 'Matthew 7:21-29', 'Matthew 8:1-4', 'Matthew 8:5-17'],
  ['Matthew 8:18-22', 'Matthew 8:23-27', 'Matthew 8:28-34', 'Matthew 9:1-8', 'Matthew 9:9-13', 'Matthew 9:14-17'],
  ['Matthew 9:18-26', 'Matthew 9:32-38', 'Matthew 10:1-7', 'Matthew 10:7-15', 'Matthew 10:16-23', 'Matthew 10:24-33'],
  ['Matthew 10:34-11:1', 'Matthew 11:20-24', 'Matthew 11:25-27', 'Matthew 11:28-30', 'Matthew 12:1-8', 'Matthew 12:14-21'],
  ['Matthew 12:38-42', 'Matthew 12:46-50', 'Matthew 13:1-9', 'Matthew 13:10-17', 'Matthew 13:18-23', 'Matthew 13:24-30'],
  ['Matthew 13:31-35', 'Matthew 13:36-43', 'Matthew 13:44-46', 'Matthew 13:47-53', 'Matthew 13:54-58', 'Matthew 14:1-12'],
  ['Matthew 14:13-21', 'Matthew 14:22-36', 'Matthew 15:21-28', 'Matthew 16:13-23', 'Matthew 16:24-28', 'Matthew 17:14-20'],
  ['Matthew 17:22-27', 'Matthew 18:1-5', 'Matthew 18:15-20', 'Matthew 18:21-19:1', 'Matthew 19:3-12', 'Matthew 19:13-15'],
  ['Matthew 19:16-22', 'Matthew 19:23-30', 'Matthew 20:1-16', 'Matthew 22:1-14', 'Matthew 22:34-40', 'Matthew 23:1-12'],
  ['Matthew 23:13-22', 'Matthew 23:23-26', 'Matthew 23:27-32', 'Matthew 24:42-51', 'Matthew 25:1-13', 'Matthew 25:14-30'],
  ['Luke 4:16-30', 'Luke 4:31-37', 'Luke 4:38-44', 'Luke 5:1-11', 'Luke 5:33-39', 'Luke 6:1-5'],
  ['Luke 6:6-11', 'Luke 6:12-19', 'Luke 6:20-26', 'Luke 6:27-38', 'Luke 6:39-42', 'Luke 6:43-49'],
  ['Luke 7:1-10', 'Luke 7:11-17', 'Luke 7:31-35', 'Luke 7:36-50', 'Luke 8:1-3', 'Luke 8:4-15'],
  ['Luke 8:16-18', 'Luke 8:19-21', 'Luke 9:1-6', 'Luke 9:7-9', 'Luke 9:18-22', 'Luke 9:43-45'],
  ['Luke 9:46-50', 'Luke 9:51-56', 'Luke 9:57-62', 'Luke 10:1-12', 'Luke 10:13-16', 'Luke 10:17-24'],
  ['Luke 10:25-37', 'Luke 10:38-42', 'Luke 11:1-4', 'Luke 11:5-13', 'Luke 11:15-26', 'Luke 11:27-28'],
  ['Luke 11:29-32', 'Luke 11:37-41', 'Luke 11:42-46', 'Luke 11:47-54', 'Luke 12:1-7', 'Luke 12:8-12'],
  ['Luke 12:13-21', 'Luke 12:35-38', 'Luke 12:39-48', 'Luke 12:49-53', 'Luke 12:54-59', 'Luke 13:1-9'],
  ['Luke 13:10-17', 'Luke 13:18-21', 'Luke 13:22-30', 'Luke 13:31-35', 'Luke 14:1-6', 'Luke 14:7-11'],
  ['Luke 14:12-14', 'Luke 14:15-24', 'Luke 14:25-33', 'Luke 15:1-10', 'Luke 16:1-8', 'Luke 16:9-15'],
  ['Luke 17:1-6', 'Luke 17:7-10', 'Luke 17:11-19', 'Luke 17:20-25', 'Luke 17:26-37', 'Luke 18:1-8'],
  ['Luke 18:35-43', 'Luke 19:1-10', 'Luke 19:11-28', 'Luke 19:41-44', 'Luke 19:45-48', 'Luke 20:27-40'],
  ['Luke 21:1-4', 'Luke 21:5-11', 'Luke 21:12-19', 'Luke 21:20-28', 'Luke 21:29-33', 'Luke 21:34-36'],
];

export const OT_SUNDAY_GOSPELS: Record<SundayCycle, Record<number, string>> = {
  A: {
    2: 'John 1:29-34',
    3: 'Matthew 4:12-23',
    4: 'Matthew 5:1-12',
    5: 'Matthew 5:13-16',
    6: 'Matthew 5:17-37',
    7: 'Matthew 5:38-48',
    8: 'Matthew 6:24-34',
    9: 'Matthew 7:21-27',
    10: 'Matthew 9:9-13',
    11: 'Matthew 9:36-10:8',
    12: 'Matthew 10:26-33',
    13: 'Matthew 10:37-42',
    14: 'Matthew 11:25-30',
    15: 'Matthew 13:1-23',
    16: 'Matthew 13:24-43',
    17: 'Matthew 13:44-52',
    18: 'Matthew 14:13-21',
    19: 'Matthew 14:22-33',
    20: 'Matthew 15:21-28',
    21: 'Matthew 16:13-20',
    22: 'Matthew 16:21-27',
    23: 'Matthew 18:15-20',
    24: 'Matthew 18:21-35',
    25: 'Matthew 20:1-16',
    26: 'Matthew 21:28-32',
    27: 'Matthew 21:33-43',
    28: 'Matthew 22:1-14',
    29: 'Matthew 22:15-21',
    30: 'Matthew 22:34-40',
    31: 'Matthew 23:1-12',
    32: 'Matthew 25:1-13',
    33: 'Matthew 25:14-30',
    34: 'Matthew 25:31-46',
  },
  B: {
    2: 'John 1:35-42',
    3: 'Mark 1:14-20',
    4: 'Mark 1:21-28',
    5: 'Mark 1:29-39',
    6: 'Mark 1:40-45',
    7: 'Mark 2:1-12',
    8: 'Mark 2:18-22',
    9: 'Mark 2:23-3:6',
    10: 'Mark 3:20-35',
    11: 'Mark 4:26-34',
    12: 'Mark 4:35-41',
    13: 'Mark 5:21-43',
    14: 'Mark 6:1-6',
    15: 'Mark 6:7-13',
    16: 'Mark 6:30-34',
    17: 'John 6:1-15',
    18: 'John 6:24-35',
    19: 'John 6:41-51',
    20: 'John 6:51-58',
    21: 'John 6:60-69',
    22: 'Mark 7:1-23',
    23: 'Mark 7:31-37',
    24: 'Mark 8:27-35',
    25: 'Mark 9:30-37',
    26: 'Mark 9:38-48',
    27: 'Mark 10:2-16',
    28: 'Mark 10:17-30',
    29: 'Mark 10:35-45',
    30: 'Mark 10:46-52',
    31: 'Mark 12:28-34',
    32: 'Mark 12:38-44',
    33: 'Mark 13:24-32',
    34: 'John 18:33-37',
  },
  C: {
    2: 'John 2:1-11',
    3: 'Luke 4:14-21',
    4: 'Luke 4:21-30',
    5: 'Luke 5:1-11',
    6: 'Luke 6:20-26',
    7: 'Luke 6:27-38',
    8: 'Luke 6:39-45',
    9: 'Luke 7:1-10',
    10: 'Luke 7:11-17',
    11: 'Luke 7:36-50',
    12: 'Luke 9:18-24',
    13: 'Luke 9:51-62',
    14: 'Luke 10:1-12',
    15: 'Luke 10:25-37',
    16: 'Luke 10:38-42',
    17: 'Luke 11:1-13',
    18: 'Luke 12:13-21',
    19: 'Luke 12:32-48',
    20: 'Luke 12:49-53',
    21: 'Luke 13:22-30',
    22: 'Luke 14:1-14',
    23: 'Luke 14:25-33',
    24: 'Luke 15:1-32',
    25: 'Luke 16:1-13',
    26: 'Luke 16:19-31',
    27: 'Luke 17:5-10',
    28: 'Luke 17:11-19',
    29: 'Luke 18:1-8',
    30: 'Luke 18:9-14',
    31: 'Luke 19:1-10',
    32: 'Luke 20:27-38',
    33: 'Luke 21:5-19',
    34: 'Luke 23:35-43',
  },
};

export const ADVENT_SUNDAY_GOSPELS: Record<SundayCycle, string[]> = {
  A: ['', 'Matthew 24:37-44', 'Matthew 3:1-12', 'Matthew 11:2-11', 'Matthew 1:18-24'],
  B: ['', 'Mark 13:33-37', 'Mark 1:1-8', 'John 1:6-8', 'Luke 1:26-38'],
  C: ['', 'Luke 21:25-36', 'Luke 3:1-6', 'Luke 3:10-18', 'Luke 1:39-45'],
};

export const ADVENT_WEEKDAY_GOSPELS: string[][] = [
  [],
  ['Matthew 8:5-11', 'Luke 10:21-24', 'Matthew 15:29-37', 'Matthew 7:21-27', 'Matthew 9:27-31', 'Matthew 9:35-10:8'],
  ['Luke 5:17-26', 'Matthew 18:12-14', 'Matthew 11:28-30', 'Matthew 11:11-15', 'Matthew 11:16-19', 'Matthew 17:10-13'],
  ['Matthew 21:23-27', 'Matthew 21:28-32', 'Luke 7:18-23', 'Luke 7:24-30', 'John 5:33-36', 'Matthew 1:1-17'],
];

export const LATE_ADVENT_GOSPELS: Record<string, string> = {
  '12-17': 'Matthew 1:1-17',
  '12-18': 'Matthew 1:18-25',
  '12-19': 'Luke 1:5-25',
  '12-20': 'Luke 1:26-38',
  '12-21': 'Luke 1:39-45',
  '12-22': 'Luke 1:46-56',
  '12-23': 'Luke 1:57-66',
  '12-24': 'Luke 1:67-79',
};

export const LENT_SUNDAY_GOSPELS: Record<SundayCycle, string[]> = {
  A: ['', 'Matthew 4:1-11', 'Matthew 17:1-9', 'John 4:5-42', 'John 9:1-41', 'John 11:1-45'],
  B: ['', 'Mark 1:12-15', 'Mark 9:2-10', 'John 2:13-25', 'John 3:14-21', 'John 12:20-33'],
  C: ['', 'Luke 4:1-13', 'Luke 9:28-36', 'Luke 13:1-9', 'Luke 15:1-32', 'John 8:1-11'],
};

export const PALM_PROCESSION_GOSPELS: Record<SundayCycle, string> = {
  A: 'Matthew 21:1-11',
  B: 'Mark 11:1-10',
  C: 'Luke 19:28-40',
};

export const LENT_WEEKDAY_GOSPELS: string[][] = [
  ['Luke 9:22-25', 'Matthew 9:14-15', 'Luke 5:27-32'],
  ['Matthew 25:31-46', 'Matthew 6:7-15', 'Luke 11:29-32', 'Matthew 7:7-12', 'Matthew 5:20-26', 'Matthew 5:43-48'],
  ['Luke 6:36-38', 'Matthew 23:1-12', 'Matthew 20:17-28', 'Luke 16:19-31', 'Matthew 21:33-46', 'Luke 15:1-32'],
  ['Luke 4:24-30', 'Matthew 18:21-35', 'Matthew 5:17-19', 'Luke 11:14-23', 'Mark 12:28-34', 'Luke 18:9-14'],
  ['John 4:43-54', 'John 5:1-16', 'John 5:17-30', 'John 5:31-47', 'John 7:1-30', 'John 7:40-53'],
  ['John 8:1-11', 'John 8:21-30', 'John 8:31-42', 'John 8:51-59', 'John 10:31-42', 'John 11:45-56'],
];

export const HOLY_WEEK_GOSPELS = {
  monday: 'John 12:1-11',
  tuesday: 'John 13:21-38',
  wednesday: 'Matthew 26:14-25',
  thursday: 'John 13:1-15',
  friday: 'John 19:25-30',
  saturday: 'Matthew 28:1-10',
};

export const EASTER_SUNDAY_GOSPELS: Record<SundayCycle, string[]> = {
  A: [
    '',
    'John 20:1-9',
    'John 20:19-31',
    'Luke 24:13-35',
    'John 10:1-10',
    'John 14:1-12',
    'John 14:15-21',
    'John 17:1-11',
    'John 20:19-23',
  ],
  B: [
    '',
    'John 20:1-9',
    'John 20:19-31',
    'Luke 24:35-48',
    'John 10:11-18',
    'John 15:1-8',
    'John 15:9-17',
    'John 17:11-19',
    'John 20:19-23',
  ],
  C: [
    '',
    'John 20:1-9',
    'John 20:19-31',
    'John 21:1-19',
    'John 10:27-30',
    'John 13:31-35',
    'John 14:23-29',
    'John 17:20-26',
    'John 20:19-23',
  ],
};

export const EASTER_OCTAVE_WEEKDAYS = [
  'Matthew 28:8-15',
  'John 20:11-18',
  'Luke 24:13-35',
  'Luke 24:35-48',
  'John 21:1-14',
  'Mark 16:9-15',
];

export const EASTER_WEEKDAY_GOSPELS: string[][] = [
  [],
  [],
  ['John 3:1-8', 'John 3:7-15', 'John 3:16-21', 'John 3:31-36', 'John 6:1-15', 'John 6:16-21'],
  ['John 6:22-29', 'John 6:30-35', 'John 6:35-40', 'John 6:44-51', 'John 6:52-59', 'John 6:60-69'],
  ['John 10:1-10', 'John 10:22-30', 'John 12:44-50', 'John 13:16-20', 'John 14:1-6', 'John 14:7-14'],
  ['John 14:21-26', 'John 14:27-31', 'John 15:1-8', 'John 15:9-11', 'John 15:12-17', 'John 15:18-21'],
  ['John 15:26-16:4', 'John 16:5-11', 'John 16:12-15', 'John 16:16-20', 'John 16:20-23', 'John 16:23-28'],
  ['John 16:29-33', 'John 17:1-11', 'John 17:11-19', 'John 17:20-26', 'John 21:15-19', 'John 21:20-25'],
];

export const ASCENSION_GOSPELS: Record<SundayCycle, string> = {
  A: 'Matthew 28:16-20',
  B: 'Mark 16:15-20',
  C: 'Luke 24:46-53',
};

export const TRINITY_GOSPELS: Record<SundayCycle, string> = {
  A: 'John 3:16-18',
  B: 'Matthew 28:16-20',
  C: 'John 16:12-15',
};

export const CORPUS_CHRISTI_GOSPELS: Record<SundayCycle, string> = {
  A: 'John 6:51-58',
  B: 'Mark 14:22-26',
  C: 'Luke 9:11-17',
};

export const SACRED_HEART_GOSPELS: Record<SundayCycle, string> = {
  A: 'Matthew 11:25-30',
  B: 'John 19:31-37',
  C: 'Luke 15:3-7',
};

export const HOLY_FAMILY_GOSPELS: Record<SundayCycle, string> = {
  A: 'Matthew 2:13-23',
  B: 'Luke 2:22-40',
  C: 'Luke 2:41-52',
};

export const BAPTISM_GOSPELS: Record<SundayCycle, string> = {
  A: 'Matthew 3:13-17',
  B: 'Mark 1:7-11',
  C: 'Luke 3:15-22',
};

export const CHRISTMAS_WEEKDAY_BEFORE_EPIPHANY: Record<number, string> = {
  2: 'John 1:19-28',
  3: 'John 1:29-34',
  4: 'John 1:35-42',
  5: 'John 1:43-51',
};

export const WEEKDAYS_AFTER_EPIPHANY = [
  'Matthew 4:12-17',
  'Mark 1:21-28',
  'Mark 1:29-39',
  'Mark 1:40-45',
  'Mark 2:1-12',
  'Mark 2:13-17',
];

export function weekdayIndexMonday(dow: number): number {
  return dow === 0 ? -1 : dow - 1;
}
