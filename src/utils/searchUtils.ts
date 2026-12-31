/**
 * Vietnamese accent-insensitive search normalization & multi-token matching.
 * Supports both punctuated codes ("6ES7214-1AG40") and space-split queries ("6es7 214").
 */
export function normalizeSearchText(input: string): string {
  const base = String(input || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const spaced = base
    .replace(/[-_/.,:;()[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (spaced === base.trim()) {
    return spaced;
  }
  // Keep original compacted form alongside spaced form so exact hyphenated SKUs match too
  const compact = base.replace(/\s+/g, ' ').trim();
  return `${compact} ${spaced}`.trim();
}

export function normalizeQueryTokens(query: string): string[] {
  const normalized = String(query || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_/.,:;()[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return normalized ? normalized.split(' ') : [];
}

export function buildSearchHaystack(parts: Array<string | undefined | null>): string {
  return normalizeSearchText(parts.filter(Boolean).join(' '));
}

export function matchesSearch(haystack: string, rawQuery: string): boolean {
  const tokens = normalizeQueryTokens(rawQuery);
  if (tokens.length === 0) return true;
  for (let i = 0; i < tokens.length; i++) {
    if (!haystack.includes(tokens[i])) return false;
  }
  return true;
}
