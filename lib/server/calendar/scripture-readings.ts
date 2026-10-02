import { getLiturgicalDay } from './liturgical-calendar';

/** Gospel of the day from the Roman Lectionary / General Roman Calendar. */
export function getReadingReference(date: string): string {
  return getLiturgicalDay(date).gospelReference;
}
