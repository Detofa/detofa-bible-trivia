export interface VerseSegment {
  number: number;
  text: string;
}

/**
 * Parse a scripture reference like "Luke 9:46-50" or "John 3:16"
 * into start/end verse numbers for the primary span.
 */
export function parseReferenceRange(reference: string): {
  start: number;
  end: number;
} | null {
  const cross = reference.match(/:(\d+)\s*-\s*\d+:(\d+)/);
  if (cross) {
    // Cross-chapter (e.g. Matthew 9:35-10:8) — keep first verse only as start.
    const start = Number(cross[1]);
    return Number.isFinite(start) ? { start, end: start } : null;
  }

  const match = reference.match(/:(\d+)(?:\s*-\s*(\d+))?/);
  if (!match) {
    return null;
  }
  const start = Number(match[1]);
  const end = match[2] ? Number(match[2]) : start;
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) {
    return Number.isFinite(start) ? { start, end: start } : null;
  }
  return { start, end };
}

/**
 * Build display segments from an optional stored list, numbered source text,
 * or by splitting the continuous text across the reference verse range.
 */
export function buildVerseSegments(
  reference: string,
  text: string,
  stored?: VerseSegment[] | null,
): VerseSegment[] {
  if (stored && stored.length > 0) {
    return stored.map((item) => ({
      number: item.number,
      text: cleanSegmentText(item.text),
    }));
  }

  const fromMarkers = splitNumberedText(text);
  if (fromMarkers.length > 1) {
    return fromMarkers;
  }

  const range = parseReferenceRange(reference);
  const cleaned = cleanSegmentText(text);
  if (!range || range.start === range.end) {
    return [
      {
        number: range?.start ?? 1,
        text: cleaned,
      },
    ];
  }

  return splitAcrossVerseRange(cleaned, range.start, range.end);
}

function splitNumberedText(text: string): VerseSegment[] {
  const normalized = text.replace(/\r\n/g, "\n").trim();
  // Formats: "46 Text ... 47 Text ..." or lines starting with verse numbers.
  const pattern =
    /(?:^|\s|¶)(\d{1,3})(?:¶|[.:)\]]\s+|\s+)(?=[A-Za-zÀ-ÿ“"«])/g;
  const matches = [...normalized.matchAll(pattern)];
  if (matches.length < 2) {
    return [];
  }

  const segments: VerseSegment[] = [];
  for (let i = 0; i < matches.length; i += 1) {
    const match = matches[i];
    const number = Number(match[1]);
    const start = (match.index ?? 0) + match[0].length;
    const end =
      i + 1 < matches.length ? (matches[i + 1].index ?? normalized.length) : normalized.length;
    const part = cleanSegmentText(normalized.slice(start, end));
    if (!part) {
      continue;
    }
    segments.push({ number, text: part });
  }
  return segments.length > 1 ? segments : [];
}

function splitAcrossVerseRange(
  text: string,
  start: number,
  end: number,
): VerseSegment[] {
  const count = end - start + 1;
  const sentences = text
    .split(/(?<=[.!?…;:])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (sentences.length >= count) {
    const segments: VerseSegment[] = [];
    const per = Math.floor(sentences.length / count);
    let cursor = 0;
    for (let i = 0; i < count; i += 1) {
      const take =
        i === count - 1 ? sentences.length - cursor : Math.max(per, 1);
      const chunk = sentences.slice(cursor, cursor + take).join(" ");
      cursor += take;
      segments.push({ number: start + i, text: chunk || text });
    }
    return segments;
  }

  // Fall back to roughly equal character slices on word boundaries.
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < count) {
    return Array.from({ length: count }, (_, index) => ({
      number: start + index,
      text: index === 0 ? text : "",
    })).filter((item) => item.text);
  }

  const per = Math.floor(words.length / count);
  const segments: VerseSegment[] = [];
  let cursor = 0;
  for (let i = 0; i < count; i += 1) {
    const take = i === count - 1 ? words.length - cursor : Math.max(per, 1);
    segments.push({
      number: start + i,
      text: words.slice(cursor, cursor + take).join(" "),
    });
    cursor += take;
  }
  return segments;
}

function cleanSegmentText(value: string): string {
  return value
    .replace(/¶/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
